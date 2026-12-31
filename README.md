
# DevAlert – Smart Incident & Alert Management System

## 1. Project Overview

DevAlert is a MERN stack web application designed to help software teams report, track, update and manage technical incidents in their applications.

It provides a simple interface to create incidents, assign priorities, track their status and delete resolved or unnecessary incidents.

## 2. Features

- Create new incidents.
- View all reported incidents.
- Set incident priority (Low, Medium, High, Critical).
- Update incident status (Open, In Progress, Resolved).
- Delete incidents.
- Store incident details in MongoDB.
- Connect React frontend with Express REST APIs.
- Basic input validation and error handling.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JavaScript | Application programming |
| Postman | API testing |
| Git & GitHub | Version control |

## 4. Project Architecture

```text
DEVAlert/
│
├── backend/
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## 5. API Endpoints

Base URL: `http://localhost:5000/api/incidents`

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/incidents | Create an incident |
| GET | /api/incidents | Retrieve all incidents |
| PUT | /api/incidents/:id | Update an incident |
| DELETE | /api/incidents/:id | Delete an incident |

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- VS Code
- Postman

### Backend Setup

1. Open the backend folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

4. Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Frontend Setup

1. Open another terminal.
2. Navigate to the frontend folder:

```bash
cd frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the React application:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 7. Testing

The following operations were tested:

- Creating an incident using Postman.
- Retrieving incidents using GET API.
- Updating incident status and priority using PUT API.
- Deleting incidents using DELETE API.
- Creating incidents through the React frontend.
- Updating incident status through the React frontend.
- Deleting incidents through the React frontend.
- Verifying stored incident data in MongoDB Atlas.

## 8. AI-Assisted Development – CodeZero

CodeZero was used as an AI development tool during this project.

### Development Activities

Document 3–5 actual activities here. For each activity, mention:

1. Task performed using CodeZero.
2. How CodeZero helped.
3. What I independently checked or tested.
4. Final result.

Only include activities that were actually performed using CodeZero.

## 9. Known Limitations

- User authentication is not implemented.
- Email and real-time notifications are not implemented.
- The application currently provides basic incident management features.

## 10. Future Enhancements

- User login and authentication.
- Search and filter incidents.
- Dashboard statistics.
- Real-time incident notifications.
- Incident assignment to team members.

## 11. Conclusion

DevAlert demonstrates the development of a full-stack incident management application using MongoDB, Express.js, React.js and Node.js. It provides basic CRUD functionality and demonstrates frontend, backend and database integration.
