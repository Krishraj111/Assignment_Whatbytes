# Checklist

### 1. Setup & Config

* [x] Initialize Node.js project (`npm init -y`)
* [x] Install dependencies (`express`, `pg`, `sequelize`, `jsonwebtoken`, `bcrypt`, `dotenv`, `express-validator`)
* [ ] Setup PostgreSQL database
* [x] Configure ORM connection
* [x] Create project structure (`src`, `.env`)

### 2. Authentication

* [x] Create User model (id, name, email, passwordHash)
* [x] Implement `register` API (hash password with bcrypt)
* [x] Implement `login` API (validate user & generate JWT)
* [x] Add JWT middleware for protecting routes

### 3. Patient Management

* [x] Create Patient model
* [x] Implement CRUD APIs for patients
* [x] Ensure only authenticated users can manage their patients

### 4. Doctor Management

* [ ] Create Doctor model
* [ ] Implement CRUD APIs for doctors
* [ ] Allow authenticated users to manage doctors

### 5. Patient–Doctor Mapping

* [ ] Create Mapping model (patient_id, doctor_id)
* [ ] Implement assign doctor → patient API
* [ ] Implement list mappings API
* [ ] Implement delete mapping API

### 6. Validation & Error Handling

* [ ] Add request validation (e.g., email format, required fields)
* [ ] Add centralized error handler middleware

### 7. Final Touch

* [x] Use `.env` for DB credentials & JWT secret
* [ ] Test APIs using Postman / Thunder Client
* [ ] Write README with API docs
