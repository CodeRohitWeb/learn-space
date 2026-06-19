import express from 'express'; import cors from 'cors'; import db from '../db/schema.js'; const app = express(); app.use(cors()); app.get('/api/courses', (req, res) => res.json(db.prepare('SELECT * FROM courses').all())); app.listen(5174, () => console.log('LearnSpace API on 5174'));

// CORS middleware

// 404 response
