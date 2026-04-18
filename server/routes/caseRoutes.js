const express = require('express');
const router = express.Router();
const caseController = require('../controllers/caseController');

// Routes for cases
router.post('/', caseController.createCase);
router.get('/', caseController.getAllCases);
router.get('/:id', caseController.getCase);
router.put('/:id', caseController.updateCase);

// Additional routes for deadlines and hearings
router.post('/:id/deadlines', caseController.addDeadline);
router.post('/:id/hearings', caseController.addHearing);

module.exports = router;