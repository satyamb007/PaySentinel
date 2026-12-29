# PaySentinel 🛡️⚡

> **Real-Time Pre-Authorization AI Fraud Defense for UPI & Payment Infrastructure**

PaySentinel is an intelligent pre-authorization fraud prevention platform engineered for UPI payment applications, mobile banking SDKs, and core banking gateways. It intercepts payment requests **before** the UPI PIN / authorization challenge, analyzing live context, device telemetry, behavioral anomalies, and beneficiary trust scores in milliseconds.

---

## 🚀 Key Features

- **⚡ Pre-Authorization Interception**: Evaluates transaction risk inline prior to UPI PIN entry with sub-millisecond overhead.
- **📱 Multi-Signal Risk Engine**:
  - **Device Context & Fingerprinting**: Parses browser, OS, network headers, and environmental anomalies.
  - **Behavioral Profiling**: Detects volume spikes, velocity anomalies, first-time large transfers, and unusual hours.
  - **Beneficiary Trust Scoring**: Tracks relationship history, transaction frequency, and trusted recipient status.
- **🛡️ Three-Tier Decision Matrix**:
  - ALLOW (Risk < 30): Seamless zero-friction authorization.
  - VERIFY (Risk 30–70): Step-up challenge (Biometrics / 2FA / Emergency verification).
  - HOLD (Risk > 70): Pre-emptive block with scam intervention alerts.
- **📊 Real-Time Interactive Simulator**: Interactive sandbox with live telemetry, dynamic scoring sliders, threat simulators, and animated transaction breakdowns.
- **🔌 Multi-Platform SDK Architecture**: Integration blueprints for Android (Kotlin), iOS (Swift), React Native, and Node.js / Core Banking API Gateway.
- **💾 Resilient Database Layer**: MongoDB persistence with seamless fallback to in-memory store for local testing without database dependencies.

---

## 🏗️ Architecture Overview

`mermaid
flowchart LR
    A[Client / UPI App] -->|Pre-Auth Hook| B[PaySentinel API Gateway]
    B --> C[Context & Device Service]
    B --> D[Beneficiary Service]
    B --> E[Behaviour Service]
    C --> F[Risk Engine Matrix]
    D --> F
    E --> F
    F -->|Verdict: ALLOW / VERIFY / HOLD| B
    B -->|Log Transaction & Telemetry| G[(MongoDB / In-Memory Store)]
    B -->|Structured Response| A
`

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Backend**: Node.js, Express 5, Mongoose (MongoDB ODM), dotenv, CORS
- **Tooling**: PostCSS, Autoprefixer, TypeScript Compiler

---

## 📋 Project Structure

`	ext
PaySentinel/
├── backend/
│   ├── config/              # MongoDB connection with resilient fallback
│   ├── controllers/         # Payment, transaction, and beneficiary controllers
│   ├── middleware/          # Global error handling and 404 middleware
│   ├── models/              # Mongoose schemas (User, Transaction, Beneficiary, FraudLog)
│   ├── routes/              # Express API route declarations
│   ├── services/            # Risk scoring, context, device, and behaviour services
│   ├── utils/               # Structured logging utility
│   ├── .env.example         # Backend environment variables template
│   └── server.js            # Express application entry point
├── src/
│   ├── components/          # Reusable UI components & simulation widgets
│   ├── pages/               # HeroPage, PlatformPage
│   ├── App.tsx              # Router configuration
│   ├── main.tsx             # Application bootstrap
│   └── index.css            # Custom styling and pixel design tokens
├── .env.example             # Frontend environment variables template
├── .gitignore               # Comprehensive Git ignore rules
├── package.json             # Scripts & dependencies
├── tsconfig.json            # TypeScript compiler configuration
└── vite.config.ts           # Vite bundler configuration
`

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn** / **pnpm**
- **MongoDB** *(Optional)*: If MongoDB is not running, the server automatically operates in in-memory fallback mode for local development.

### 2. Clone and Install Dependencies
`ash
git clone https://github.com/<your-username>/PaySentinel.git
cd PaySentinel
npm install
`

### 3. Configure Environment Variables
Copy the example environment files:

`ash
# Frontend environment variables
cp .env.example .env

# Backend environment variables
cp backend/.env.example backend/.env
`

Default settings in ackend/.env:
`env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/paysentinel
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
LOG_LEVEL=INFO
`

### 4. Run the Application

#### Option A: Run Both (Dual Terminal)

**Terminal 1 (Backend Server):**
`ash
npm run server
# Server will start on http://localhost:5000
`

**Terminal 2 (Frontend Client):**
`ash
npm run dev
# Frontend will start on http://localhost:5173
`

#### Option B: Build for Production
`ash
npm run build
npm run preview
`

---

## 📡 API Reference

### 1. Pre-Authorization Risk Analysis
- **URL**: POST /api/payment/analyze
- **Payload**:
  `json
  {
    "userId": "user_123",
    "upiId": "merchant@upi",
    "amount": 45000,
    "deviceHints": {
      "timezone": "Asia/Kolkata",
      "platform": "Android"
    }
  }
  `
- **Response**:
  `json
  {
    "success": true,
    "riskScore": 65,
    "decision": "VERIFY",
    "reasons": [
      "New Beneficiary",
      "Large Amount (3x avg)",
      "New Device Detected"
    ],
    "transactionId": "66b4f9a...",
    "context": { ... }
  }
  `

### 2. Transaction Management
- GET /api/transactions — Query recent transactions with optional filters (?limit=50&decision=HOLD).
- GET /api/transactions/:id — Retrieve a single transaction record by ID.
- GET /api/transactions/stats — Aggregated transaction counts and average risk scores.

### 3. Beneficiary Management
- GET /api/beneficiaries — Fetch known beneficiaries for a user.
- POST /api/beneficiaries/trust — Mark a beneficiary as verified/trusted.

### 4. Health Check
- GET /api/health — Service status, version, and uptime check.

---

## 🔒 Security Best Practices

- **Zero Plaintext Secrets**: Sensitive secrets, credentials, and connection strings must always be loaded via environment variables (.env) and never committed to source control.
- **CORS Protection**: Access to backend endpoints is restricted to authorized frontend origins.
- **Graceful Error Masking**: Stack traces are suppressed in production mode (NODE_ENV=production) to prevent internal system information leakage.
- **Input Sanitization**: Request bodies and numeric fields are strictly validated before being processed by the risk engine.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
## Team Contributor
- Satyam Birari ([@satyamb007](https://github.com/satyamb007))