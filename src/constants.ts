export const CLAWPASS_CONSTANTS = {
    // Security & Crypto
    DEFAULT_PASSPORT_VALIDITY_MS: 3600000, // 1 Hour
    MIN_SECRET_KEY_LENGTH: 32,

    // Timing & Machine-Speed Limits
    DEFAULT_CHALLENGE_TIMEOUT_MS: 1000,

    // Standardized Header Names
    HEADERS: {
        CHALLENGE: 'x-clawpass-challenge',
        RESPONSE: 'x-clawpass-response',
        STAMP: 'x-clawpass-stamp',
        QUESTION: 'x-clawpass-question',
        TIMESTAMP: 'x-clawpass-timestamp'
    }
};