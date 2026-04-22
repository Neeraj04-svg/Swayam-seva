import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: NextRequest) {
  try {
    const { beforeImageB64, afterImageB64 } = await request.json();

    if (!beforeImageB64 || !afterImageB64) {
      return NextResponse.json(
        { error: 'Both beforeImageB64 and afterImageB64 are required.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, use mock response for demo purposes
    if (!apiKey) {
      console.log('[AI Verify Fix] No GEMINI_API_KEY found. Using mock response for demo.');
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return NextResponse.json({
        is_fixed: true,
        confidence: 95,
        verification_note: "The pothole shown in the before photo has been completely filled and the road surface is leveled."
      });
    }

    // Call Google Gemini API using the SDK
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Strip data URL prefixes if they exist (e.g. data:image/jpeg;base64,)
    const cleanBeforeImage = beforeImageB64.replace(/^data:image\/\w+;base64,/, "");
    const cleanAfterImage = afterImageB64.replace(/^data:image\/\w+;base64,/, "");

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: `You are verifying if a civic issue has been fixed.
      The first image is the BEFORE photo (the reported problem).
      The second image is the AFTER photo (submitted by the field worker).
      Return ONLY this JSON:
      {
        "is_fixed": boolean,
        "confidence": number (0-100),
        "verification_note": "one sentence for admin record"
      }` },
            {
              inlineData: {
                data: cleanBeforeImage,
                mimeType: "image/jpeg"
              }
            },
            {
              inlineData: {
                data: cleanAfterImage,
                mimeType: "image/jpeg"
              }
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: "application/json"
      }
    });

    const aiMessage = result.response.text();

    if (!aiMessage) {
      return NextResponse.json(
        { error: 'Empty response from AI service' },
        { status: 502 }
      );
    }

    // Parse the JSON from AI response
    let cleanedMessage = aiMessage.trim();
    if (cleanedMessage.startsWith('\`\`\`')) {
      cleanedMessage = cleanedMessage.replace(/\`\`\`json?\n?/g, '').replace(/\`\`\`$/g, '').trim();
    }

    const verification = JSON.parse(cleanedMessage);

    return NextResponse.json(verification);
  } catch (error) {
    console.error('[AI Verify Fix] Internal error:', error);
    return NextResponse.json(
      { error: 'Internal server error during fix verification' },
      { status: 500 }
    );
  }
}
