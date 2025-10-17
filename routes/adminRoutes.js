// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const authorizeRole = require('../middleware/authorizeRole');

// Route hanya untuk admin
router.get('/', verifyToken, authorizeRole('admin'), (req, res) => {
  res.json({ msg: `Halo ${req.user.email}, kamu punya akses admin!` });
});

module.exports = router;
