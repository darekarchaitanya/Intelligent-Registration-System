# Intelligent Registration System

## Project Overview

The Intelligent Registration System is a modern, responsive web-based registration form with advanced client-side validations and complete UI automation testing using Cypress.  
This project simulates a real-world registration workflow used in production applications.

---

## Features

### 🔹 Registration Form

- First Name (Required)
- Last Name (Required)
- Email (Disposable email validation)
- Phone Number (Country code validation)
- Age
- Gender (Required)
- Address
- Country → State → City (Dynamic dropdowns)
- Password & Confirm Password
- Password Strength Meter
- Terms & Conditions (Required)

---

### 🔹 Client-Side Validations

- Inline error messages
- Invalid fields highlighted
- Submit button disabled until form is valid
- Password strength indicator (Weak / Medium / Strong)
- Real-time validation feedback

---

### 🔹 Success & Error Handling

- ❌ Inline error messages for invalid input
- ✅ Success message on successful submission
- Form resets after successful registration

---

## 🧪 Automation Testing (Cypress)

### Test Scenarios Covered

#### 🔴 Negative Scenario

- Missing required field (Last Name)
- Field-level validation check
- Submit button disabled
- Screenshot captured: `error-state.png`

#### 🟢 Positive Scenario

- All valid inputs
- Successful form submission
- Success message validation
- Screenshot captured: `success-state.png`

#### 🧠 Form Logic Validation

- Country → State → City dependency
- Password strength validation
- Confirm password mismatch
- Submit button disabled until valid

---

## 📂 Project Structure

Intelligent-Registration-System
│
├── frontend
│ ├── index.html
│ ├── css
│ └── js
│
├── automation
│ ├── cypress
│ │ ├── e2e
│ │ │ └── registration.cy.js
│ │ └── screenshots
│ └── cypress.config.js
│
└── README.md

---

## ▶️ How to Run the Project

### 1️⃣ Run Frontend

- Open `frontend/index.html`
- Start **Live Server** (Port: 5500)

### 2️⃣ Run Cypress Automation

```bash
cd automation
npx cypress open
Select E2E Testing

Choose browser

Run registration.cy.js

📸 Screenshots
error-state.png

success-state.png

🏆 Key Highlights
Real-world form behavior

Field-level validation testing

No forced clicks on disabled elements

Automation aligned with actual UI logic

👨‍💻 Author
Chaitanya Darekar
Frontend Developer


---

# ✅ 2️⃣ SUBMISSION CHECKLIST

✔ Source Code (`HTML / CSS / JS`)
✔ Cypress Automation Script
✔ Screenshots (Error + Success)
✔ Automation Execution Video
✔ README.md Documentation
```
