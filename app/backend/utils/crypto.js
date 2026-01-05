const { Aptos, AptosConfig, Network, Ed25519Account, Ed25519PrivateKey } = require('@aptos-labs/ts-sdk');
const { keccak256, AbiCoder, toUtf8Bytes } = require('ethers');

// Initialize Aptos Client for Movement Network
// Movement uses Aptos SDK but with custom RPC endpoint
const MOVEMENT_RPC_URL = process.env.MOVEMENT_RPC_URL || 'https://aptos.testnet.porto.movementlabs.xyz/v1';

const config = new AptosConfig({
  network: Network.CUSTOM,
  fullnode: MOVEMENT_RPC_URL,
});
const aptos = new Aptos(config);

// ABI coder for encoding
const abiCoder = AbiCoder.defaultAbiCoder();

/**
 * Generate a deterministic custodial account for a user
 * 
 * Strategy:
 * 1. Use a MASTER_SEED from env (ensure this is set in production!)
 * 2. Derive a child key using the userId/email as part of the path or seed
 * 3. Return the Ed25519Account
 * 
 * WARNING: For MVP/Hackathon only. Production should use proper KMS (AWS KMS, Google KMS, etc.)
 */
function getCustodialAccount(userId) {
  const MASTER_SEED = process.env.CUSTODIAL_MASTER_SEED;
  
  if (!MASTER_SEED) {
    throw new Error('CUSTODIAL_MASTER_SEED not set in environment');
  }

  // Create a unique seed for this user by hashing Master Seed + User ID
  // This ensures we can always recover the user's key if we have the master seed
  const userSeed = keccak256(
    abiCoder.encode(
      ['string', 'string'], 
      [MASTER_SEED, userId]
    )
  );

  // Convert hex string to Uint8Array (remove 0x first)
  const seedBytes = Uint8Array.from(
    Buffer.from(userSeed.slice(2), 'hex')
  );

  // Generate account from seed using Ed25519PrivateKey
  const privateKey = new Ed25519PrivateKey(seedBytes);
  const account = Ed25519Account.fromPrivateKey({ privateKey });

  return account;
}

/**
 * Sign and submit a transaction as a user
 * 
 * @param {string} userId - The user's ID
 * @param {object} transactionPayload - The Move entry function payload
 */
async function signAndSubmitAsUser(userId, transactionPayload) {
  const account = getCustodialAccount(userId);
  
  try {
    const transaction = await aptos.transaction.build.simple({
      sender: account.accountAddress,
      data: transactionPayload
    });

    const pendingTxn = await aptos.transaction.signAndSubmitTransaction({
      signer: account,
      transaction,
    });

    const response = await aptos.waitForTransaction({
      transactionHash: pendingTxn.hash,
    });

    return response;
  } catch (error) {
    console.error(`Transaction failed for user ${userId}:`, error);
    throw error;
  }
}

/**
 * Get account details
 */
function getUserAccountDetails(userId) {
  try {
    const account = getCustodialAccount(userId);
    return {
      address: account.accountAddress.toString(),
      publicKey: account.publicKey.toString()
    };
  } catch (error) {
    console.error('Failed to generate account details:', error);
    return null;
  }
}

module.exports = {
  getCustodialAccount,
  signAndSubmitAsUser,
  getUserAccountDetails
};