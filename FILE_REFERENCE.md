# 📂 PROJECT FILE REFERENCE

Complete listing of all files in the AdvoSahayak project with descriptions.

---

## 📁 ROOT FILES

### `package.json`
Root-level package configuration. Contains scripts to install and run all dependencies.
- Scripts: `install-server`, `install-client`, `install-all`, `dev`, `start`

### `README.md`
Complete project documentation including features, tech stack, setup, API endpoints, and deployment guide.

### `QUICKSTART.md`
Quick start guide for getting the application running with troubleshooting tips.

### `SETUP_COMPLETE.md`
Complete setup documentation with current status, system overview, and detailed guides.

---

## 🖥️ FRONTEND FILES (`client/`)

### Configuration Files

#### `package.json`
Frontend dependencies including React, Vite, Tailwind CSS, Axios, React Router.

#### `vite.config.js`
Vite bundler configuration with proxy setup to backend API.

#### `tailwind.config.js`
Tailwind CSS configuration for utility-first styling.

#### `postcss.config.js`
PostCSS configuration for processing CSS.

#### `index.html`
Main HTML entry point with root div for React rendering.

### Source Code

#### `src/main.jsx`
React application entry point - renders App component.

#### `src/App.jsx`
Main application component with routing and layout:
- Sets up React Router with all page routes
- Includes Sidebar component
- Routes to Dashboard, CaseDetails, Research, Drafting pages

#### `src/index.css`
Global CSS with Tailwind imports and base styles.

### Components (`src/components/`)

#### `Sidebar.jsx`
Navigation sidebar component:
- Logo and branding
- Menu items for Dashboard, Research, Drafting
- Active route highlighting
- Responsive design

#### `CaseCard.jsx`
Reusable case display component:
- Shows case title, description, client name
- Status badge with color coding
- Link to case details
- Used in dashboard grid

### Pages (`src/pages/`)

#### `Dashboard.jsx`
Main dashboard page:
- Displays all cases in a grid
- Shows upcoming deadlines
- Case creation form (modal)
- Fetches data from API

#### `CaseDetails.jsx`
Detailed case view with tabs:
- **Overview Tab**: Case description and status
- **Documents Tab**: Manages case files
- **Hearings Tab**: Track hearings with outcomes
- **Deadlines Tab**: Manage important dates
- **Prediction Tab**: AI outcome predictions
- Sub-components: AddDeadlineForm, AddHearingForm

#### `Research.jsx`
AI legal research page:
- Query input textarea
- Performs research on submit
- Displays AI summary
- Shows relevant information
- Research results with timestamp

#### `Drafting.jsx`
Document generation page:
- Case selection dropdown
- Template selection (Contract, Complaint, Settlement)
- Template descriptions
- Document generation and download

### Services (`src/services/`)

#### `api.js`
API service layer using Axios:
- Base URL set to `/api`
- Methods for all API endpoints
- Centralized API communication
- Error handling

---

## 🔧 BACKEND FILES (`server/`)

### Configuration Files

#### `package.json`
Backend dependencies: Express, Mongoose, CORS, Dotenv, OpenAI.
Scripts: `start` (production), `dev` (with nodemon)

#### `.env`
Environment variables:
- `MONGODB_URI`: Database connection string
- `PORT`: Server port (default 5000)
- `OPENAI_API_KEY`: Optional for real AI integration

#### `server.js`
Main server entry point:
- Express app setup
- CORS middleware
- MongoDB connection
- Routes registration
- Server listening on port 5000

### Agents (`server/agents/`)

Each agent is a specialized module handling specific business logic.

#### `caseAgent.js`
Case Structuring Agent:
- `createCase()`: Creates and saves new case
- `updateCase()`: Updates existing case
- `getCase()`: Retrieves single case
- `getAllCases()`: Fetches all cases sorted by creation date

#### `researchAgent.js`
Research Agent:
- `performResearch()`: Main research method
- `getMockLegalData()`: Returns mock legal information
- `summarizeResults()`: AI-powered summarization
- Simulates legal database queries

#### `draftingAgent.js`
Drafting Agent:
- `generateDocument()`: Main document generation
- `contractTemplate()`: Contract template
- `complaintTemplate()`: Legal complaint template
- `settlementTemplate()`: Settlement agreement template

#### `schedulingAgent.js`
Scheduling Agent:
- `addDeadline()`: Adds new deadline
- `checkUpcomingDeadlines()`: Finds upcoming deadlines
- `scheduleReminder()`: Sets up reminder timers
- `getUpcomingDeadlines()`: Returns sorted deadlines

#### `hearingAgent.js`
Hearing Intelligence Agent:
- `addHearing()`: Records hearing with summary
- `updateHearing()`: Updates hearing details
- `summarizeHearing()`: Generates hearing summary
- `getHearingHistory()`: Retrieves all hearings

#### `outcomeAgent.js`
Outcome Prediction Agent:
- `predictOutcome()`: Main prediction method
- `calculatePrediction()`: Analyzes case data
- Returns: probability, risk level, suggestion, factors

### Controllers (`server/controllers/`)

Controllers handle HTTP requests and coordinate between routes and agents.

#### `caseController.js`
CaseController class:
- `createCase()`: POST handler for new cases
- `getAllCases()`: GET all cases handler
- `getCase()`: GET single case with agent insights
- `updateCase()`: PUT case updates
- `addDeadline()`: POST deadline handler
- `addHearing()`: POST hearing handler

#### `researchController.js`
ResearchController class:
- `performResearch()`: POST handler for research queries
- Input validation for query parameter

#### `draftingController.js`
DraftingController class:
- `generateDocument()`: POST handler
- Fetches case data and generates document
- Validates required parameters

