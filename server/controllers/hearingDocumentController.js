const hearingDocumentAgent = require('../agents/hearingDocumentAgent');

exports.generateHearingDocument = async (req, res) => {
  try {
    const caseData = req.body;

    if (!caseData || Object.keys(caseData).length === 0) {
      return res.status(400).json({ success: false, message: 'Case data is required' });
    }

    const document = await hearingDocumentAgent.generateDocument(caseData);

    res.status(200).json({
      success: true,
      data: document
    });
  } catch (error) {
    console.error('Error in generateHearingDocument controller:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate hearing document',
      error: error.message
    });
  }
};
