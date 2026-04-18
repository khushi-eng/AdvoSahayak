const researchAgent = require('../agents/researchAgent');

class ResearchController {
  async performResearch(req, res) {
    try {
      const { query } = req.body;

      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }

      const result = await researchAgent.performResearch(query);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ResearchController();