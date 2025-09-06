const Mapping = require('../models/mapping');
const Patient = require('../models/patient');
const Doctor = require('../models/doctor');

// Assign a doctor to a patient
exports.addMapping = async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;

    const patient = await Patient.findByPk(patientId);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const mapping = await Mapping.create({ patientId, doctorId });
    res.status(201).json({ message: 'Mapping added successfully', mapping });
  } catch (error) {
    res.status(500).json({ message: 'Error adding mapping', error: error.message });
  }
};

// Retrieve all patient-doctor mappings
exports.getAllMappings = async (req, res) => {
  try {
    const mappings = await Mapping.findAll();
    res.status(200).json(mappings);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving mappings', error: error.message });
  }
};

// Get all doctors assigned to a specific patient
exports.getDoctorsByPatient = async (req, res) => {
  try {
    const mappings = await Mapping.findAll({ where: { patientId: req.params.patient_id } });
    res.status(200).json(mappings);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving doctors for the patient', error: error.message });
  }
};

// Remove a doctor from a patient
exports.deleteMapping = async (req, res) => {
  try {
    const mapping = await Mapping.findByPk(req.params.id);
    if (!mapping) {
      return res.status(404).json({ message: 'Mapping not found' });
    }
    await mapping.destroy();
    res.status(200).json({ message: 'Mapping deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting mapping', error: error.message });
  }
};
