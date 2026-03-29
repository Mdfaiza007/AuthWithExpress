import express from 'express';
const app = express();
import authRouter from './router/authRoute.js';
import databaseconnect from './config/databaseConfig.js';

databaseconnect();

app.use(express.json());

app.use('/api/auth/', authRouter);

app.use('/', (req, res) => {
    res.status(200).json({ data: 'JWTauth server-updated' });
});

export default app;