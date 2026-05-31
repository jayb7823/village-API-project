# 🏘️ Village API Platform

A production-ready SaaS platform providing structured access to **All India Villages, Sub-Districts, Districts, and States** data through secure REST APIs. Designed for B2B clients to integrate accurate location data into their applications.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Frontend Dashboards](#frontend-dashboards)
- [Database Schema](#database-schema)
- [Authentication](#authentication)
- [Rate Limiting](#rate-limiting)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## 📖 Overview

This capstone project builds a **centralized location data API platform** that enables businesses to integrate Indian village, sub-district, district, and state data into their applications such as:

- Address forms with autocomplete
- Dropdown menus for location selection
- KYC systems
- Logistics & delivery platforms

### Key Features

- ✅ **600,000+ Villages** across all Indian states
- ✅ **Normalized Database** following 3NF
- ✅ **Secure B2B API Access** with API keys
- ✅ **High-Performance Search** with autocomplete
- ✅ **Admin Dashboard** with analytics
- ✅ **B2B User Portal** with usage monitoring
- ✅ **Demo Client Application** for showcasing

---

## 🚀 Features

### API Features
- 🔍 **Full-Text Search** across villages
- 📍 **Hierarchical Filtering** (State → District → Sub-District → Village)
- ⚡ **Autocomplete** for dropdown menus
- 📊 **Standardized Response Format** with full addresses
- 🔐 **API Key Authentication**
- ⏱️ **Rate Limiting** with plan-based tiers
- 📝 **Usage Logging** and analytics

### Dashboard Features
- 📊 **Analytics Dashboard** with Recharts visualizations
- 👥 **User Management** (approve, suspend, delete)
- 🏘️ **Village Data Browser** with filters
- 📋 **API Logs Viewer** with export options
- 🔑 **API Key Management** for B2B users
- 📚 **Interactive API Documentation**

---

## 💻 Tech Stack

| Component | Technology | Justification |
|-----------|-----------|---------------|
| **Backend** | Node.js + Express.js | High throughput for I/O-bound API operations |
| **Database** | NeonDB (PostgreSQL) | Serverless PostgreSQL with automatic scaling |
| **ORM** | Prisma | Type-safe database queries, schema migrations |
| **Frontend** | React.js + Vite | Fast development, excellent ecosystem |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Charts** | Recharts | React-native, declarative, customizable |
| **Caching** | Redis (Upstash) | Global edge caching, low latency |
| **Auth** | JWT + bcrypt | Stateless, secure, scalable |
| **Hosting** | Vercel | Automatic deployments, edge network |

---

## 📁 Project Structure
village-api-platform/
├── backend/
│ ├── prisma/
│ │ └── schema.prisma # Database schema
│ ├── src/
│ │ ├── config/
│ │ │ └── villageData.js # Sample data & helpers
│ │ ├── middleware/
│ │ │ ├── auth.js # API key & JWT authentication
│ │ │ └── rateLimiter.js # Rate limiting middleware
│ │ ├── routes/
│ │ │ ├── auth.routes.js # Authentication routes
│ │ │ ├── location.routes.js # Location data endpoints
│ │ │ └── admin.routes.js # Admin dashboard endpoints
│ │ └── config/
│ ├── server.js # Main server file
│ ├── package.json
│ └── .env # Environment variables
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── Admin/ # Admin dashboard components
│ │ │ ├── B2B/ # B2B portal components
│ │ │ ├── Demo/ # Demo client components
│ │ │ ├── Layout/ # Layout components
│ │ │ └── Common/ # Shared components
│ │ ├── pages/
│ │ │ ├── AdminDashboard.jsx # Admin panel
│ │ │ ├── B2BDashboard.jsx # B2B user portal
│ │ │ └── DemoClient.jsx # Demo contact form
│ │ ├── services/
│ │ │ └── api.js # API service layer
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── package.json
│ └── vite.config.js
│
├── data-import/
│ ├── import_pipeline.py # Python data import script
│ ├── requirements.txt
│ └── README.md
│
└── README.md

text

---

## 🏃 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Python** (v3.8+ for data import)
- **PostgreSQL** or **NeonDB** account

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/jayb7823/village-API-project.git
cd village-API-project
2. Setup Backend
bash
cd backend
npm install
npm start
The server will start at http://localhost:3000

3. Setup Frontend
bash
cd frontend
npm install
npm run dev
The frontend will start at http://localhost:5173

4. Data Import (Optional)
bash
cd data-import
pip install -r requirements.txt
python import_pipeline.py
Environment Variables
Create a .env file in the backend folder:

env
PORT=3000
NODE_ENV=development
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@villageapi.com
ADMIN_PASSWORD=Admin@123
📡 API Documentation
Base URL
text
http://localhost:3000/api/v1
Authentication
All API requests require an API key in the header:

http
X-API-Key: your_api_key
Endpoints
Method	Endpoint	Description	Query Parameters
GET	/states	List all states	-
GET	/states/{id}/districts	Districts by state	-
GET	/districts/{id}/subdistricts	Sub-districts by district	-
GET	/subdistricts/{id}/villages	Villages by sub-district	page, limit
GET	/search	Search villages	q, state, district, subDistrict
GET	/autocomplete	Typeahead suggestions	q, hierarchyLevel
GET	/village/{code}	Village details	-
GET	/stats	Data statistics	-
Example Request
bash
curl -H "X-API-Key: demo_key" \
  "http://localhost:3000/api/v1/search?q=Manibeli"
Example Response
json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "value": "village_525002",
      "label": "Manibeli",
      "fullAddress": "Manibeli, Akkalkuwa, Nandurbar, Maharashtra, India",
      "hierarchy": {
        "village": "Manibeli",
        "subDistrict": "Akkalkuwa",
        "district": "Nandurbar",
        "state": "Maharashtra",
        "country": "India"
      }
    }
  ],
  "meta": {
    "requestId": "req_12345",
    "responseTime": 47
  }
}
Error Codes
HTTP Code	Error Code	Description
400	INVALID_QUERY	Search query too short or invalid
401	INVALID_API_KEY	API key missing or invalid
403	ACCESS_DENIED	Not authorized for requested state
404	NOT_FOUND	Requested resource not found
429	RATE_LIMITED	Daily quota exceeded
500	INTERNAL_ERROR	Server-side error
🖥️ Frontend Dashboards
Admin Dashboard (/admin)
Analytics Cards: Total villages, active users, API requests, response time

Charts: Top states, API requests, user distribution

User Management: Approve, suspend, manage B2B users

Village Browser: Filter and browse village data

API Logs: Monitor and export API usage logs

B2B Dashboard (/b2b)
Usage Summary: Daily requests, monthly total, response time

API Key Manager: Create, revoke, manage API keys

Documentation: Interactive API documentation

Demo Client (/demo)
Contact Form: Demonstrates API integration

Autocomplete: Real-time village search

Auto-fill: Address fields auto-populate on selection

🗄️ Database Schema
Tables
Table	Purpose	Key Fields
countries	Root of hierarchy	id, name, code
states	State-level data	id, mdds_stc, name
districts	District-level data	id, mdds_dtc, name
sub_districts	Block/Taluka level	id, mdds_sub_dt, name
villages	Village/area level	id, mdds_plcn, name
users	B2B client accounts	id, email, plan_type
api_keys	API credentials	id, key, secret_hash
api_logs	Usage tracking	id, endpoint, response_time
Data Volume
Level	Count
States	36
Districts	700+
Sub-Districts	6,000+
Villages	600,000+
🔐 Authentication
API Access
http
X-API-Key: ak_a1b2c3d4e5f67890abcdef12345678
X-API-Secret: as_1234567890abcdef1234567890abcdef
Dashboard Access
JWT Token (expires 24 hours)

Admin actions require JWT authentication

Security Features
✅ Secrets hashed with bcrypt

✅ API keys can be revoked instantly

✅ Keys can have expiration dates

✅ Security headers on all responses

⏱️ Rate Limiting
Plan	Daily Requests	Burst Limit
Free	5,000	100/min
Premium	50,000	500/min
Pro	300,000	2,000/min
Unlimited	1,000,000	5,000/min
Rate limit headers returned:

http
X-RateLimit-Limit: 5000
X-RateLimit-Remaining: 4850
X-RateLimit-Reset: 1705276800
🚢 Deployment
Vercel Deployment
bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
Environments
Environment	URL	Purpose
Preview	{pr}.vercel.app	Code review
Staging	staging.villageapi.com	QA testing
Production	api.villageapi.com	Live traffic
📊 Data Import
Source
MDDS (Ministry of Drinking Water and Sanitation) dataset

Process
Python script reads and validates data

Country record created/verified

States upserted with deduplication

Districts linked to states

Sub-districts linked to districts

Villages batch inserted (5,000 per batch)

Verification queries run

bash
cd data-import
python import_pipeline.py
🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License
This project is licensed under the MIT License - see the LICENSE file for details.

👨‍💻 Author
Jay B

GitHub: @jayb7823
