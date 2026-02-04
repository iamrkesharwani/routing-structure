import express from 'express';
const router = express.Router();

router
  .route('/')
  .get((req, res) => res.send('Get all products'))
  .post((req, res) => res.send('Create a product'));

router.get('/:id', (req, res) => {
  res.send(`Get product with ID: ${req.params.id}`);
});

export default router;