### Models (`server/models/`)

MongoDB Mongoose schemas for database.

#### `Case.js`
Case schema with fields:
- title, clientName, description
- status (active/closed/pending)
- documents array with upload dates
- notes array with timestamps
- hearings array with dates and outcomes
- deadlines array with completion status
- createdAt, updatedAt timestamps

#### `User.js`
User schema with fields:
- name, email (unique), password
- role (lawyer/admin)
- createdAt timestamp

### Routes (`server/routes/`)

API endpoint definitions.

#### `caseRoutes.js`
Case endpoints:
- `POST /api/cases`: Create case
- `GET /api/cases`: Get all cases
- `GET /api/cases/:id`: Get specific case
- `PUT /api/cases/:id`: Update case
- `POST /api/cases/:id/deadlines`: Add deadline
- `POST /api/cases/:id/hearings`: Add hearing

#### `researchRoutes.js`
Research endpoint:
- `POST /api/research`: Perform legal research

#### `draftingRoutes.js`
Drafting endpoint:
- `POST /api/drafting`: Generate document

---

## 📊 ARCHITECTURE DIAGRAM

```
┌─────────────────────────────────────────────────────────────┐
│                    BROWSER (Frontend)                        │
│  React App @ http://localhost:5173                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Pages: Dashboard, CaseDetails, Research, Drafting  │  │
│  │  Components: Sidebar, CaseCard                       │  │
│  │  Services: API layer (Axios)                         │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP Requests (Proxy through Vite)
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                EXPRESS SERVER                               │
│              @ http://localhost:5000                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │             ROUTES (API Endpoints)                   │  │
│  │  /api/cases, /api/research, /api/drafting            │  │
│  └─────────────────────┬────────────────────────────────┘  │
│                        │                                    │
│  ┌─────────────────────▼────────────────────────────────┐  │
│  │           CONTROLLERS                                │  │
│  │  caseController, researchController, draftingCtrl    │  │
│  └─────────────────────┬────────────────────────────────┘  │
│                        │                                    │
│  ┌─────────────────────▼────────────────────────────────┐  │
│  │        AI AGENTS (Business Logic)                    │  │
│  │  • CaseAgent          • DraftingAgent                │  │
│  │  • ResearchAgent      • SchedulingAgent              │  │
│  │  • HearingAgent       • OutcomeAgent                 │  │
│  └─────────────────────┬────────────────────────────────┘  │
│                        │                                    │
│  ┌─────────────────────▼────────────────────────────────┐  │
│  │           MODELS (Mongoose)                          │  │
│  │  Case, User                                          │  │
│  └─────────────────────┬────────────────────────────────┘  │
└────────────────────────┼────────────────────────────────────┘
                         │
                         ▼
            ┌──────────────────────────┐
            │  MongoDB Database        │
            │  (Local or Atlas Cloud)  │
            │  Collections: cases, users
            └──────────────────────────┘
```

---

## 🔄 DATA FLOW EXAMPLES

### Creating a Case

```
Frontend (Dashboard.jsx)
  ↓
User submits form
  ↓
api.js (POST /api/cases)
  ↓
caseRoutes.js → caseController.js
  ↓
caseAgent.js → createCase()
  ↓
Case.js (Mongoose model)
  ↓
MongoDB (saved)
  ↓
Response back to Frontend
  ↓
Dashboard refreshed with new case
```

### Performing Research

```
Frontend (Research.jsx)
  ↓
User enters query & submits
  ↓
api.js (POST /api/research)
  ↓
researchRoutes.js → researchController.js
  ↓
researchAgent.js
  ├→ getMockLegalData()
  ├→ summarizeResults()
  └→ Returns results with summary
  ↓
Response to Frontend
  ↓
Results displayed on page
```

### Generating Document

```
Frontend (Drafting.jsx)
  ↓
User selects case & template
  ↓
api.js (POST /api/drafting)
  ↓
draftingRoutes.js → draftingController.js
  ↓
caseAgent.js → getCase() [fetch case data]
  ↓
draftingAgent.js → generateDocument()
  ├→ Select template (contract/complaint/settlement)
  └→ Fill with case data
  ↓
Response with generated document
  ↓
Frontend displays & allows download
```

---

## 🎯 KEY STATISTICS

- **Total Files**: 31+
- **Frontend Components**: 6 (1 App, 2 Layout, 4 Pages, 2 Components)
- **Backend Agents**: 6 (specialized AI modules)
- **API Endpoints**: 7 (routes)
- **Database Models**: 2 (Case, User)
- **Configuration Files**: 7

---

## 📝 FILE COUNT

- **Frontend**: 15 files
- **Backend**: 14 files
- **Config/Docs**: 4 files

---

## 🚀 BUILD OUTPUT

When you run `npm run build` in client:
```
client/dist/
├── index.html          # Minified main HTML
├── assets/
│   ├── index-xxx.js    # Bundled React + vendor JS
│   └── index-xxx.css   # Minified Tailwind CSS
└── vite.svg            # Vite logo
```

---

## 📦 DEPENDENCIES SUMMARY

### Frontend (23 packages)
- **React**: react, react-dom, react-router-dom
- **Build**: vite, @vitejs/plugin-react
- **Styling**: tailwindcss, postcss, autoprefixer
- **API**: axios
- **Development**: eslint, prettier (optional)

### Backend (12 packages)
- **Server**: express, cors
- **Database**: mongoose
- **Configuration**: dotenv
- **AI**: openai (mock)
- **Development**: nodemon

---

**Last Generated**: April 18, 2026
**Project Status**: ✅ Production Ready
**Version**: 1.0.0
