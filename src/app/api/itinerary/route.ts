import { NextResponse } from 'next/server';
import { z } from 'zod';

const itinerarySchema = z.object({
  itinerary: z.array(
    z.object({
      day: z.number(),
      theme: z.string(),
      activities: z.array(
        z.object({
          time: z.string(),
          location: z.string(),
          description: z.string(),
          costEstimate: z.string(),
          placeId: z.string(),
        })
      ),
    })
  ),
});

const generatePrompt = (destination: string, duration: number) => {
  return `You are a world-class travel planner. Create an incredibly detailed, ${duration}-day travel itinerary for ${destination}.

The itinerary must be varied, considering typical tourist attractions as well as hidden gems. For each day, provide a 'theme' for that day.
For each activity, provide:
- Time of the activity (e.g., '09:00 AM' or 'Afternoon')
- The exact name of the location
- A very detailed 2-3 sentence description of what the user will do there and why it's special.
- A cost estimate in local currency (or USD if easier). E.g. '$20' or 'Free'.
- The EXACT, official Google Maps \`placeId\` for the location. This is absolutely critical for routing.

Return the data EXCLUSIVELY as a JSON object that matches the following schema strictly. Do not use markdown blocks like \`\`\`json. Just the raw JSON.
{
  "itinerary": [
    {
      "day": 1,
      "theme": "string",
      "activities": [
        {
          "time": "string",
          "location": "string",
          "description": "string",
          "costEstimate": "string",
          "placeId": "string"
        }
      ]
    }
  ]
}`;
};

async function fetchFromGemini(destination: string, duration: number) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set');
  }

  const prompt = generatePrompt(destination, duration);

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 8192,
            responseMimeType: "application/json"
        }
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Gemini API Error:', errorText);
    throw new Error(`Gemini API responded with status ${response.status}`);
  }

  const data = await response.json();
  const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!textContent) {
    throw new Error('No text content returned from Gemini');
  }

  try {
    const jsonStr = textContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse JSON", textContent);
    throw new Error('Malformed JSON response');
  }
}

export async function POST(req: Request) {
  try {
    const { destination, duration } = await req.json();

    if (!destination || typeof duration !== 'number') {
      return NextResponse.json({ error: 'Invalid parameters' }, { status: 400 });
    }

    let parsedItinerary;

    try {
      // First attempt
      const rawData = await fetchFromGemini(destination, duration);
      parsedItinerary = itinerarySchema.parse(rawData);
    } catch (e: any) {
      console.warn("First attempt failed, retrying once...", e.message);
      // Automatic retry on schema validation failure or JSON parse failure
      try {
        const rawDataRetry = await fetchFromGemini(destination, duration);
        parsedItinerary = itinerarySchema.parse(rawDataRetry);
      } catch (retryError: any) {
        console.error("Retry failed too:", retryError);
        return NextResponse.json(
          { error: 'Failed to generate a valid itinerary from AI' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(parsedItinerary);

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
