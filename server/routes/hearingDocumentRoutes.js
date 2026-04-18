const express = require('express');
const router = express.Router();
const hearingDocumentController = require('../controllers/hearingDocumentController');

// POST /api/hearing-document/generate
router.post('/generate', hearingDocumentController.generateHearingDocument);

module.exports = router;
