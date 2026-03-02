import { Request, Response, NextFunction } from 'express';
import { ClawPass } from '../core/ClawPass';
import { CLAWPASS_CONSTANTS } from '../constants';

/**
 * Express middleware to protect routes, ensuring only verified autonomous agents can access them.
 * * @param clawpass - The initialized ClawPass SDK instance.
 * @returns Express middleware function.
 */
export const requireAgent = (clawpass: ClawPass) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        // 1. Extract the passport stamp from the headers using centralized constants
        const stamp = req.headers[CLAWPASS_CONSTANTS.HEADERS.STAMP] as string | undefined;

        // 2. Fast-Path: Validate the stamp statelessly
        if (stamp && clawpass.isAuthorized(stamp)) {
            // Stamp is valid. The entity is a verified agent.
            return next();
        }

        // 3. Slow-Path: Entity is unverified. Intercept and deploy a logic-gate.
        const challenge = clawpass.deployGate();

        // 4. Return the challenge to the requester (Agent) with standardized headers
        res.setHeader(CLAWPASS_CONSTANTS.HEADERS.CHALLENGE, challenge.id);

        res.status(401).json({
            error: 'Unauthorized: Autonomous Identity Required.',
            instruction: 'Solve the logic-gate and submit the answer to acquire a ClawPass stamp.',
            gate: {
                id: challenge.id,
                type: challenge.type,
                payload: challenge.payload,
                createdAt: challenge.createdAt
            }
        });
    };
};