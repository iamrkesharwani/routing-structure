import express from 'express';
import userRouter from './routes/users.js';
import advancedRouter from './routes/advanced.js';

const app = express();

app.use('/api/v1', advancedRouter);
app.use('/api/users', userRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
