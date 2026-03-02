import { CLAWPASS_CONSTANTS } from '../constants';

export interface Challenge {
    id: string;
    type: 'sequence_prediction' | 'math_equation' | 'logic_gate';
    payload: string;
    expectedAnswer: number;
    createdAt: number;
}

export class ChallengeFactory {
    /**
     * Generates a sequence prediction challenge.
     * Example: [5, 10, 20, 40, ?] -> Expected: 80
     */
    public static generateSequence(): Challenge {
        const multiplier = Math.floor(Math.random() * 4) + 2; // 2 to 5
        const start = Math.floor(Math.random() * 10) + 1;

        const sequence = [
            start,
            start * multiplier,
            start * Math.pow(multiplier, 2),
            start * Math.pow(multiplier, 3)
        ];

        const expectedAnswer = start * Math.pow(multiplier, 4);

        return {
            id: `gate_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
            type: 'sequence_prediction',
            payload: `[${sequence.join(', ')}, ?]`,
            expectedAnswer,
            createdAt: Date.now()
        };
    }
}