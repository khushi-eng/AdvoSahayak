const draftingAgent = require('../agents/draftingAgent');
const caseAgent = require('../agents/caseAgent');

class DraftingController {
  async generateDocument(req, res) {
    try {
      const { caseId, templateType } = req.body;

      if (!caseId || !templateType) {
        return res.status(400).json({ error: 'Case ID and template type are required' });
      }

      const caseData = await caseAgent.getCase(caseId);
      if (!caseData) {
        return res.status(404).json({ error: 'Case not found' });
      }

      const document = await draftingAgent.generateDocument(templateType, caseData);
      res.json(document);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new DraftingController();