import 'dotenv/config';
import express from 'express';
import { configureApp } from '../src/server/app';
const port = Number(process.env.PORT) || 3000;
const app = configureApp(express(), { serveStaticFrontend: true });
app.listen(port, '0.0.0.0', () => {
    console.log(`Zaneko local production server listening on port ${port}`);
});
