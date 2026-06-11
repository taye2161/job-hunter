import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';

export const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

const corsOptions = {
    origin: "http/localhost:5173",
    credentials: true
};
app.use(cors(corsOptions));