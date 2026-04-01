import express from "express";
import session from 'express-session';
import dotenv from 'dotenv'
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import booksRoutes from './routes/booksRoutes.js';
import userRoutes from './routes/userRoutes.js'

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Start server with async initialization
(async () => {
  try {
    // database connection
    await connectDB();

    // setup ejs
    app.set('view engine','ejs');
    app.set('views', path.join(__dirname, 'views'));

    // middlewares
    app.use(express.urlencoded({extended:true}));
    app.use(express.json());
    app.use(session({
      secret: process.env.SESSION_SECRET || 'keyboard cat',
      resave: false,
      saveUninitialized: false,
      cookie: { maxAge: 1000 * 60 * 60 * 2 }
    }));
    app.use('/public', express.static(path.join(__dirname, 'public')));
    app.use(cookieParser());

    // Security headers - Content Security Policy
    app.use((req, res, next) => {
      res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://fonts.googleapis.com; img-src 'self' https: data:;"
      );
      next();
    });

    app.use('/',booksRoutes);
    app.use('/',userRoutes);

    // 404 handler
    app.use((req, res) => {
      res.status(404).send('Page not found');
    });

    // Error handling middleware
    app.use((err, req, res, next) => {
      console.error('Error:', err);
      res.status(500).send('Server error');
    });

    app.listen(PORT,()=>{
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
})();
