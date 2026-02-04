import express from 'express';
import userRouter from './routes/users.js';
import productRouter from './routes/products.js';

const app = express();

app.use('/api/users', userRouter);
app.use('/api/products', productRouter);

app.listen(3000, () => console.log('Modular Server running on 3000'));
