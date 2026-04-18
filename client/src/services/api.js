import axios from 'axios';

const API_BASE_URL = '/api';

class ApiService {
  async getAllCases() {
    const response = await axios.get(`${API_BASE_URL}/cases`);
    return response.data;
  }

  async getCase(caseId) {
    const response = await axios.get(`${API_BASE_URL}/cases/${caseId}`);
    return response.data;
  }

  async createCase(caseData) {
    const response = await axios.post(`${API_BASE_URL}/cases`, caseData);
    return response.data;
  }

  async performResearch(query) {
    const response = await axios.post(`${API_BASE_URL}/research`, { query });
    return response.data;
  }

  async generateDocument(caseId, templateType) {
    const response = await axios.post(`${API_BASE_URL}/drafting`, { caseId, templateType });
    return response.data;
  }

  async addDeadline(caseId, deadlineData) {
    const response = await axios.post(`${API_BASE_URL}/cases/${caseId}/deadlines`, deadlineData);
    return response.data;
  }

  async addHearing(caseId, hearingData) {
    const response = await axios.post(`${API_BASE_URL}/cases/${caseId}/hearings`, hearingData);
    return response.data;
  }
}

export default new ApiService();