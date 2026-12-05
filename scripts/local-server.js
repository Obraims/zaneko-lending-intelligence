import 'dotenv/config';
import express from 'express';
import { configureApp } from '../src/server/app.js';

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';
const app = configureApp(express(), { serveStaticFrontend: true });

app.listen(port, host, () => {
    console.log(`Zaneko local production server listening on http://${host}:${port}`);
});
