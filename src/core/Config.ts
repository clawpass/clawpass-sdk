import { CLAWPASS_CONSTANTS } from '../constants';

/**
 * Configuration options for the ClawPass SDK instance.
 */
export interface ClawPassOptions {
    secretKey: string;
    maxLatencyMs?: number;
    difficulty?: 'easy' | 'medium' | 'hard';
}

/**
 * Centralized Configuration Manager for ClawPass.
 * Handles validation and default values for the entire SDK.
 */
export class Config {
    public readonly secretKey: string;
    public readonly maxLatencyMs: number;
    public readonly difficulty: string;

    constructor(options: ClawPassOptions) {
        this.secretKey = options.secretKey;
        this.maxLatencyMs = options.maxLatencyMs || CLAWPASS_CONSTANTS.DEFAULT_CHALLENGE_TIMEOUT_MS;
        this.difficulty = options.difficulty || 'medium';

        this.validate();
    }

    /**
     * Ensures all critical configuration parameters meet security standards.
     */
    private validate(): void {
        if (!this.secretKey || this.secretKey.length < CLAWPASS_CONSTANTS.MIN_SECRET_KEY_LENGTH) {
            throw new Error(`ClawPass Security: secretKey must be at least ${CLAWPASS_CONSTANTS.MIN_SECRET_KEY_LENGTH} characters.`);
        }
    }
}