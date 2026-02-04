import express from 'express';
const router = express.Router();

router.use((req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[USER-ROUTER-LOG] Received log at ${time}`);
  req.routerSource = 'User-Module';
  next();
});

router.get('/', (req, res) => {
  req.send(`User details from: ${req.routerSource}`);
});

router.get('/profile', (req, res) => {
  req.send(`Profile details from: ${req.routerSource}`);
});

export default router;
