const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const authMiddleware = require('../middleware/authMiddleware');
const { patientRules, validate } = require('../middleware/validationMiddleware');

router.post('/', authMiddleware, patientRules(), validate, patientController.addPatient);
router.get('/', authMiddleware, patientController.getAllPatients);
router.get('/:id', authMiddleware, patientController.getPatientById);
router.put('/:id', authMiddleware, patientRules(), validate, patientController.updatePatient);
router.delete('/:id', authMiddleware, patientController.deletePatient);

module.exports = router;
