import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const CaseDetails = () => {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchCaseDetails();
  }, [id]);

  const fetchCaseDetails = async () => {
    try {
      const data = await api.getCase(id);
      setCaseData(data);
    } catch (error) {
      console.error('Error fetching case details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDeadline = async (deadlineData) => {
    try {
      await api.addDeadline(id, deadlineData);
      fetchCaseDetails();
    } catch (error) {
      console.error('Error adding deadline:', error);
    }
  };

  const handleAddHearing = async (hearingData) => {
    try {
      await api.addHearing(id, hearingData);
      fetchCaseDetails();
    } catch (error) {
      console.error('Error adding hearing:', error);
    }
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!caseData) {
    return <div className="p-6">Case not found</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{caseData.title}</h1>
        <p className="text-gray-600">Client: {caseData.clientName}</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {['overview', 'documents', 'hearings', 'deadlines', 'prediction'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Case Description</h2>
            <p className="text-gray-700">{caseData.description}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Case Status</h2>
            <span className={`px-2 py-1 rounded-full text-sm font-medium ${
              caseData.status === 'active' ? 'bg-green-100 text-green-800' :
              caseData.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {caseData.status}
            </span>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Documents</h2>
          {caseData.documents && caseData.documents.length > 0 ? (
            <ul className="space-y-2">
              {caseData.documents.map((doc, index) => (
                <li key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span>{doc.name}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(doc.uploadedAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No documents uploaded yet.</p>
          )}
        </div>
      )}

      {activeTab === 'hearings' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Hearing History</h2>
            {caseData.hearingHistory && caseData.hearingHistory.length > 0 ? (
              <ul className="space-y-4">
                {caseData.hearingHistory.map((hearing, index) => (
                  <li key={index} className="border-l-4 border-blue-500 pl-4">
                    <p className="font-medium">{hearing.description}</p>
                    <p className="text-sm text-gray-600">
                      Date: {new Date(hearing.date).toLocaleDateString()}
                    </p>
                    {hearing.outcome && (
                      <p className="text-sm text-gray-600">Outcome: {hearing.outcome}</p>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No hearings recorded yet.</p>
            )}
          </div>

          <AddHearingForm onAdd={handleAddHearing} />
        </div>
      )}

      {activeTab === 'deadlines' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Upcoming Deadlines</h2>
            {caseData.upcomingDeadlines && caseData.upcomingDeadlines.length > 0 ? (
              <ul className="space-y-2">
                {caseData.upcomingDeadlines.map((deadline) => (
                  <li key={deadline.id} className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                    <span>{deadline.description}</span>
                    <span className="text-sm text-yellow-800">
                      {new Date(deadline.date).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No upcoming deadlines.</p>
            )}
          </div>

          <AddDeadlineForm onAdd={handleAddDeadline} />
        </div>
      )}

      {activeTab === 'prediction' && caseData.prediction && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Case Outcome Prediction</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {(caseData.prediction.probability * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">Success Probability</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${
                caseData.prediction.risk === 'low' ? 'text-green-600' :
                caseData.prediction.risk === 'high' ? 'text-red-600' : 'text-yellow-600'
              }`}>
                {caseData.prediction.risk}
              </div>
              <div className="text-sm text-gray-600">Risk Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {caseData.prediction.factors.length}
              </div>
              <div className="text-sm text-gray-600">Key Factors</div>
            </div>
          </div>
          <div className="mb-4">
            <h3 className="font-medium mb-2">AI Suggestion:</h3>
            <p className="text-gray-700">{caseData.prediction.suggestion}</p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Key Factors:</h3>
            <ul className="list-disc list-inside text-gray-700">
              {caseData.prediction.factors.map((factor, index) => (
                <li key={index}>{factor}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const AddDeadlineForm = ({ onAdd }) => {
  const [deadline, setDeadline] = useState({ date: '', description: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(deadline);
    setDeadline({ date: '', description: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Add New Deadline</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Description</label>
          <input
            type="text"
            value={deadline.description}
            onChange={(e) => setDeadline({ ...deadline, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Date</label>
          <input
            type="date"
            value={deadline.date}
            onChange={(e) => setDeadline({ ...deadline, date: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add Deadline
        </button>
      </form>
    </div>
  );
};

const AddHearingForm = ({ onAdd }) => {
  const [hearing, setHearing] = useState({ date: '', description: '', outcome: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(hearing);
    setHearing({ date: '', description: '', outcome: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Add New Hearing</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Description</label>
          <input
            type="text"
            value={hearing.description}
            onChange={(e) => setHearing({ ...hearing, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Date</label>
          <input
            type="date"
            value={hearing.date}
            onChange={(e) => setHearing({ ...hearing, date: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Outcome (optional)</label>
          <input
            type="text"
            value={hearing.outcome}
            onChange={(e) => setHearing({ ...hearing, outcome: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add Hearing
        </button>
      </form>
    </div>
  );
};

export default CaseDetails;