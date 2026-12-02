import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import storeRoutes from './routes/store.routes.js';
import adminRoutes from './routes/admin.routes.js';
const app = express();

app.use(express.json());
app.use(cors());


app.use('/api/auth',authRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/admin', adminRoutes);

export default app;