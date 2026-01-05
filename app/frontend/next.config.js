/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react']
  },
  transpilePackages: ['@aptos-labs/ts-sdk', '@aptos-labs/aptos-client'],
  webpack: (config, { isServer }) => {
    config.resolve.fallback = { 
      fs: false, 
      net: false, 
      tls: false,
      http: false,
      https: false,
      stream: false,
      crypto: false,
      zlib: false,
      path: false,
      os: false,
    };
    
    // Fix for bs58/base-x ESM/CJS interop issue with @walletconnect/utils
    // This forces webpack to use the CJS version which exports correctly
    config.resolve.alias = {
      ...config.resolve.alias,
      'base-x': path.resolve(__dirname, 'node_modules/base-x/src/index.js'),
    };
    
    // For client-side, force browser condition for conditional exports
    if (!isServer) {
      // Tell webpack to prefer 'browser' exports
      config.resolve.conditionNames = ['browser', 'import', 'require', 'default'];
      
      // Also externalize the Node.js HTTP client 'got' if it somehow gets bundled
      config.externals = config.externals || [];
      if (Array.isArray(config.externals)) {
        config.externals.push('got');
      }
    }
    
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
}

module.exports = nextConfig