const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/advo-sahayak', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => {
  console.log('MongoDB connection failed, running in demo mode:', err.message);
  console.log('Some features may not work without MongoDB');
});

// Routes
const caseRoutes = require('./routes/caseRoutes');
const researchRoutes = require('./routes/researchRoutes');
const draftingRoutes = require('./routes/draftingRoutes');
const hearingDocumentRoutes = require('./routes/hearingDocumentRoutes');

app.use('/api/cases', caseRoutes);
app.use('/api/research', researchRoutes);
app.use('/api/drafting', draftingRoutes);
app.use('/api/hearing-document', hearingDocumentRoutes);

// Basic route
app.get('/', (req, res) => {
  res.send('AdvoSahayak Server is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});