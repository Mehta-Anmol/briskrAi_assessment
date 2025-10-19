
# Meeting Summarizer API

This project is built as part of the Founding SDE Intern Screening Task (Briskr.ai).  
It is a lightweight backend service that accepts meeting transcripts, uses Gemini 2.5 Flash to generate concise summaries and extract actionable tasks, and stores the results in a **database**.

---

##  Features

- **POST /meetings** → Accepts a meeting title and transcript, processes it with AI to return:
  - A short **summary** 
  - A list of **action items**
- **GET /meetings** → Fetches all stored meetings with summaries and action items.
- **Database Integration** → Stores meeting details (id, title, transcript, summary, action_items, created_at).
- **AI Integration** → Uses Google Gemini API to summarize and extract key tasks.
- **Error Handling** → Graceful handling for invalid inputs or API failures.
- **Authentication** JWT Authentication for secure access.

---

##  Tech Stack

| Layer | Technology |
|-------|-------------|
| Backend | **Node.js (Express.js)** |
| AI Model | **Gemini 2.5 Flash (Google GenAI API)** |
| Database | **SQLite**  |
| Language | **JavaScript ** |
| Auth | **JWT** |

---

##  Folder Structure

```

.
├── index.js              # Entry point for Express app
├── db.js                 # SQLite setup and schema
├── ai.js                 # Gemini API integration logic
├── routes/
│   └── meetings.js       # Defines POST and GET endpoints
├── .env                  # Stores your GEMINI_API_KEY
├── package.json
└── README.md

````

---

##  Installation & Setup

### 1. Clone the repository
```bash
git clone 
cd MEETINGS
````

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory and add:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run the server

```bash
npm start
```

Server starts at:
 `http://localhost:5000`

---

##  API Endpoints

### **POST /auth/register**

Registers a new user and returns a JWT token upon success.

###Request:
```json
{
  "name": "Anmol Mehta",
  "password": "securePassword123"
}
```
###Response:
```json
{
"user registeres successfully"
}
```

### **POST /auth/login**
Logs in an existing user and returns a JWT token.
###Request:
```json
{
  "name": "Anmol Mehta",
  "password": "securePassword123"
}
```
###Response:
```json
{
"utoken" : "..."
}
```


### **POST /meetings**

Accepts a meeting transcript and returns summary + action items.

#### Request:

```json
{
  "title": "Sprint Planning",
  "transcript": "Team discussed project deadlines and assigned tasks to Anmol for the login bug fix."
}
```

#### Response:

```json
{
  "summary": "The team discussed upcoming deadlines and assigned Anmol to fix the login issue.",
  "actionItems": ["Fix login bug (Anmol)", "Prepare release build for Friday"]
}
```

---

### **GET /meetings**

Fetches all stored meeting summaries.

#### Response:

```json
[
  {
    "id": 1,
    "title": "Sprint Planning",
    "summary": "The team discussed upcoming deadlines and assigned Anmol to fix the login issue.",
    "action_items": ["Fix login bug (Anmol)", "Prepare release build for Friday"],
    "created_at": "2025-10-19T12:45:00Z"
  }
]
```

---

##  Postman Testing Guide

| Endpoint    | Method | Description                                     |
| ----------- | ------ | ----------------------------------------------- |
| `/meetings` | POST   | Send meeting transcript and get summary + tasks |
| `/meetings` | GET    | Fetch all meetings from DB                      |

**Headers:**

```
Content-Type: application/json
```

**Example Base URL:**

```
http://localhost:5000
```

---

##  Database Schema

| Field        | Type                  | Description                            |
| ------------ | --------------------- | -------------------------------------- |
| id           | INTEGER (Primary Key) | Unique meeting ID                      |
| title        | TEXT                  | Meeting title                          |
| transcript   | TEXT                  | Raw meeting transcript                 |
| summary      | TEXT                  | AI-generated summary                   |
| action_items | TEXT                  | Array of action items (stored as JSON) |
| created_at   | DATETIME              | Auto-generated timestamp               |

---

##  Future Enhancements

* [ ] Add JWT authentication
* [ ] Deploy on Render / Vercel
* [ ] Integrate vector embeddings for semantic search
* [ ] Implement background job queue for AI processing

---

##  Example `.env` File

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
DATABASE_URL=sqlite.db
```

---

##  Author

**Anmol Mehta**
📍 B.Tech CSE | VIT
🔗 [LeetCode](https://leetcode.com/u/Mehta_anmol_28/)
💼 Dedicated and passionate about backend systems, AI integration, and scalable architectures.

---

##  License

This project is built as part of **Briskr.ai – Founding SDE Intern Screening Task**
Use for learning or demonstration purposes only.

```

---

```
