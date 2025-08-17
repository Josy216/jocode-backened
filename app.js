//import express, dotenv, cors
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import db from './config/db.js'; // Importing the database connection
import router from './route/router.js';

const app = express();
const PORT = process.env.PORT || 5000;

dotenv.config();    
app.use(express.json());

app.use(cors({
  origin: ['https://jocode.devs.josephteka.com', 'http://localhost:8080'], 
  credentials: true 
}));



// Start the server and connect to the database
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    return;
  }
  console.log('Connected to the database');
});

app.use('/api', router);




//get / route just running message from res.send
app.get('/', (req, res) => {
  res.send('Hello from server.jsx');
});

  app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
  });