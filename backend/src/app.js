import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import storeRoutes from './routes/store.routes.js';
const app = express();

app.use(express.json());
app.use(cors());


app.use('/api/auth',authRoutes);
app.use('/api/stores', storeRoutes);

export default app;