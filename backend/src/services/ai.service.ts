import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock_key',
});

// Mock function in case of invalid API key to prevent build failure
export const getEmbedding = async (text: string): Promise<number[]> => {
  if (process.env.OPENAI_API_KEY === 'mock_key' || !process.env.OPENAI_API_KEY) {
    return Array.from({ length: 1536 }, () => Math.random());
  }

  const response = await openai.embeddings.create({
    model: 'text-embedding-ada-002',
    input: text,
  });

  return response.data[0].embedding;
};

export const cosineSimilarity = (vecA: number[], vecB: number[]) => {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

export const analyzeSkillGap = async (studentSkills: string[], requiredSkills: string[]) => {
  if (process.env.OPENAI_API_KEY === 'mock_key' || !process.env.OPENAI_API_KEY) {
    return {
      gaps: requiredSkills.filter(req => !studentSkills.includes(req)),
      resources: [{ title: 'Learn Mock Skill', url: 'https://coursera.org' }]
    };
  }

  const prompt = `A student has these skills: ${studentSkills.join(', ')}. A project requires: ${requiredSkills.join(', ')}. Identify the gaps and suggest learning resources.`;
  
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }]
  });

  return { result: completion.choices[0].message.content };
};
