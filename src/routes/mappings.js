const express = require('express');
const router = express.Router();
const mappingController = require('../controllers/mappingController');
const authMiddleware = require('../middleware/authMiddleware');
const { mappingRules, validate } = require('../middleware/validationMiddleware');

router.post('/', authMiddleware, mappingRules(), validate, mappingController.addMapping);
router.get('/', authMiddleware, mappingController.getAllMappings);
router.get('/:patient_id', authMiddleware, mappingController.getDoctorsByPatient);
router.delete('/:id', authMiddleware, mappingController.deleteMapping);

module.exports = router;
