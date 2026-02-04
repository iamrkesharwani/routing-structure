import express from 'express';
const router = express.Router();

router.get('/', (req, res) => res.json({ posts: ['Post 1', 'Post 2'] }));
router.post('/create', (req, res) => res.send('Post Created'));

export default router;
