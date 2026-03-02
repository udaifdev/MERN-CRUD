import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import cookieParser from 'cookie-parser';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js'
import connectDB from './config/mongodb.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Get the filename and directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, "..");


const port = process.env.PORT || 9999;
const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}));


// Middleware to parse JSON
app.use(express.json());

app.use(express.urlencoded({ extended: true }))

app.use(cookieParser())

// User routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/uploads', express.static(path.join(rootDir, "uploads")))

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start the server
app.listen(port, () => {
    console.log(`Server connected ---> ${port}`);
});
