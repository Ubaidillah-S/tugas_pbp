const express = require('express');
const router = express.Router();

// Import semua route
const authRoutes = require('./authRoutes');
const buyerRoutes = require('./buyerRoutes');
const orderRoutes = require('./orderRoutes');
const productRoutes = require('./productRoutes');
const ratingRoutes = require('./ratingRoutes');
const userRoutes = require('./userRoutes');
const voucherRoutes = require('./voucherRoutes');
const adminRoutes = require('./adminRoutes'); // pastikan file ini ada

// Gunakan route masing-masing path
router.use('/auth', authRoutes);
router.use('/buyer', buyerRoutes);
router.use('/order', orderRoutes);
router.use('/product', productRoutes);
router.use('/rating', ratingRoutes);
router.use('/user', userRoutes);
router.use('/voucher', voucherRoutes);
router.use('/admin', adminRoutes); // route admin lengkap

module.exports = router;
