# JCU Applicant Tracking System

A simple ATS for **JCU** with two portals — no login required.

- **Employee Portal**: Search candidates by mobile number and view their details + resume
- **Candidate Portal**: Submit application (name, mobile number, DOB, resume upload)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + React Router |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| File Storage | Cloudinary |

## Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- [Cloudinary](https://cloudinary.com) account (free tier works)

## Setup

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://cloud.mongodb.com) and sign in.
2. Create a **free cluster** (if you don't have one).
3. Under **Database Access**, create a database user with a username and password.
4. Under **Network Access**, add your IP address (or `0.0.0.0/0` for development).
5. Go to **Database → Connect → Drivers**, copy the connection string.
6. Replace `<password>` with your user's password and set the database name to `jcu-ats`.

Example connection string:

```
mongodb+srv://myuser:myPassword123@cluster0.xxxxx.mongodb.net/jcu-ats?retryWrites=true&w=majority
```

### 3. Configure backend environment

Edit `server/.env` and paste your Atlas connection string:

```
PORT=5001
MONGODB_URI=mongodb+srv://myuser:myPassword123@cluster0.xxxxx.mongodb.net/jcu-ats?retryWrites=true&w=majority
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

For Cloudinary, find credentials under **Dashboard → Account Details**.

### 4. Run the app

Start the backend (terminal 1):

```bash
npm run dev:server
```

Start the frontend (terminal 2):

```bash
npm run dev:client
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
ATS/
├── client/          # React frontend
│   └── src/
│       ├── pages/   # Home, Employee, Candidate
│       └── components/
├── server/          # Express API
│   ├── models/      # MongoDB schemas
│   ├── routes/      # API endpoints
│   └── config/      # Cloudinary config
└── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/candidates` | Submit candidate application (multipart form) |
| GET | `/api/candidates/search/:mobileNumber` | Search candidate by mobile number |
| GET | `/api/health` | Health check |

## Usage Flow

1. **Candidate** goes to the Candidate portal, fills the form, uploads resume → data saved to MongoDB, resume to Cloudinary
2. **Employee** goes to the Employee portal, enters the mobile number → sees name, DOB, submission date, and a link to view the resume
