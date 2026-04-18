const { GoogleGenerativeAI } = require('@google/generative-ai');

class HearingDocumentAgent {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    if (this.apiKey) {
      this.genAI = new GoogleGenerativeAI(this.apiKey);
      console.log('HearingDocumentAgent: Initialized with Gemini API');
    } else {
      console.log('HearingDocumentAgent: Warning - GEMINI_API_KEY not found. Running in mock mode.');
    }
  }

  async generateDocument(caseData) {
    try {
      console.log(`HearingDocumentAgent: Generating document for case: ${caseData.caseNo || 'Unknown'}`);

      if (!this.genAI) {
        // Mock Implementation Fallback
        return this.mockGenerate(caseData);
      }

      const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `
You are a highly skilled legal assistant. Your task is to rewrite the provided "Lawyer's Description of Proceedings" into a strict legal hearing document format.
Do not add any conversational text. Output ONLY the legal document using the EXACT format provided below. Use the mandatory fields provided to fill in the blanks.

MANDATORY INPUT DATA:
Case No: ${caseData.caseNo || ''}
Case Title: ${caseData.caseTitle || ''}
Date of Hearing: ${caseData.dateOfHearing || ''}
Court: ${caseData.court || ''}
Judge: ${caseData.judge || ''}
For Plaintiff: ${caseData.forPlaintiff || ''}
For Defendant: ${caseData.forDefendant || ''}
Next Hearing Date: ${caseData.nextHearingDate || ''}

LAWYER'S DESCRIPTION OF PROCEEDINGS:
${caseData.description || 'No description provided.'}

REQUIRED OUTPUT FORMAT (strict):

IN THE COURT OF [Court]

Case No: [Case No]
Case Title: [Case Title]

Date of Hearing: [Date of Hearing]
Court: [Court]
Judge: [Judge]

Present:
For Plaintiff: [For Plaintiff]
For Defendant: [For Defendant]

Proceedings:
[Rewrite the lawyer's description into professional, formal legal proceedings paragraphs]

Order / Outcome:
[Extract or infer the outcome or order from the description, keep it formal]

Next Hearing Date:
[Next Hearing Date]

Remarks / Notes:
[Any additional remarks extracted from the description, or "None"]
`;

      const result = await model.generateContent(prompt);
      const document = result.response.text();

      return {
        content: document,
        generatedAt: new Date()
      };
    } catch (error) {
      console.error('Error in HearingDocumentAgent:', error);
      // Fallback to mock on error
      return this.mockGenerate(caseData);
    }
  }

  mockGenerate(caseData) {
    const document = `IN THE COURT OF ${caseData.court || '___________'}

Case No: ${caseData.caseNo || '___________'}
Case Title: ${caseData.caseTitle || '___________ vs ___________'}

Date of Hearing: ${caseData.dateOfHearing || '___________'}
Court: ${caseData.court || '___________'}
Judge: ${caseData.judge || '___________'}

Present:
For Plaintiff: ${caseData.forPlaintiff || '___________'}
For Defendant: ${caseData.forDefendant || '___________'}

Proceedings:
${caseData.description ? caseData.description : '__________________________________________________\n__________________________________________________\n__________________________________________________'}

Order / Outcome:
Pending final formalized orders based on the proceedings.
__________________________________________________

Next Hearing Date:
${caseData.nextHearingDate || '____________________'}

Remarks / Notes:
Mock generated format due to absence of API key.
__________________________________________________`;

    return {
      content: document,
      generatedAt: new Date()
    };
  }
}

module.exports = new HearingDocumentAgent();
