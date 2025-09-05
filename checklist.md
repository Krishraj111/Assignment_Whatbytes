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

* [x] Create Doctor model
* [x] Implement CRUD APIs for doctors
* [x] Allow authenticated users to manage doctors

### 5. Patient–Doctor Mapping

* [x] Create Mapping model (patient_id, doctor_id)
* [x] Implement assign doctor → patient API
* [x] Implement list mappings API
* [x] Implement delete mapping API

### 6. Validation & Error Handling

* [x] Add request validation (e.g., email format, required fields)
* [x] Add centralized error handler middleware

### 7. Final Touch

* [x] Use `.env` for DB credentials & JWT secret
* [ ] Test APIs using Postman / Thunder Client
* [x] Write README with API docs
