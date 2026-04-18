// Hearing Intelligence Agent
// Stores hearing updates and summarizes outcomes

const Case = require('../models/Case');

class HearingAgent {
  async addHearing(caseId, hearingData) {
    try {
      console.log(`Hearing Agent: Adding hearing for case ${caseId}`);

      const caseDoc = await Case.findById(caseId);
      if (!caseDoc) {
        throw new Error('Case not found');
      }

      caseDoc.hearings.push({
        ...hearingData,
        createdAt: new Date(),
      });

      await caseDoc.save();

      // Generate summary
      const summary = await this.summarizeHearing(hearingData);

      return {
        hearing: caseDoc.hearings[caseDoc.hearings.length - 1],
        summary,
      };
    } catch (error) {
      console.error('Error in Hearing Agent:', error);
      throw error;
    }
  }

  async updateHearing(caseId, hearingId, updateData) {
    try {
      const caseDoc = await Case.findById(caseId);
      if (!caseDoc) {
        throw new Error('Case not found');
      }

      const hearing = caseDoc.hearings.id(hearingId);
      if (!hearing) {
        throw new Error('Hearing not found');
      }

      Object.assign(hearing, updateData);
      await caseDoc.save();

      const summary = await this.summarizeHearing(hearing);

      return {
        hearing,
        summary,
      };
    } catch (error) {
      console.error('Error updating hearing:', error);
      throw error;
    }
  }

  async summarizeHearing(hearingData) {
    // Mock AI summarization
    const summary = `Hearing Summary: ${hearingData.description}. Outcome: ${hearingData.outcome || 'Pending'}. Date: ${new Date(hearingData.date).toLocaleDateString()}. Key points: This hearing represents a significant milestone in the case proceedings.`;

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 300));

    return summary;
  }

  async getHearingHistory(caseId) {
    try {
      const caseDoc = await Case.findById(caseId);
      return caseDoc ? caseDoc.hearings : [];
    } catch (error) {
      console.error('Error fetching hearing history:', error);
      throw error;
    }
  }
}

module.exports = new HearingAgent();