# CivicTrack – Community Issue Reporting & Tracking System

## Live Demo

### Frontend
[https://community-issue-reporting-and-track.vercel.app/](https://community-issue-reporting-and-track.vercel.app/)
---

### Backend API
[https://community-issue-reporting-and-tracking.onrender.com/](https://community-issue-reporting-and-tracking.onrender.com/)
---

## Abstract

CivicTrack is a citizen-centric civic issue reporting and tracking platform that enables residents to report public infrastructure, sanitation, and safety problems with geo-tagged photos. The system provides complaint tracking, automated SLA-based escalation, duplicate detection, closure-proof verification, ward-level performance analytics, and privacy-aware moderation to improve transparency and accountability.

---

## Problem Statement

Existing civic reporting platforms often suffer from:

- Low transparency
- Lack of accountability
- Long resolution times
- No closure proof
- Poor escalation mechanisms

CivicTrack addresses these issues through transparent tracking, automated escalation, public dashboards, and resolution proof visibility.

---

## Features

### Citizen Portal

- User Registration & Login
- JWT Authentication
- Report Civic Issues
- Geo-tagged Complaint Submission
- Photo Upload via Cloudinary
- Anonymous Reporting
- View Submitted Complaints
- Real-Time Complaint Tracking
- Complaint Timeline
- Resolution Proof Viewing

### Admin Portal

- Complaint Management Dashboard
- Filter by Category and Status
- Ward Assignment
- Complaint Moderation
- Status Updates
- Resolution Notes
- Resolution Proof Upload
- False Report Detection
- Spam Handling
- Complaint Approval Workflow

### Public Dashboard

- Total Complaints
- Resolved Complaints
- Pending Complaints
- Escalated Complaints
- Resolution Rate Analytics
- Category Breakdown
- Ward-Level Resolution Performance
- Interactive Issue Map
- Recent Resolutions
- Before/After Closure Proof Display

---

## Smart Features

### SLA-Based Escalation

| Category | SLA |
|-----------|------|
| Open Manhole | 24 Hours |
| Public Safety | 24 Hours |
| Garbage | 48 Hours |
| Streetlight | 72 Hours |
| Pothole | 7 Days |
| Encroachment | 14 Days |

Automatic escalation occurs when the SLA deadline is exceeded.

---

### Duplicate Detection

Duplicate reports are detected using:

- Same category
- Within 50-meter radius
- Submitted within 7 days

Instead of creating a duplicate complaint, users support the existing report.

---

### Closure Proof Verification

Administrators upload proof images after resolution.

Citizens can view:

- Original complaint image
- Resolution proof image
- Resolution notes
- Complete timeline

---

### Anti-Harassment Protection

- Anonymous reporting supported
- No public exposure of citizen identities
- Admin moderation before public visibility
- Spam report handling
- False report detection
- Rejected report workflow
- Mandatory moderation reason

---

## DPDP Act 2023 Compliance

CivicTrack follows key principles of India's Digital Personal Data Protection Act (DPDP) 2023:

### Consent

Users consent to collection of:

- Name
- Email
- Complaint Information
- Location Data
- Uploaded Images

### Purpose Limitation

Data is collected solely for:

- Issue verification
- Complaint resolution
- Public service improvement

### Data Minimization

Only necessary information is collected.

### Security

- JWT Authentication
- Protected Routes
- Role-Based Access Control
- Secure Database Storage

### User Rights

Users may request:

- Data correction
- Data deletion

---

## Complaint Lifecycle

```text
Citizen Reports Issue
          ↓
Pending Review
          ↓
Admin Approval
          ↓
Assigned
          ↓
In Progress
          ↓
Resolved
          ↓
Closure Proof Uploaded
          ↓
Closed
```

---

## Ward-Level Performance Tracking

Complaints are assigned to wards.

Public dashboard displays:

```text
Ward 1 → 82% Resolved
Ward 2 → 65% Resolved
Ward 3 → 91% Resolved
```

This improves transparency and accountability.

---

## Tech Stack

### Frontend

- Next.js
- React
- Tailwind CSS
- Axios
- React Hook Form
- React Hot Toast
- React Leaflet

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

### Services

- Cloudinary
- OpenStreetMap
- Leaflet Maps
- Node Cron

---

## Database Schema

### Users

```text
name
email
password
role
```

### Reports

```text
title
description
category
status
ward
latitude
longitude
imageUrl
anonymous
visibilityStatus
slaDeadline
escalationLevel
supportCount
```

### Report Updates

```text
reportId
status
note
proofImage
createdAt
```

---

## Project Structure

```text
frontend/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── lib/
│   └── styles/

backend/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── jobs/
└── config/
```

---

## Key Outcomes

- Improved complaint transparency
- Automated accountability system
- Faster issue escalation
- Duplicate report reduction
- Public performance visibility
- Resolution proof verification
- Privacy-aware civic engagement

---

## Future Enhancements

- Multilingual Support
- Push Notifications
- Email Notifications
- Mobile App
- AI-Based Complaint Categorization
- GIS Ward Mapping
- Real-Time Updates via WebSockets


---

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/skmachra/Community-Issue-Reporting-and-Tracking-System.git

cd Community-Issue-Reporting-and-Tracking-System
```

---

## Backend Setup

### Navigate to Backend

```bash
cd backend
```

### Install Dependencies

```bash
npm install
```

### Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

```

### Start Backend

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

---

## Frontend Setup

### Open New Terminal

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### Start Frontend

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:3000
```

---

## Team

Community Issue Reporting & Tracking System

Built as a civic-tech solution to improve transparency, accountability, and citizen engagement in municipal services.