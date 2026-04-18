const caseAgent = require('../agents/caseAgent');
const schedulingAgent = require('../agents/schedulingAgent');
const hearingAgent = require('../agents/hearingAgent');
const outcomeAgent = require('../agents/outcomeAgent');

class CaseController {
  async createCase(req, res) {
    try {
      const caseData = req.body;
      const newCase = await caseAgent.createCase(caseData);
      res.status(201).json(newCase);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAllCases(req, res) {
    try {
      const cases = await caseAgent.getAllCases();
      res.json(cases);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getCase(req, res) {
    try {
      const caseId = req.params.id;
      const caseData = await caseAgent.getCase(caseId);

      if (!caseData) {
        return res.status(404).json({ error: 'Case not found' });
      }

      // Get additional data from other agents
      const upcomingDeadlines = await schedulingAgent.getUpcomingDeadlines();
      const hearingHistory = await hearingAgent.getHearingHistory(caseId);
      const prediction = await outcomeAgent.predictOutcome(caseData);

      res.json({
        ...caseData.toObject(),
        upcomingDeadlines: upcomingDeadlines.filter(d => d.caseId === caseId),
        hearingHistory,
        prediction,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateCase(req, res) {
    try {
      const caseId = req.params.id;
      const updateData = req.body;
      const updatedCase = await caseAgent.updateCase(caseId, updateData);
      res.json(updatedCase);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async addDeadline(req, res) {
    try {
      const caseId = req.params.id;
      const deadlineData = req.body;
      const deadline = await schedulingAgent.addDeadline(caseId, deadlineData);
      res.status(201).json(deadline);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async addHearing(req, res) {
    try {
      const caseId = req.params.id;
      const hearingData = req.body;
      const result = await hearingAgent.addHearing(caseId, hearingData);
      res.status(201).json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new CaseController();