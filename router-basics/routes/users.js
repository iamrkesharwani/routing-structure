import express from 'express';
const router = express.Router();

router
  .route('/')
  .get((req, res) => res.send('Get all users'))
  .post((req, res) => res.send('Create a user'));

router.get('/:id', (req, res) => {
  res.send(`Get user with ID: ${req.params.id}`);
});

export default router;
