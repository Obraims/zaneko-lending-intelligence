import express from 'express';
export class DemoSessionUnavailableError extends Error {
    statusCode;
    constructor(message, statusCode = 503) {
        super(message);
        this.statusCode = statusCode;
    }
}
export function assertDemoSaccoIsolation(demoSaccoId, memberSaccoId) {
    if (demoSaccoId === memberSaccoId) {
        throw new DemoSessionUnavailableError('Sandbox SACCO must be different from the default member SACCO.');
    }
}
export function createDemoSessionRouter(createToken) {
    const router = express.Router();
    router.post('/demo-session', (_request, response, next) => {
        void createToken()
            .then((customToken) => response.json({ customToken }))
            .catch((error) => {
            if (error instanceof DemoSessionUnavailableError) {
                response.status(error.statusCode).json({ error: error.message });
                return;
            }
            next(error);
        });
    });
    return router;
}
