// AiService.js

require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

/**
 * Summarize a meeting transcript using Gemini 2.5 Flash and return a plain text summary.
 * @param {string} transcript - The raw text of the meeting transcript.
 * @returns {Promise<string>} The AI-generated summary and action items as a single string.
 */
async function summarizeAndExtract(transcript) {
  if (
    !transcript ||
    typeof transcript !== "string" ||
    transcript.trim().length < 10
  ) {
    console.error(
      " ERROR: Input transcript is missing or too short. Check your Express route handler."
    );
    return "Error: Transcript text was not provided or was invalid.";
  }

  try {
    const prompt = `
You are a meeting assistant. Summarize the following meeting transcript in 2–3 sentences. 
Then, create a section titled 'Action Items:' and list 3–5 clear action items as bullet points under it.

Transcript:
${transcript}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.text;

    if (!responseText || responseText.trim().length === 0) {
      throw new Error("API returned an empty text response.");
    }

    return responseText;
  } catch (err) {
    console.error("Gemini processing error:", err.message);

    return "Summary unavailable due to an API error. Manual review required.";
  }
}

module.exports = { summarizeAndExtract };
