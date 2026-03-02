import { Challenge } from './ChallengeFactory';
import { CLAWPASS_CONSTANTS } from '../constants';

export interface VerificationResult {
    isValid: boolean;
    latencyMs: number;
    reason?: string;
}

export class Verifier {
    /**
     * Verifies if the agent's response matches the expected answer
     * and fulfills the machine-speed latency requirements.
     */
    public static verifyResponse(
        challenge: Challenge,
        receivedAnswer: string | number,
        requestTimestamp: number,
        timeoutLimit: number = CLAWPASS_CONSTANTS.DEFAULT_CHALLENGE_TIMEOUT_MS
    ): VerificationResult {
        const currentTime = Date.now();
        const latencyMs = currentTime - requestTimestamp;

        // 1. Latency Check: Ensure the response arrived within the autonomous agent threshold
        if (latencyMs > timeoutLimit) {
            return {
                isValid: false,
                latencyMs,
                reason: 'LATENCY_EXCEEDED'
            };
        }

        // 2. Integrity Check: Ensure challenge isn't too old (Replay protection)
        const challengeAge = currentTime - challenge.createdAt;
        if (challengeAge > timeoutLimit * 5) { // Challenges expire after 5x timeout
            return {
                isValid: false,
                latencyMs,
                reason: 'CHALLENGE_EXPIRED'
            };
        }

        // 3. Mathematical Verification: Compare expected vs received
        // Converting to string for safe comparison of numbers/strings
        const isCorrect = String(receivedAnswer) === String(challenge.expectedAnswer);

        if (!isCorrect) {
            return {
                isValid: false,
                latencyMs,
                reason: 'INCORRECT_ANSWER'
            };
        }

        return {
            isValid: true,
            latencyMs
        };
    }
}