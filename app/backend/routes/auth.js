const express = require('express');
// const jwt = require('jsonwebtoken'); // Not needed if we use Privy for auth verification and just track session locally or trust the Privy token. 
// However, the plan says "login endpoint... creates a local User record".
// We might not need to issue our own JWT if we trust Privy's Access Token for every request, 
// BUT the prompt implies we want to maintain a "User" record and potentially return a session token OR just use Privy's.
// My middleware `verifyPrivyToken` checks Privy token. So the frontend should send Privy token.
// The `/login` endpoint is mainly to SYNC the user to our DB and generate their custodial account.

const User = require('../models/User');
const { verifyPrivyToken } = require('../middleware/auth');
const { getCustodialAccount, getUserAccountDetails } = require('../utils/crypto');

const router = express.Router();

/**
 * @route POST /api/auth/login
 * @desc Authenticate user via Privy, create/update User record, and return User details (including custodial address)
 * @access Private (Requires Privy Token)
 */
router.post('/login', verifyPrivyToken, async (req, res) => {
  try {
    const { privyUserId, privyClaims } = req;
    
    console.log('🔐 Login sync request for Privy User:', privyUserId);
    
    // Extract info from claims
    // claims.userId is the DID e.g. "did:privy:..."
    // We can get email if available
    let email = null;
    if (privyClaims.email) {
      email = privyClaims.email;
    } else if (privyClaims.ext && privyClaims.ext.email) {
      email = privyClaims.ext.email; // Sometimes in ext
    }

    // 1. Generate/Get Custodial Account for this user
    // This is deterministic based on privyUserId
    const accountDetails = getUserAccountDetails(privyUserId);
    
    if (!accountDetails) {
        return res.status(500).json({ error: 'Failed to generate custodial account' });
    }

    // 2. Find or Create User in DB
    let user = await User.findOne({ 
        // We can search by privyUserId if we add it to schema, 
        // OR search by email if we enforce unique emails. 
        // For better compatibility with previous code, let's try to find by email first if present,
        // otherwise we might need to rely on privyUserId.
        // The existing schema has `email` as unique.
        email: email 
    });

    if (user) {
        // Update existing user with privyId and ensure smart account is set
        user.privyUserId = privyUserId; // We might need to add this to schema or just use it
        user.smartAccountAddress = accountDetails.address; // Update/Ensure consistent
        // user.isVerified = true; // Implicitly verified by Privy
        await user.save();
        console.log('✅ User updated:', user.email);
    } else {
        // Create new user
        // Note: The schema might check for 'email'. If social login has no email, this might fail unless we make it optional.
        // For this MVP, we assume most have email or we just use a placeholder if missing?
        // Let's assume email is present for "Email Login" flow.
        if (!email) {
            console.warn('⚠️ No email found in Privy claims for user:', privyUserId);
            // Fallback or error?
             // For now, let's proceed if we can, or just error if schema requires email.
        }

        user = new User({
            email: email || `no-email-${privyUserId}@placeholder.com`,
            privyUserId: privyUserId,
            smartAccountAddress: accountDetails.address,
            isVerified: true
        });
        await user.save();
        console.log('✅ New user created:', user.email);
    }

    // 3. Return User Data
    res.json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        smartAccountAddress: user.smartAccountAddress,
        privyUserId: privyUserId,
        isVerified: true
      }
    });

  } catch (error) {
    console.error('❌ Login sync error:', error);
    res.status(500).json({ error: 'Server error: ' + error.message });
  }
});

/**
 * @route GET /api/auth/profile
 * @desc Get current user profile
 * @access Private
 */
router.get('/profile', verifyPrivyToken, async (req, res) => {
    try {
        const { privyUserId } = req;
        const accountDetails = getUserAccountDetails(privyUserId);
        
        // Return computed details even if DB is lagging, 
        // but ideally fetch from DB to get metadata
        // For MVP, knowing the address is key.
        
        res.json({
            user: {
                privyUserId,
                smartAccountAddress: accountDetails.address,
                // We could fetch DB user here if needed
            }
        });
    } catch (error) {
        console.error('Profile error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;