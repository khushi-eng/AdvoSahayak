# 🚀 QUICK START GUIDE

## Project Successfully Created! 🎉

AdvoSahayak is fully set up and ready to run. Here's how to get started:

---

## ⚡ QUICK SETUP (2 Steps)

### Step 1: Start the Backend Server
Open a terminal in the `server` folder and run:
```bash
cd server
node server.js
```

You should see:
```
Server running on port 5000
MongoDB connected
```

### Step 2: Start the Frontend Application
Open another terminal in the `client` folder and run:
```bash
cd client
npm run dev
```

You should see something like:
```
VITE v4.4.5  ready in 234 ms

➜  Local:   http://localhost:5173/
```

---

## 🌐 Access the Application

**Frontend:** http://localhost:5173
**Backend API:** http://localhost:5000

---

## 📋 What You Can Do

### Dashboard
- View all your legal cases
- See upcoming deadlines at a glance
- Create new cases with a single click

### Case Details
- **Overview**: View case status and description
- **Documents**: Manage case documents
- **Hearings**: Track court hearings and outcomes
- **Deadlines**: Monitor important dates
- **Prediction**: Get AI-based outcome predictions

### AI Legal Research
- Enter any legal query (e.g., "contract dispute")
- Get AI-summarized legal information
- View relevant legal cases and precedents

### Document Drafting
- Select a case from your library
- Choose a document template (Contract, Complaint, Settlement)
- Generate a professional legal document
- Download as text file

---

## 🎨 Features Implemented

✅ **Multi-Agent Architecture**
- Case Structuring Agent
- Research Agent  
- Drafting Agent
- Scheduling Agent
- Hearing Intelligence Agent
- Outcome Prediction Agent

✅ **Full Stack Application**
- React frontend with modern UI
- Express backend API
- MongoDB integration
- Responsive design with Tailwind CSS

✅ **Core Functionalities**
- Case management (CRUD)
- AI legal research
- Document generation
- Deadline tracking
- Hearing management
- Case outcome prediction

---

## 🛠 Project Structure

```
AdvoSahayak/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   └── CaseCard.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CaseDetails.jsx
│   │   │   ├── Research.jsx
│   │   │   └── Drafting.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── agents/
│   │   ├── caseAgent.js
│   │   ├── researchAgent.js
│   │   ├── draftingAgent.js
│   │   ├── schedulingAgent.js
│   │   ├── hearingAgent.js
│   │   └── outcomeAgent.js
│   ├── controllers/
│   │   ├── caseController.js
│   │   ├── researchController.js
│   │   └── draftingController.js
│   ├── models/
│   │   ├── Case.js
│   │   └── User.js
│   ├── routes/
│   │   ├── caseRoutes.js
│   │   ├── researchRoutes.js
│   │   └── draftingRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## 📡 API Endpoints

### Cases
- `POST /api/cases` - Create a new case
- `GET /api/cases` - Get all cases
- `GET /api/cases/:id` - Get case details with AI insights
- `PUT /api/cases/:id` - Update a case
- `POST /api/cases/:id/deadlines` - Add deadline
- `POST /api/cases/:id/hearings` - Add hearing

### Research
- `POST /api/research` - Perform AI legal research

### Drafting
- `POST /api/drafting` - Generate legal document

---

## 💾 Database

The app uses **MongoDB**. If you don't have MongoDB running locally:

1. **Option 1: Use MongoDB Atlas (Cloud)**
   - Sign up at: https://www.mongodb.com/cloud/atlas
   - Create a cluster
   - Get your connection string
   - Update `server/.env`:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/advo-sahayak
     ```

2. **Option 2: Run MongoDB Locally**
   - Install MongoDB: https://www.mongodb.com/try/download/community
   - Start MongoDB service
   - Default connection: `mongodb://localhost:27017/advo-sahayak`

---

## 🎯 Test the System

### Create a Sample Case
1. Go to Dashboard
2. Click "New Case"
3. Fill in:
   - Title: "Smith v. Johnson - Contract Dispute"
   - Client: "Mr. Smith"
   - Description: "Breach of contract in commercial agreement"
4. Click "Create Case"

### Perform Legal Research
1. Go to Research page
2. Enter query: "contract dispute"
3. See AI-powered research results

### Generate a Document
1. Go to Drafting page
2. Select the case you created
3. Select template: "Legal Contract"
4. Click "Generate Document"
5. Download the generated document

### Add Deadline/Hearing
1. Go to case details
2. Click "Deadlines" or "Hearings" tab
3. Add a deadline or hearing
4. View AI-based case prediction

---

## 🐛 Troubleshooting

### Port 5000 Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Port 5173 Already in Use
Change in `client/vite.config.js`:
```javascript
server: {
  port: 3000  // or any available port
}
```

### MongoDB Connection Issues
- Check if MongoDB is running
- Update connection string in `server/.env`
- App will still work in demo mode without MongoDB

### Dependencies Not Installed
```bash
# Install all dependencies
npm run install-all

# Or individually
cd server && npm install
cd ../client && npm install
```

---

## 🚀 Production Deployment

### Build Frontend
```bash
cd client
npm run build
```

### Start Production Server
```bash
cd server
npm start
```

---

## 📚 Learn More

- **React Documentation**: https://react.dev
- **Express Documentation**: https://expressjs.com
- **MongoDB Documentation**: https://docs.mongodb.com
- **Vite Documentation**: https://vitejs.dev

---

## 🎓 Code Structure Explanation

### Frontend (React)
- **Components**: Reusable UI pieces (Sidebar, Cards)
- **Pages**: Full page components (Dashboard, Research, etc.)
- **Services**: API integration layer (api.js)
- **Styling**: Tailwind CSS for modern design

### Backend (Express)
- **Agents**: AI logic modules handling different tasks
- **Controllers**: Handle HTTP requests
- **Models**: MongoDB database schemas
- **Routes**: API endpoint definitions

---

## 💡 Next Steps

1. ✅ Run the application
2. ✅ Create sample cases
3. ✅ Test all features
4. ✅ Explore the code
5. 🔧 Customize and extend

---

**Happy coding! 🚀**

For questions or issues, refer to the main [README.md](README.md)
