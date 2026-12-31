# DevAlert – Smart Incident & Alert Management System

## 1. Project Overview

DevAlert is a web-based incident management application designed to help software teams report, track, and manage technical issues in their applications.

Users can create incidents, view reported issues, update their status, and delete incidents.

## 2. Features

- Create new incidents.
- View all reported incidents.
- Set incident priority: Low, Medium, High, Critical.
- Update incident status: Open, In Progress, Resolved.
- Delete incidents.
- MongoDB database integration.
- REST API-based communication.
- Basic input validation and error handling.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | JavaScript runtime |
| Express.js | Backend API |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modelling |
| JavaScript | Application development |
| Git and GitHub | Version control |

## 4. Project Structure

```text
DevAlert/
├── backend/
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── IncidentRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
├── .gitignore
└── README.md
```

## 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/incidents` | Create an incident |
| GET | `/api/incidents` | Retrieve all incidents |
| PUT | `/api/incidents/:id` | Update an incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## 7. Testing

The following operations were tested:

- Creating incidents.
- Retrieving incidents.
- Updating incident status.
- Deleting incidents.
- Handling invalid MongoDB IDs with HTTP 400.
- Handling valid but nonexistent IDs with HTTP 404.

API testing was performed using Postman.

## 8. AI-Assisted Development Using CodeZero

CodeZero was used as an AI development assistant during the development and review of DevAlert.

### Activity 1: Project Architecture Review

- **Task:** Reviewed the MERN project architecture.
- **AI Assistance:** Explained frontend-backend communication, MongoDB integration, and CRUD flow.
- **Independent Verification:** Compared the explanation with the actual project files.
- **Outcome:** Identified architecture and reliability improvements.

### Activity 2: Backend Code Review

- **Task:** Reviewed the Mongoose schema and Express CRUD routes.
- **AI Assistance:** Identified validation, error-handling, and security improvements.
- **Independent Verification:** Checked the suggestions against the backend implementation.
- **Outcome:** Identified missing ObjectId validation and other backend improvements.

### Activity 3: Frontend Code Review

- **Task:** Reviewed React components, hooks, API calls, and form validation.
- **AI Assistance:** Identified loading-state, error-handling, and API communication improvements.
- **Independent Verification:** Compared the findings with the existing React application.
- **Outcome:** Identified frontend reliability improvements.

### Activity 4: ObjectId Validation Implementation

- **Task:** Improved invalid MongoDB ID handling in PUT and DELETE APIs.
- **AI Assistance:** CodeZero added a shared ObjectId validation helper and applied it to both routes.
- **Independent Verification:** Tested malformed IDs and valid-format nonexistent IDs using Postman.
- **Outcome:** Malformed IDs return HTTP 400, while valid IDs without matching incidents return HTTP 404. The changes were committed and pushed to GitHub.

## 9. Current Limitations

- No user authentication or authorization.
- No pagination or advanced filtering.
- Basic frontend interface.
- No automated testing suite.

## 10. Future Enhancements

- User authentication and role-based access.
- Email notifications for critical incidents.
- Dashboard with incident statistics.
- Advanced search and filtering.
- Automated testing.

## 11. GitHub Repository

[DevAlert – GitHub](https://github.com/Sowmiya-vishaal/DevAlert)

## 12. Conclusion

DevAlert demonstrates a basic MERN-stack incident management application with CRUD functionality, MongoDB integration, REST APIs, and AI-assisted development using CodeZero.