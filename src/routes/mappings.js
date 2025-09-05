const express = require('express');
const router = express.Router();
const mappingController = require('../controllers/mappingController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, mappingController.addMapping);
router.get('/', authMiddleware, mappingController.getAllMappings);
router.get('/:patient_id', authMiddleware, mappingController.getDoctorsByPatient);
router.delete('/:id', authMiddleware, mappingController.deleteMapping);

module.exports = router;
