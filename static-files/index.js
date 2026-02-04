import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/static', express.static(path.join(__dirname, 'public')));

const staticOptions = {
  dotfiles: 'ignore',
  etag: true,
  index: false,
  maxAge: '1d',
  redirect: false,
};

app.use(
  '/assets',
  express.static(path.join(__dirname, 'assets'), staticOptions)
);

app.listen(3000, () => console.log('Server running on port 3000'));
