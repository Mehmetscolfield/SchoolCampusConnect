// OpenAI moderation integration
export async function moderateContent(content: string): Promise<{
  flagged: boolean;
  categories: string[];
  message: string;
}> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    console.warn('⚠️  OpenAI API key not found - moderation is in MOCK MODE');
    // Mock moderation for development
    const hasBadWords = /badword|spam|inappropriate/i.test(content);
    return {
      flagged: hasBadWords,
      categories: hasBadWords ? ['mock-violation'] : [],
      message: hasBadWords ? 'Mock moderation flagged this content' : 'Mock moderation passed'
    };
  }

  try {
    const response = await fetch('https://api.openai.com/v1/moderations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({ input: content })
    });

    const data = await response.json();
    const result = data.results[0];
    
    const flaggedCategories = Object.entries(result.categories)
      .filter(([_, flagged]) => flagged)
      .map(([category]) => category);

    return {
      flagged: result.flagged,
      categories: flaggedCategories,
      message: result.flagged 
        ? `Content flagged for: ${flaggedCategories.join(', ')}` 
        : 'Content passed moderation'
    };
  } catch (error) {
    console.error('Moderation API error:', error);
    // Fail safe - don't flag if moderation fails
    return {
      flagged: false,
      categories: [],
      message: 'Moderation service unavailable'
    };
  }
}
