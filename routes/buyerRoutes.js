const router = require("express").Router();
const {
  registerBuyer,
  getBuyerProfile,
  updateBuyerProfile,
  getAllBuyers
} = require('../controllers/buyerController.js');

router.post('/register', registerBuyer);      // POST /buyer/register
router.get('/profile/:id', getBuyerProfile);  // GET /buyer/profile/:id
router.get('/', getAllBuyers);                // GET /buyer
router.put('/profile/:id', updateBuyerProfile); // PUT /buyer/profile/:id

module.exports = router;
