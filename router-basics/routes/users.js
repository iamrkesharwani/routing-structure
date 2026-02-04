import express from 'express';
const router = express.Router();

router.use((req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[USER-ROUTER-LOG] Request received at ${time}`);
  req.routerSource = 'User-Module';
  next();
});

router.get('/', (req, res) => {
  res.send(`User List - Handled by ${req.routerSource}`);
});

router.get('/profile', (req, res) => {
  res.send(`User Profile - Source: ${req.routerSource}`);
});

export default router;
