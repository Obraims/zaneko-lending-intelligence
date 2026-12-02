import 'dotenv/config';
import express from 'express';
import { configureApp } from './src/server/app.js';
const app = configureApp(express(), { serveStaticFrontend: true });
export default app;
