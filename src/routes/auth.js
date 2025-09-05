const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const {
  userRegistrationRules,
  userLoginRules,
  validate,
} = require('../middleware/validationMiddleware');

// Register a new user
router.post('/register', userRegistrationRules(), validate, authController.register);

// Login a user
router.post('/login', userLoginRules(), validate, authController.login);

module.exports = router;
