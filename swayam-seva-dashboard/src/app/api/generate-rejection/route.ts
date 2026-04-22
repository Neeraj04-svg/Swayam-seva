import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: NextRequest) {
  try {
    const { reportDetails } = await request.json();

    if (!reportDetails) {
      return NextResponse.json(
        { error: 'reportDetails is required.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.log('[AI Rejection] No GEMINI_API_KEY found. Using mock response.');
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return NextResponse.json({
        rejection_message: "We appreciate you taking the time to report this issue. After review, we found that it does not fall under public civic infrastructure or requires a different channel for resolution. Please feel free to report any other public infrastructure issues."
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `You are an AI assistant for the Swayam Seva civic issue platform.
    An admin has chosen to reject the following report:
    Title: ${reportDetails.title}
    Description: ${reportDetails.description}

    Write a polite, professional, and empathetic 2-sentence rejection message to the citizen.
    Explain gently that this issue cannot be processed (e.g., because it is private property, a duplicate, or not a valid civic infrastructure issue).
    Do not use generic placeholders, but don't invent specific facts either. Keep it general but tailored to the report title.
    
    Return ONLY a JSON object:
    {
      "rejection_message": "your polite message here"
    }`;

    const result = await model.generateContent(prompt);
    const aiMessage = result.response.text();

    if (!aiMessage) {
      return NextResponse.json({ error: 'Empty response from AI service' }, { status: 502 });
    }

    let cleanedMessage = aiMessage.trim();
    if (cleanedMessage.startsWith('\`\`\`')) {
      cleanedMessage = cleanedMessage.replace(/\`\`\`json?\n?/g, '').replace(/\`\`\`$/g, '').trim();
    }

    const jsonResult = JSON.parse(cleanedMessage);
    return NextResponse.json(jsonResult);
  } catch (error) {
    console.error('[AI Rejection] Internal error:', error);
    return NextResponse.json(
      { error: 'Internal server error during rejection generation' },
      { status: 500 }
    );
  }
}
