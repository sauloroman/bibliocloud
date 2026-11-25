import { NextFunction, Request, Response } from 'express'
import { BusinessRuleError, ConflictError, NotFoundError, ValidationError } from '../../domain/errors/domain.error'

export class ErrorHandlerMiddleware {

    public static handle(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
        if (error instanceof ValidationError) {
            res.status(400).json({ error: error.message });
            return;
        }

        if (error instanceof NotFoundError) {
            res.status(404).json({ error: error.message });
            return;
        }
        if (error instanceof ConflictError) {
            res.status(409).json({ error: error.message });
            return;
        }
        if (error instanceof BusinessRuleError) {
            res.status(422).json({ error: error.message });
            return;
        }
        if (error instanceof SyntaxError && 'body' in error) {
            res.status(400).json({ error: 'Invalid JSON body.' });
            return;
        }

        console.error('Unhandled error:', error);
        res.status(500).json({ error: 'Internal server error.' });
    }

}