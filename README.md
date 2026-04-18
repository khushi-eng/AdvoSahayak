# AdvoSahayak - AI-Powered Legal Workflow Agent

A comprehensive multi-agent AI system designed to assist lawyers in managing legal cases end-to-end. This application simulates a "Digital Legal Assistant" with modular AI agents handling different aspects of legal workflow.

## 🚀 Features

### Core Functionality
- **Case Management**: Create, view, and manage legal cases with client information
- **AI Legal Research**: Perform intelligent legal research with AI-powered summarization
- **Document Drafting**: Generate legal documents from templates using case context
- **Deadline Tracking**: Automated deadline and hearing management with reminders
- **Case Intelligence**: AI-based outcome prediction and risk assessment

### Multi-Agent Architecture
- **Case Structuring Agent**: Converts raw input into structured case data
- **Research Agent**: Performs legal research and provides AI summaries
- **Drafting Agent**: Generates legal documents from templates
- **Scheduling Agent**: Manages deadlines and court dates
- **Hearing Intelligence Agent**: Tracks and summarizes hearing outcomes
- **Outcome Prediction Agent**: Provides success probability and risk assessment

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **OpenAI API** (mock implementation included)

## 📁 Project Structure

```
AdvoSahayak/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Main application pages
│   │   └── services/      # API service layer
│   └── package.json
├── server/                 # Node.js backend
│   ├── agents/            # AI agent modules
│   ├── controllers/       # Route controllers
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   └── server.js         # Main server file
└── package.json          # Root package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AdvoSahayak
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**

   Create a `.env` file in the `server` directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/advo-sahayak
   PORT=5000
   OPENAI_API_KEY=your_openai_api_key_here  # Optional - mock AI used if not provided
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Start the application**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend (port 5173).

## 📡 API Endpoints

### Cases
- `POST /api/cases` - Create a new case
- `GET /api/cases` - Get all cases
- `GET /api/cases/:id` - Get case details
- `PUT /api/cases/:id` - Update a case
- `POST /api/cases/:id/deadlines` - Add deadline
- `POST /api/cases/:id/hearings` - Add hearing

### Research
- `POST /api/research` - Perform legal research

### Drafting
- `POST /api/drafting` - Generate legal document

## 🤖 AI Agents

### Case Structuring Agent
Handles case creation and data structuring, ensuring all case information is properly formatted and stored.

### Research Agent
Performs legal research queries and provides AI-powered summaries of relevant legal information.

### Drafting Agent
Generates legal documents using predefined templates and case-specific context.

### Scheduling Agent
Manages deadlines, court dates, and sends automated reminders for upcoming events.

### Hearing Intelligence Agent
Tracks hearing updates, stores outcomes, and provides intelligent summaries.

### Outcome Prediction Agent
Analyzes case data to provide success probability, risk assessment, and strategic suggestions.

## 🎨 UI Features

- **Modern Design**: Clean, lawyer-friendly interface
- **Responsive Layout**: Works on desktop and mobile devices
- **Sidebar Navigation**: Easy access to all features
- **Case Cards**: Visual case management
- **Tabbed Interface**: Organized case details view

## 🔧 Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run install-server` - Install server dependencies
- `npm run install-client` - Install client dependencies
- `npm run install-all` - Install all dependencies

### Building for Production

```bash
cd client && npm run build
cd ../server && npm start
```

## 📝 Mock Data

The application includes comprehensive mock data for:
- Legal research responses
- AI summarization
- Outcome predictions
- Document templates

## 🔒 Security Note

This is a demonstration application. In production, implement proper authentication, input validation, and security measures.

## 📄 License

ISC License

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Disclaimer**: This application is for educational and demonstration purposes. It does not provide actual legal advice and should not be used in real legal practice without proper validation and professional oversight.