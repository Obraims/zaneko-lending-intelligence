import express from 'express';
import path from 'node:path';
import { createDemoCustomToken, workflowDependencies } from './firebaseAdmin.js';
import { createWorkflowRouter, workflowErrorHandler } from './workflowRoutes.js';
import { createLegacyServiceRouter } from './legacyServiceRoutes.js';
import { createDemoSessionRouter } from './demoSessionRoute.js';

function configuredOrigins() {
    return (process.env.ALLOWED_ORIGINS ?? '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
}

/**
 * Cross-origin access is opt-in: only origins listed in ALLOWED_ORIGINS are
 * accepted, and no wildcard is ever returned. Same-origin browser requests send
 * no Origin header and are unaffected.
 */
function corsMiddleware(request, response, next) {
    const origin = request.header('origin');
    if (origin) {
        response.setHeader('Vary', 'Origin');
        if (configuredOrigins().includes(origin)) {
            response.setHeader('Access-Control-Allow-Origin', origin);
            response.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
            response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            response.setHeader('Access-Control-Max-Age', '600');
        }
    }
    if (request.method === 'OPTIONS') {
        response.sendStatus(204);
        return;
    }
    next();
}

export function configureApp(app, options = {}) {
    const buildDirectory = path.join(process.cwd(), 'dist');
    app.disable('x-powered-by');
    app.use(corsMiddleware);
    app.use(express.json({ limit: '32kb' }));
    app.get('/api/health', (_request, response) => {
        response.json({ status: 'ok', service: 'zaneko-sacco-lending-workflow', time: new Date().toISOString() });
    });
    app.use('/api', createDemoSessionRouter(createDemoCustomToken));
    app.use('/api', createWorkflowRouter(workflowDependencies));
    app.use('/api', createLegacyServiceRouter());
    app.use('/api', (_request, response) => {
        response.status(404).json({ error: 'API route not found.' });
    });
    if (options.frontendMiddleware) app.use(options.frontendMiddleware);
    if (options.serveStaticFrontend) app.use(express.static(buildDirectory));
    app.get('*', (_request, response) => {
        response.sendFile(path.join(buildDirectory, 'index.html'));
    });
    app.use(workflowErrorHandler);
    return app;
}
