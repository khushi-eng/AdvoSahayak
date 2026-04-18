import React, { useState } from 'react';
import { FileText, Loader, CheckCircle } from 'lucide-react';

const HearingDocument = () => {
  const [formData, setFormData] = useState({
    caseNo: '',
    caseTitle: '',
    court: '',
    judge: '',
    dateOfHearing: new Date().toISOString().split('T')[0],
    forPlaintiff: '',
    forDefendant: '',
    nextHearingDate: '',
    description: ''
  });

  const [loading, setLoading] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateDocument = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGeneratedDoc(null);
    setCopied(false);

    try {
      const response = await fetch('http://localhost:5000/api/hearing-document/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (data.success) {
        setGeneratedDoc(data.data.content);
      } else {
        throw new Error(data.message || 'Failed to generate document');
      }
    } catch (err) {
      setError(err.message || 'Error communicating with server');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (generatedDoc) {
      navigator.clipboard.writeText(generatedDoc);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Hearing Document Generator</h1>
        <p className="text-gray-600 mt-2">Convert your raw proceeding notes into a formalized court document using AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Case Details</h2>
          <form onSubmit={generateDocument} className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Case No</label>
                <input required type="text" name="caseNo" value={formData.caseNo} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="e.g. CS(OS) 123/2023"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Case Title</label>
                <input required type="text" name="caseTitle" value={formData.caseTitle} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="e.g. John Doe vs Jane Smith"/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Court</label>
                <input required type="text" name="court" value={formData.court} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="e.g. High Court of Delhi"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Judge</label>
                <input required type="text" name="judge" value={formData.judge} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="e.g. Hon'ble Mr. Justice A.B."/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">For Plaintiff</label>
                <input required type="text" name="forPlaintiff" value={formData.forPlaintiff} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="Advocate Name"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">For Defendant</label>
                <input required type="text" name="forDefendant" value={formData.forDefendant} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="Advocate Name"/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Date of Hearing</label>
                <input required type="date" name="dateOfHearing" value={formData.dateOfHearing} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Next Hearing Date</label>
                <input required type="date" name="nextHearingDate" value={formData.nextHearingDate} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"/>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Proceedings Description (Raw Notes)</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} rows={5} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2" placeholder="Type your rough notes about what happened during the hearing here..."></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <>
                  <Loader className="animate-spin -ml-1 mr-2 h-5 w-5" />
                  Generating Document...
                </>
              ) : (
                'Generate Document Format'
              )}
            </button>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </form>
        </div>

        {/* Output Document Section */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h2 className="text-xl font-semibold flex items-center">
              <FileText className="mr-2 h-5 w-5 text-indigo-600" />
              Generated Document
            </h2>
            {generatedDoc && (
              <button 
                onClick={copyToClipboard}
                className="text-sm flex items-center text-indigo-600 hover:text-indigo-800"
              >
                {copied ? <><CheckCircle className="h-4 w-4 mr-1"/>Copied</> : 'Copy to Clipboard'}
              </button>
            )}
          </div>
          
          <div className="flex-1 bg-gray-50 rounded-md p-4 overflow-y-auto whitespace-pre-wrap font-mono text-sm min-h-[400px]">
            {generatedDoc ? (
              generatedDoc
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400 italic text-center">
                Fill the details and click generate to see the formatted legal document here.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HearingDocument;
