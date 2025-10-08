import dotenv from 'dotenv';
import express from 'express';
import {connectDB} from './config/db.js';
import cors from 'cors'; 
import authroutes from './routes/auth.js';


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authroutes);

connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}
);

