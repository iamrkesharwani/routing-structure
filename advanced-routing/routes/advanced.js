import express from 'express';
const router = express.Router();

router.param('userId', (req, res, next, id) => {
  const isNumber = /^\d+$/.test(id);

  if (!isNumber) {
    const err = new Error('Invalid User ID: Must be a number');
    err.status = 400;
    return next(err);
  }

  console.log(`[LOG]: Processing User ID ${id}`);
  req.userProfile = { id, name: 'User', role: id === '1' ? 'admin' : 'guest' };
  next();
});

router.get('/profile/:userId', (req, res) => {
  res.json({
    message: 'Profile access granted',
    data: req.userProfile,
  });
});

router
  .route('/resource')
  .all((req, res, next) => {
    console.log(`[ALL]: Request for /resource via ${req.method}`);
    next();
  })
  .get((req, res) => res.send('Read resource'))
  .post((req, res) => res.send('Create resource'))
  .put((req, res) => res.send('Update resource'));

const checkSpecialKey = (req, res, next) => {
  if (req.query.key === 'SECRET') return next();
  res.status(403).send('Missing secret key');
};

router.get('/special-key', checkSpecialKey, (req, res) => {
  res.send('Welcome to the secret vault!');
});

router.get('/jump/:id', (req, res, next) => {
  if (req.params.id === '0') {
    return next('route');
  }
  res.send(`Standard Handler: Normal ID ${req.params.id}`);
});

router.get('/jump/:id', (req, res) => {
  res.send('Jump Handler: Special ID 0 logic here!');
});

export default router;
