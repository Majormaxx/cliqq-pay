const { PrivyClient } = require('@privy-io/server-auth');

// Initialize Privy Client
// PRIVY_APP_ID and PRIVY_APP_SECRET must be in .env
let privy;
try {
  if (process.env.PRIVY_APP_ID && process.env.PRIVY_APP_SECRET) {
    privy = new PrivyClient(process.env.PRIVY_APP_ID, process.env.PRIVY_APP_SECRET);
  } else {
    console.warn('⚠️ Privy App ID or Secret missing. Auth verification will fail.');
  }
} catch (error) {
  console.error('❌ Failed to initialize Privy client:', error);
}

const verifyPrivyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid authorization header' });
    }

    const token = authHeader.split(' ')[1];

    if (!privy) {
      return res.status(503).json({ error: 'Auth service unavailable (configuration error)' });
    }

    // Verify the token
    const claims = await privy.verifyAuthToken(token);
    
    // Attach claims to request
    req.privyUserId = claims.userId;
    req.privyClaims = claims;
    
    next();
  } catch (error) {
    console.error('🔐 Token verification failed:', error.message);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = {
  verifyPrivyToken,
  // Expose privy client for other uses if needed
  getPrivyClient: () => privy
};
