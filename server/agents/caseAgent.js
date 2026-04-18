// Case Structuring Agent
// Converts raw input into structured case data and stores in database

const Case = require('../models/Case');

class CaseAgent {
  async createCase(caseData) {
    try {
      // Structure the input data
      const structuredData = {
        title: caseData.title,
        clientName: caseData.clientName,
        description: caseData.description,
        status: caseData.status || 'active',
        documents: caseData.documents || [],
        notes: caseData.notes || [],
        hearings: caseData.hearings || [],
        deadlines: caseData.deadlines || [],
      };

      // Create and save the case
      const newCase = new Case(structuredData);
      await newCase.save();

      console.log('Case created successfully by Case Agent');
      return newCase;
    } catch (error) {
      console.error('Error in Case Agent:', error);
      throw error;
    }
  }

  async updateCase(caseId, updateData) {
    try {
      const updatedCase = await Case.findByIdAndUpdate(
        caseId,
        { ...updateData, updatedAt: new Date() },
        { new: true }
      );
      console.log('Case updated successfully by Case Agent');
      return updatedCase;
    } catch (error) {
      console.error('Error updating case:', error);
      throw error;
    }
  }

  async getCase(caseId) {
    try {
      return await Case.findById(caseId);
    } catch (error) {
      console.error('Error fetching case:', error);
      throw error;
    }
  }

  async getAllCases() {
    try {
      return await Case.find().sort({ createdAt: -1 });
    } catch (error) {
      console.error('Error fetching cases:', error);
      throw error;
    }
  }
}

module.exports = new CaseAgent();