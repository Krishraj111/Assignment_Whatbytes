# Healthcare Backend API

This is a backend system for a healthcare application built with Node.js, Express.js, and PostgreSQL.

## Features

- User registration and JWT authentication
- CRUD operations for patients
- CRUD operations for doctors
- Patient-doctor mappings

## API Documentation

### Authentication

- `POST /api/auth/register`
  - Register a new user.
  - Body: `{ "name": "John Doe", "email": "john.doe@example.com", "password": "password123" }`
- `POST /api/auth/login`
  - Login a user and get a JWT token.
  - Body: `{ "email": "john.doe@example.com", "password": "password123" }`

### Patients

- `POST /api/patients`
  - Add a new patient.
  - Requires authentication.
  - Body: `{ "name": "Jane Doe", "age": 30, "gender": "Female" }`
- `GET /api/patients`
  - Get all patients for the authenticated user.
  - Requires authentication.
- `GET /api/patients/:id`
  - Get a specific patient.
  - Requires authentication.
- `PUT /api/patients/:id`
  - Update a patient.
  - Requires authentication.
  - Body: `{ "name": "Jane Smith", "age": 31, "gender": "Female" }`
- `DELETE /api/patients/:id`
  - Delete a patient.
  - Requires authentication.

### Doctors

- `POST /api/doctors`
  - Add a new doctor.
  - Requires authentication.
  - Body: `{ "name": "Dr. Smith", "specialization": "Cardiology" }`
- `GET /api/doctors`
  - Get all doctors.
  - Requires authentication.
- `GET /api/doctors/:id`
  - Get a specific doctor.
  - Requires authentication.
- `PUT /api/doctors/:id`
  - Update a doctor.
  - Requires authentication.
  - Body: `{ "name": "Dr. Jones", "specialization": "Neurology" }`
- `DELETE /api/doctors/:id`
  - Delete a doctor.
  - Requires authentication.

### Mappings

- `POST /api/mappings`
  - Assign a doctor to a patient.
  - Requires authentication.
  - Body: `{ "patientId": 1, "doctorId": 1 }`
- `GET /api/mappings`
  - Get all patient-doctor mappings.
  - Requires authentication.
- `GET /api/mappings/:patient_id`
  - Get all doctors for a specific patient.
  - Requires authentication.
- `DELETE /api/mappings/:id`
  - Delete a mapping.
  - Requires authentication.
