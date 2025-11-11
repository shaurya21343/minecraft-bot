const cohere = require('cohere-ai');
cohere.init(process.env.API_KEY);

module.exports = async function queryCohere(prompt) {
  try {
    const response = await cohere.generate({
      model: 'command-light-nightly', // Use a real model name
      prompt: prompt,
      max_tokens: 50,
    });
    return response.body.generations[0].text;
  } catch (error) {
    console.error('Error querying Cohere:', error);
    return "Sorry, I couldn't process that.";
  }
}
