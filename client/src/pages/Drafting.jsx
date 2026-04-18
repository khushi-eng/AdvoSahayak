import { useState, useEffect } from 'react';
import api from '../services/api';

const Drafting = () => {
  const [cases, setCases] = useState([]);
  const [selectedCase, setSelectedCase] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [generatedDocument, setGeneratedDocument] = useState(null);
  const [loading, setLoading] = useState(false);

  const templates = [
    { id: 'contract', name: 'Legal Contract', description: 'Generate a basic legal contract template' },
    { id: 'complaint', name: 'Legal Complaint', description: 'Generate a complaint filing template' },
    { id: 'settlement', name: 'Settlement Agreement', description: 'Generate a settlement agreement template' },
  ];

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      const casesData = await api.getAllCases();
      setCases(casesData);
    } catch (error) {
      console.error('Error fetching cases:', error);
    }
  };

  const handleGenerate = async () => {
    if (!selectedCase || !selectedTemplate) return;

    setLoading(true);
    try {
      const document = await api.generateDocument(selectedCase, selectedTemplate);
      setGeneratedDocument(document);
    } catch (error) {
      console.error('Error generating document:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadDocument = () => {
    if (!generatedDocument) return;

    const blob = new Blob([generatedDocument.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedDocument.templateType}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">AI Document Drafting</h1>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Generate Legal Document</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Select Case</label>
            <select
              value={selectedCase}
              onChange={(e) => setSelectedCase(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a case...</option>
              {cases.map((caseItem) => (
                <option key={caseItem._id} value={caseItem._id}>
                  {caseItem.title} - {caseItem.clientName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Select Template</label>
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Choose a template...</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedTemplate && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium mb-2">Template Description:</h3>
            <p className="text-gray-700">
              {templates.find(t => t.id === selectedTemplate)?.description}
            </p>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={!selectedCase || !selectedTemplate || loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : 'Generate Document'}
        </button>
      </div>

      {generatedDocument && (
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Generated Document</h2>
            <button
              onClick={downloadDocument}
              className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              Download
            </button>
          </div>

          <div className="mb-4 text-sm text-gray-600">
            <span className="font-medium">Template:</span> {generatedDocument.templateType} |
            <span className="font-medium ml-4">Generated:</span> {new Date(generatedDocument.generatedAt).toLocaleString()}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border">
            <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800">
              {generatedDocument.content}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default Drafting;