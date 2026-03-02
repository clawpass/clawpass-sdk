import { PassportIssuer } from '../crypto/PassportIssuer';
import { ChallengeFactory, Challenge } from '../engine/ChallengeFactory';
import { Verifier } from '../engine/Verifier';
import { Config, ClawPassOptions } from './Config'; // Importing the Config engine

export class ClawPass {
    private issuer: PassportIssuer;
    private challengeFactory: ChallengeFactory;
    private readonly config: Config; // Centralized config instance

    constructor(options: ClawPassOptions) {
        this.config = new Config(options);
        this.issuer = new PassportIssuer(this.config.secretKey);
        this.challengeFactory = new ChallengeFactory();
    }

    /**
     * Validates an existing passport stamp.
     */
    public isAuthorized(stamp?: string): boolean {
        if (!stamp) return false;
        const payload = this.issuer.verifyStamp(stamp);
        return payload !== null && payload.isAgent;
    }

    /**
     * Generates a new logic-gate challenge.
     */
    public deployGate(): Challenge {
        return ChallengeFactory.generateSequence();
    }

    /**
     * Evaluates the agent's solution and issues a cryptographic stamp.
     */
    public evaluateAgent(
        challenge: Challenge,
        agentAnswer: number | string,
        requestTimeMs: number
    ) {
        const verification = Verifier.verifyResponse(
            challenge,
            agentAnswer,
            requestTimeMs,
            this.config.maxLatencyMs
        );

        if (!verification.isValid) {
            return {
                success: false,
                reason: verification.reason,
                latency: verification.latencyMs
            };
        }

        const stamp = this.issuer.issueStamp(challenge.id, verification.latencyMs);

        return {
            success: true,
            stamp,
            latency: verification.latencyMs
        };
    }
}