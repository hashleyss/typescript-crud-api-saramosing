import type { Request, Response, NextFunction } from 'express';

export function errorHandler(
    err: any, 
    req: Request, 
    res: Response, 
    next: NextFunction
): Response | void {
    // Handle string errors
    if (typeof err === 'string') {
        const is404 = err.toLowerCase().endsWith('not found');
        const statusCode = is404 ? 404 : 400;
        return res.status(statusCode).json({ message: err });
    }

    // Handle standard Error objects
    if (err instanceof Error) {
        // You can check err.name or other properties here if needed
        return res.status(500).json({ message: err.message });
    }

    // Default to 500 server error
    return res.status(500).json({ message: 'Internal server error' });
}