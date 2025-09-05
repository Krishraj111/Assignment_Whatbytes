const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const authMiddleware = require('../middleware/authMiddleware');
const { doctorRules, validate } = require('../middleware/validationMiddleware');

router.post('/', authMiddleware, doctorRules(), validate, doctorController.addDoctor);
router.get('/', authMiddleware, doctorController.getAllDoctors);
router.get('/:id', authMiddleware, doctorController.getDoctorById);
router.put('/:id', authMiddleware, doctorRules(), validate, doctorController.updateDoctor);
router.delete('/:id', authMiddleware, doctorController.deleteDoctor);

module.exports = router;
