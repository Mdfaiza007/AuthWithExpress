import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
const app = express();
import authRouter from './router/authRoute.js';
import databaseconnect from './config/databaseConfig.js';
import cookieParser from 'cookie-parser';

databaseconnect();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth/', authRouter);

app.use('/', (req, res) => {
    res.status(200).json({ data: 'JWTauth server-updated' });
});

export default app;