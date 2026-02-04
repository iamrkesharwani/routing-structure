import express from 'express';
const router = express.Router();

router.get('/', (req, res) => res.json({ comments: ['Nice!', 'Thanks!'] }));

export default router;
