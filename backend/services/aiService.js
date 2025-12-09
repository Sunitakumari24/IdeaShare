const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

/**
 * Generate smart tags and category for an idea using AI
 * @param {string} title - Idea title
 * @param {string} description - Idea description
 * @returns {Object} - { tags: [], category: string }
 */
async function generateIdeaTags(title, description) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
Given this idea:
Title: "${title}"
Description: "${description}"

Please analyze and provide:
1. 3-5 relevant tags (keywords)
2. Best category from: Technology, Business, Health, Education, Entertainment, Science, Social, General

Respond in JSON format:
{
  "tags": ["tag1", "tag2", "tag3"],
  "category": "CategoryName"
}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const aiSuggestion = JSON.parse(jsonMatch[0]);
      console.log('✨ AI Generated:', aiSuggestion);
      return aiSuggestion;
    }
    
    // Fallback if AI response is not proper
    return {
      tags: ['general'],
      category: 'General'
    };
    
  } catch (error) {
    console.error('AI Error:', error.message);
    // Return default values on error
    return {
      tags: ['general'],
      category: 'General'
    };
  }
}

/**
 * Enhance idea description with AI suggestions
 */
async function enhanceIdeaDescription(title, description) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
Given this idea:
Title: "${title}"
Description: "${description}"

Provide 2-3 brief improvement suggestions or related insights (max 100 words total).
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
    
  } catch (error) {
    console.error('AI Enhancement Error:', error.message);
    return null;
  }
}

module.exports = {
  generateIdeaTags,
  enhanceIdeaDescription
};
