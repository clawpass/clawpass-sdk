// 1. Export Constants
export * from './constants';

// 2. Export Core Logic
export * from './core/ClawPass';

// 3. Export Cryptographic Tools
export * from './crypto/PassportIssuer';

// 4. Export Engine Components
export * from './engine/ChallengeFactory';
export * from './engine/Verifier';

// 5. Export Integrations (Express, etc.)
export * from './integrations/express';

// SDK Metadata
export const SDK_VERSION = '1.0.0';