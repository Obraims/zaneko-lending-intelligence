import express from 'express';
import path from 'node:path';
import { createDemoCustomToken, workflowDependencies } from './firebaseAdmin.js';
import { createWorkflowRouter, workflowErrorHandler } from './workflowRoutes.js';
import { createLegacyServiceRouter } from './legacyServiceRoutes.js';
import { createDemoSessionRouter } from './demoSessionRoute.js';
export function configureApp(app, options = {}) {
    const buildDirectory = path.join(process.cwd(), 'dist');
    app.disable('x-powered-by');
    app.use(express.json({ limit: '32kb' }));
    app.use('/api', createDemoSessionRouter(createDemoCustomToken));
    app.use('/api', createWorkflowRouter(workflowDependencies));
    app.use('/api', createLegacyServiceRouter());
    app.use('/api', (_request, response) => {
        response.status(404).json({ error: 'API route not found.' });
    });
    if (options.frontendMiddleware)
        app.use(options.frontendMiddleware);
    if (options.serveStaticFrontend)
        app.use(express.static(buildDirectory));
    app.get('*', (_request, response) => {
        response.sendFile(path.join(buildDirectory, 'index.html'));
    });
    app.use(workflowErrorHandler);
    return app;
}
