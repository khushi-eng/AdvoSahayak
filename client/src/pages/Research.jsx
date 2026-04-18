import { useState } from 'react';
import api from '../services/api';

const Research = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleResearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const researchResults = await api.performResearch(query);
      setResults(researchResults);
    } catch (error) {
      console.error('Error performing research:', error);
      setResults({ error: 'Failed to perform research. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">AI Legal Research</h1>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <form onSubmit={handleResearch}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 text-lg font-medium">
              Enter your legal research query
            </label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., contract dispute, property law, criminal defense..."
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="4"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Researching...' : 'Perform Research'}
          </button>
        </form>
      </div>

      {results && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Research Results</h2>

          {results.error ? (
            <div className="text-red-600">{results.error}</div>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Query:</h3>
                <p className="text-gray-700 bg-gray-50 p-3 rounded">{results.query}</p>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">AI Summary:</h3>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-gray-800">{results.summary}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Relevant Information:</h3>
                <div className="space-y-3">
                  {results.results.map((result, index) => (
                    <div key={index} className="border border-gray-200 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">{result.title}</h4>
                      <p className="text-gray-700">{result.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-sm text-gray-500">
                Research completed on {new Date(results.timestamp).toLocaleString()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Research;