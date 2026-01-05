/**
 * Movement Blockchain Sync Service
 * 
 * This service syncs on-chain data from the Movement L1 (Aptos-compatible) blockchain.
 * It periodically queries the CliqPay smart contract for events and updates the database.
 */

const { Aptos, AptosConfig, Network } = require('@aptos-labs/ts-sdk');
const Group = require('../models/Group');
const Activity = require('../models/Activity');

// Initialize Aptos client for Movement
const APTOS_NETWORK = process.env.APTOS_NETWORK || 'testnet';
const MOVEMENT_FULLNODE = process.env.MOVEMENT_FULLNODE || 'https://fullnode.testnet.movementinfra.xyz/v1';
const CLIQ_PAY_MODULE = process.env.CLIQ_PAY_MODULE || '0x46907898cd58024196a85294f80d68af6e6c246d95147b99546806148c8f9f74';

class BlockchainSyncService {
  constructor() {
    try {
      const config = new AptosConfig({ 
        network: Network.CUSTOM,
        fullnode: MOVEMENT_FULLNODE
      });
      this.aptos = new Aptos(config);
      this.isRunning = false;
      this.lastProcessedVersion = 0;
      console.log('Movement Blockchain Sync Service initialized');
    } catch (error) {
      console.error('Failed to initialize Movement sync:', error);
      this.aptos = null;
    }
  }

  async startSyncService() {
    if (this.isRunning) {
      console.log('Blockchain sync service already running');
      return;
    }

    if (!this.aptos) {
      console.warn('Movement client not initialized. Sync service will not start.');
      return;
    }

    console.log('Starting Movement blockchain synchronization service...');
    this.isRunning = true;

    try {
      // Start periodic sync
      this.startPeriodicSync();
      console.log('Movement sync service started successfully');
    } catch (error) {
      console.error('Failed to start blockchain sync service:', error);
      this.isRunning = false;
    }
  }

  /**
   * Query on-chain events for CliqPay module
   * Movement uses Aptos-style events
   */
  async syncEvents() {
    if (!this.aptos) return;

    try {
      // Query events from the CliqPay module
      // Event handles would be defined in the Move contract
      // For now, this is a placeholder structure
      
      // Example: Query group created events
      // const events = await this.aptos.getEventsByEventHandle({
      //   accountAddress: CLIQ_PAY_MODULE,
      //   eventHandleStruct: `${CLIQ_PAY_MODULE}::cliq_pay::GroupCreatedEvents`,
      //   fieldName: 'group_created_events',
      // });
      
      // Process events and update database
      // This would sync groups, expenses, settlements etc.
      
      console.log('Movement sync check completed');
    } catch (error) {
      // Silently fail - events might not exist yet
      if (!error.message?.includes('Not Found')) {
        console.error('Error syncing Movement events:', error.message);
      }
    }
  }

  /**
   * Sync a specific group by address
   */
  async syncGroup(groupAddress) {
    if (!this.aptos) return null;

    try {
      // Query group resource from blockchain
      const groupResource = await this.aptos.getAccountResource({
        accountAddress: groupAddress,
        resourceType: `${CLIQ_PAY_MODULE}::cliq_pay::Group`
      });

      if (!groupResource) {
        console.warn(`Group not found on chain: ${groupAddress}`);
        return null;
      }

      const data = groupResource.data;
      
      // Find or create in database
      let dbGroup = await Group.findOne({ contractAddress: groupAddress });
      
      if (!dbGroup) {
        dbGroup = new Group({
          name: data.name,
          contractAddress: groupAddress,
          creator: {
            address: data.admin,
            nickname: data.creator_nickname || 'Creator'
          },
          status: 'active',
          stats: {
            memberCount: data.member_count || 1,
            totalTransactions: data.expense_count || 0,
            activityScore: 0,
            lastActivityAt: new Date().toISOString()
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        await dbGroup.save();
        console.log(`Added group to database: ${data.name}`);
      } else {
        // Update existing
        dbGroup.stats.memberCount = data.member_count || dbGroup.stats.memberCount;
        dbGroup.updatedAt = new Date().toISOString();
        await dbGroup.save();
      }

      return dbGroup;
    } catch (error) {
      console.error(`Error syncing group ${groupAddress}:`, error.message);
      return null;
    }
  }

  async createActivity(activityData) {
    try {
      const group = await Group.findOne({ contractAddress: activityData.groupAddress });
      if (!group) {
        console.warn(`Group not found for activity: ${activityData.groupAddress}`);
        return;
      }

      const activity = new Activity({
        ...activityData,
        groupName: group.name,
        privacy: 'public',
        status: 'completed',
        source: 'blockchain',
        interactions: {
          views: 0,
          reactions: [],
          comments: []
        }
      });

      await activity.save();
      console.log(`Activity created: ${activityData.type} for group ${group.name}`);
      return activity;
    } catch (error) {
      console.error('Error creating activity:', error);
    }
  }

  startPeriodicSync() {
    // Sync every 5 minutes
    setInterval(async () => {
      if (!this.isRunning) return;
      await this.syncEvents();
    }, 5 * 60 * 1000);
  }

  async stopSyncService() {
    console.log('Stopping blockchain sync service...');
    this.isRunning = false;
    console.log('Blockchain sync service stopped');
  }

  async healthCheck() {
    try {
      if (!this.aptos) {
        return {
          status: 'error',
          connected: false,
          error: 'Movement client not initialized'
        };
      }

      const ledgerInfo = await this.aptos.getLedgerInfo();
      
      return {
        status: this.isRunning ? 'running' : 'stopped',
        connected: true,
        chain: 'Movement',
        chainId: ledgerInfo.chain_id,
        ledgerVersion: ledgerInfo.ledger_version
      };
    } catch (error) {
      return {
        status: 'error',
        connected: false,
        error: error.message
      };
    }
  }
}

// Export singleton instance
const blockchainSync = new BlockchainSyncService();
module.exports = blockchainSync;