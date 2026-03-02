import { createHmac } from 'crypto';
import { CLAWPASS_CONSTANTS } from '../constants';

export interface PassportPayload {
    gateId: string;
    isAgent: boolean;
    latencyMs: number;
    issuedAt: number;
    expiresAt: number;
}

/**
 * Metadata stored within the ClawPass cryptographic stamp.
 */
export class PassportIssuer {
    private readonly secretKey: string;
    private readonly validityPeriodMs: number;

    constructor(secretKey: string, validityMs?: number) {
        if (!secretKey || secretKey.length < CLAWPASS_CONSTANTS.MIN_SECRET_KEY_LENGTH) {
            throw new Error(`ClawPass Security: Secret key must be at least ${CLAWPASS_CONSTANTS.MIN_SECRET_KEY_LENGTH} characters.`);
        }
        this.secretKey = secretKey;
        this.validityPeriodMs = validityMs || CLAWPASS_CONSTANTS.DEFAULT_PASSPORT_VALIDITY_MS;
    }

    /**
     * Issues a signed cryptographic stamp (Passport) for a verified agent.
     */
    public issueStamp(gateId: string, latencyMs: number): string {
        const payload: PassportPayload = {
            gateId,
            isAgent: true,
            latencyMs,
            issuedAt: Date.now(),
            expiresAt: Date.now() + this.validityPeriodMs
        };

        const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
        const signature = this.sign(encodedPayload);

        return `${encodedPayload}.${signature}`;
    }

    /**
     * Verifies the authenticity and expiration of a ClawPass stamp.
     */
    public verifyStamp(stamp: string): PassportPayload | null {
        try {
            if (!stamp || typeof stamp !== 'string') return null;

            const [encodedPayload, signature] = stamp.split('.');
            if (!encodedPayload || !signature) return null;

            const expectedSignature = this.sign(encodedPayload);
            if (signature !== expectedSignature) {
                console.error("ClawPass Security: Stamp signature mismatch.");
                return null;
            }

            const payload: PassportPayload = JSON.parse(
                Buffer.from(encodedPayload, 'base64url').toString('utf-8')
            );

            if (Date.now() > payload.expiresAt) return null;

            return payload;
        } catch (error) {
            return null;
        }
    }

    /**
     * Internal HMAC-SHA256 signing mechanism
     */
    private sign(data: string): string {
        return createHmac('sha256', this.secretKey)
            .update(data)
            .digest('base64url');
    }
}