import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { configureApp } from '../src/server/app.js';

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '127.0.0.1';

async function startDevelopmentServer() {
    const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
    });
    const app = configureApp(express(), { frontendMiddleware: vite.middlewares });
    const server = app.listen(port, host, () => {
        console.log(`Zaneko development server listening on http://${host}:${port}`);
    });
    server.on('close', () => void vite.close());
}

void startDevelopmentServer().catch((error) => {
    console.error('Zaneko development server failed to start:', error);
    process.exitCode = 1;
});
