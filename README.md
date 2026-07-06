# Job Board API

A fully functional RESTful API for a Job Board application. Built with Node.js, Express, and MongoDB Atlas. 

This project demonstrates how to model relational data using Mongoose (Companies, Jobs, and Applications), implement robust data validation, and build advanced querying endpoints.

## 🚀 Features

- **MongoDB Integration:** Fully connected to a cloud MongoDB Atlas database.
- **Mongoose Models:** 
  - `Company`: Name, logo, website, description, industry, founded year.
  - `Job`: Title, requirements, salary ranges, job type, deadline.
  - `Application`: Applicant details, resume URLs, application status.
- **Advanced Querying:** Filter jobs dynamically by `keyword`, `location`, or `type` (e.g. `?keyword=react&location=remote`).
- **Data Population:** Responses automatically embed and populate associated company details inside job listings.
- **Data Validation:** Strict Mongoose schemas enforcing required fields, enum types, max lengths, and Regex URL/Email matching.

## 🛠️ Tech Stack

- **Node.js** & **Express**
- **MongoDB** & **Mongoose**
- **dotenv** (for environment variables)

## 💻 Local Setup Instructions

Follow these steps to run the project locally on your machine.

**1. Clone the repository**
```bash
git clone https://github.com/Sherry050-tech/Job-Board-DB-integartion.git
cd Job-Board-DB-integartion
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure Environment Variables**
Create a `.env` file in the root of the project and add your MongoDB connection string and preferred port:
```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string_here
```

**4. Seed the Database (Optional but recommended)**
Run the included seed script to instantly populate your database with 5 dummy companies and 15 dummy jobs to test with:
```bash
node seed.js
```

**5. Start the Server**
```bash
npm run dev
```
The API will now be running on `http://localhost:3000`.

## 🌐 API Endpoints

### Companies
- `GET /companies` - Get all companies
- `GET /companies/:id` - Get a single company
- `POST /companies` - Create a new company
- `PUT /companies/:id` - Update a company
- `DELETE /companies/:id` - Delete a company

### Jobs
- `GET /jobs` - Get all jobs (Supports filters: `?keyword=dev&type=remote`)
- `GET /jobs/:id` - Get a single job
- `POST /jobs` - Create a new job
- `PUT /jobs/:id` - Update a job
- `DELETE /jobs/:id` - Delete a job

### Applications
- `GET /applications` - Get all applications
- `GET /jobs/:jobId/applications` - Get all applications for a specific job
- `POST /applications` - Submit an application
- `PUT /applications/:id` - Update application status (pending, accepted, etc.)
- `DELETE /applications/:id` - Delete an application
