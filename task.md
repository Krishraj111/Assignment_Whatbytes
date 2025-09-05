# Node.js Assignment: Building a Healthcare Backend

### 🎯 Objective

The goal of this assignment is to create a backend system for a healthcare application using **Node.js, Express.js, PostgreSQL**, and **JWT authentication**. The system should allow users to register, log in, and securely manage patient and doctor records.

try to add small git commits for git tracking.
and create a checklist.md and update it on every thing u implement and tick the checkboxes in it.

---

## ⚙️ Requirements

* Use **Node.js + Express.js** for backend.
* Use **PostgreSQL** as the database.
* Use an ORM (Sequelize or Prisma recommended).
* Implement **JWT authentication** for security (`jsonwebtoken` package).
* Create **RESTful API endpoints** for authentication, patients, doctors, and mappings.
* Use **environment variables** (`dotenv`) for sensitive configs (DB credentials, JWT secret, etc.).
* Implement **validation** (e.g., `express-validator` or custom checks).
* Handle errors properly with middleware.

---

## 📌 APIs to be Implemented

### 1. **Authentication APIs**

* `POST /api/auth/register` → Register a new user (name, email, password).
* `POST /api/auth/login` → Log in user and return JWT token.

### 2. **Patient Management APIs**

* `POST /api/patients/` → Add a new patient (Authenticated users only).
* `GET /api/patients/` → Retrieve all patients created by the authenticated user.
* `GET /api/patients/:id` → Get details of a specific patient.
* `PUT /api/patients/:id` → Update patient details.
* `DELETE /api/patients/:id` → Delete a patient record.

### 3. **Doctor Management APIs**

* `POST /api/doctors/` → Add a new doctor (Authenticated users only).
* `GET /api/doctors/` → Retrieve all doctors.
* `GET /api/doctors/:id` → Get details of a specific doctor.
* `PUT /api/doctors/:id` → Update doctor details.
* `DELETE /api/doctors/:id` → Delete a doctor record.

### 4. **Patient–Doctor Mapping APIs**

* `POST /api/mappings/` → Assign a doctor to a patient.
* `GET /api/mappings/` → Retrieve all patient–doctor mappings.
* `GET /api/mappings/:patient_id` → Get all doctors assigned to a specific patient.
* `DELETE /api/mappings/:id` → Remove a doctor from a patient.

---

## 🔒 Security Considerations

* Passwords must be **hashed** (use `bcrypt`).
* All patient/doctor management APIs must require **JWT authentication**.
* Use role-based checks if needed (e.g., Admin vs Normal User).

---

## 🛠️ Tech Stack

* **Backend Framework**: Express.js
* **Database**: PostgreSQL
* **ORM**: Sequelize / Prisma
* **Auth**: JWT (`jsonwebtoken`) + bcrypt
* **Validation**: express-validator
* **Environment Variables**: dotenv

---

## 🗂️ Project Structure (Suggested)

```
healthcare-backend/
│── src/
│   ├── config/        # DB and JWT configs
│   ├── controllers/   # Business logic
│   ├── models/        # DB models (Patient, Doctor, User, Mapping)
│   ├── routes/        # API routes
│   ├── middleware/    # Auth & error handling
│   └── index.js       # App entry point
│── .env               # Environment variables
│── package.json       
```

---

## ✅ Roadmap Checklist

### 1. Setup & Config

* [ ] Initialize Node.js project (`npm init -y`)
* [ ] Install dependencies (`express`, `pg`, `sequelize`/`prisma`, `jsonwebtoken`, `bcrypt`, `dotenv`, `express-validator`)
* [ ] Setup PostgreSQL database
* [ ] Configure ORM connection

### 2. Authentication

* [ ] Create User model (id, name, email, passwordHash)
* [ ] Implement `register` API (hash password with bcrypt)
* [ ] Implement `login` API (validate user & generate JWT)
* [ ] Add JWT middleware for protecting routes

### 3. Patient Management

* [ ] Create Patient model
* [ ] Implement CRUD APIs for patients
* [ ] Ensure only authenticated users can manage their patients

### 4. Doctor Management

* [ ] Create Doctor model
* [ ] Implement CRUD APIs for doctors
* [ ] Allow authenticated users to manage doctors

### 5. Patient–Doctor Mapping

* [ ] Create Mapping model (patient\_id, doctor\_id)
* [ ] Implement assign doctor → patient API
* [ ] Implement list mappings API
* [ ] Implement delete mapping API

### 6. Validation & Error Handling

* [ ] Add request validation (e.g., email format, required fields)
* [ ] Add centralized error handler middleware

### 7. Final Touch

* [ ] Use `.env` for DB credentials & JWT secret
* [ ] Test APIs using Postman / Thunder Client
* [ ] Write README with API docs

---