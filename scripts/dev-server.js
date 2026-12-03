import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { configureApp } from '../src/server/app';
const port = Number(process.env.PORT) || 3000;
async function startDevelopmentServer() {
    const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
    });
    const app = configureApp(express(), { frontendMiddleware: vite.middlewares });
    const server = app.listen(port, '0.0.0.0', () => {
        console.log(`Zaneko development server listening on port ${port}`);
    });
    server.on('close', () => void vite.close());
}
void startDevelopmentServer().catch((error) => {
    console.error('Zaneko development server failed to start:', error);
    process.exitCode = 1;
});
