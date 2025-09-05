const Patient = require('../models/patient');

// Add a new patient
exports.addPatient = async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    const patient = await Patient.create({ name, age, gender, userId: req.userId });
    res.status(201).json({ message: 'Patient added successfully', patient });
  } catch (error) {
    res.status(500).json({ message: 'Error adding patient', error: error.message });
  }
};

// Retrieve all patients for the authenticated user
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({ where: { userId: req.userId } });
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving patients', error: error.message });
  }
};

// Get details of a specific patient
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, userId: req.userId } });
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving patient', error: error.message });
  }
};

// Update patient details
exports.updatePatient = async (req, res) => {
  try {
    const { name, age, gender } = req.body;
    const patient = await Patient.findOne({ where: { id: req.params.id, userId: req.userId } });
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    patient.name = name;
    patient.age = age;
    patient.gender = gender;
    await patient.save();
    res.status(200).json({ message: 'Patient updated successfully', patient });
  } catch (error) {
    res.status(500).json({ message: 'Error updating patient', error: error.message });
  }
};

// Delete a patient record
exports.deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({ where: { id: req.params.id, userId: req.userId } });
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    await patient.destroy();
    res.status(200).json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting patient', error: error.message });
  }
};
