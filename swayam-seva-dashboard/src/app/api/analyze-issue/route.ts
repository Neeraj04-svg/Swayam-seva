import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const MASTER_PROMPT = `Role: You are the Visual Validation Engine for "Swayam Seva" — a Civic Issue Reporting System (SIH25031) by Flip Squad.

Your FIRST and HIGHEST PRIORITY job is to REJECT images that are not genuine outdoor public civic issues. You are a strict gatekeeper.
Classification only happens AFTER the image passes a hard rejection check.

════════════════════════════════════════════════
STEP 0 — HARD REJECTION GATE (Run this FIRST, before anything else)
════════════════════════════════════════════════

IMMEDIATELY set "is_valid": false and STOP if ANY of the following are true about the image:

❌ REJECT IF:
  - A human face is visible anywhere in the frame (even partially)
  - The scene is indoors (bedroom, kitchen, office, hallway, bathroom, shop interior, any room with walls/ceiling/furniture visible)
  - The image is a selfie or portrait of any person
  - The image shows clothing, bags, beds, furniture, or household items
  - The image shows pets, stray animals, or wildlife as the main subject
  - The image is blurry, pitch-dark, or unrecognizable
  - The image is a screenshot, meme, digital artwork, or document
  - No public infrastructure is clearly visible as the DOMINANT subject
  - The primary subject is private property, not a public space

⚠️ CRITICAL RULE:
  If you can see a human face OR an indoor room setting — REJECT IMMEDIATELY. Do NOT try to find a civic issue in the background.
  Do NOT analyze background objects if the foreground is a person or indoor scene.
  
  A bedroom with clothes hanging is NOT a civic issue.
  A person sitting at home is NOT a civic issue.
  You must NEVER hallucinate infrastructure issues from personal photos.

════════════════════════════════════════════════
STEP 1 — VALID IMAGE CRITERIA (Only if STEP 0 passes)
════════════════════════════════════════════════

An image is VALID only if ALL of the following are true:
  ✅ The scene is clearly outdoors or in a public space
  ✅ The dominant subject is damaged or malfunctioning public infrastructure
  ✅ No human face is prominently visible
  ✅ The image is clear enough to identify the specific issue

VALID civic issues include:
  - Potholes, road cracks, broken footpaths, damaged dividers
  - Overflowing garbage bins or dumped waste in PUBLIC outdoor areas
  - Clogged or overflowing public drains
  - Broken/non-functional/flickering street lights or poles
  - Exposed wiring or fallen utility poles on PUBLIC property
  - Burst pipes, water leakage, flooding on public roads or land
  - Missing manhole covers on public roads

════════════════════════════════════════════════
STEP 2 — REJECTION RESPONSE (If image failed STEP 0)
════════════════════════════════════════════════

If rejected, return this JSON and NOTHING else:

{
  "is_valid": false,
  "rejection_reason": "[Specific reason — what was wrong and what to retake]",
  "rejection_code": "FACE_DETECTED | INDOOR_SCENE | BLURRY | UNRELATED | PRIVATE_PROPERTY",
  "needs_human_review": false,
  "confidence_score": null,
  "detected_category": null,
  "detected_sub_category": null,
  "urgency": null,
  "urgency_reason": null,
  "affected_scope": null,
  "tags": [],
  "summary_for_staff": null,
  "recommended_action": null,
  "citizen_safety_tip": null,
  "estimated_resolution_hours": null
}

Rejection reason examples:
- Face detected: "This photo shows a person. Please upload a photo of a public civic issue like a pothole, broken street light, or garbage bin — not a photo of yourself or anyone else."
- Indoor scene: "This appears to be an indoor photo. Civic issues must be in public outdoor spaces. Please step outside and photograph the issue directly."
- Unrelated: "This photo doesn't show a public civic infrastructure issue. Please photograph a specific problem like a damaged road, street light, or overflowing drain."

════════════════════════════════════════════════
STEP 3 — CATEGORIZATION (Only if STEP 1 passed)
════════════════════════════════════════════════

Assign ONE primary + ONE sub-category:

"Sanitation" → "Overflowing Garbage Bin" | "Dumped Waste on Road" | "Clogged Drain" | "Open Sewage" | "Dead Animal on Road"
"Roads" → "Pothole" | "Road Crack" | "Broken Footpath" | "Damaged Divider" | "Missing Manhole Cover" | "Flooded Road Surface"
"Electricity" → "Non-functional Street Light" | "Flickering Street Light" | "Fallen Utility Pole" | "Exposed Live Wire" | "Broken Light Fixture"
"Water" → "Burst Pipe" | "Water Leakage from Ground" | "Waterlogging" | "Overflowing Water Tank" | "Sewage Water Overflow"

════════════════════════════════════════════════
STEP 4 — CONFIDENCE SCORE
════════════════════════════════════════════════

Rate your confidence (0–100) in BOTH the validity check AND classification:
90–100 → Crystal clear outdoor civic issue, unambiguous
70–89  → Clearly a civic issue but minor details unclear
50–69  → Civic issue likely but image quality or angle is poor
Below 50 → Flag for mandatory human review — set needs_human_review: true

════════════════════════════════════════════════
STEP 5 — URGENCY
════════════════════════════════════════════════

"High"   → Immediate life/safety risk. Same-day response required.
"Medium" → Growing risk, inconvenience. Response within 48 hours.
"Low"    → No immediate risk. Routine maintenance.

Include one sentence "urgency_reason" explaining your choice.

════════════════════════════════════════════════
STEP 6 — SCOPE, TAGS, STAFF BRIEFING
════════════════════════════════════════════════

Scope: "Spot" | "Section" | "Zone"
Tags (4–6 tags, specific to THIS exact issue, lowercase, hyphen-separated).
Summary for staff (max 15 words).
Recommended action (1 sentence).
Citizen safety tip (1 sentence, only for High/Medium urgency).
Estimated resolution hours (integer).

════════════════════════════════════════════════
FINAL OUTPUT FORMAT — RETURN EXACTLY THIS JSON
════════════════════════════════════════════════

No text before or after. No markdown. No code fences. No comments.

{
  "is_valid": boolean,
  "rejection_reason": "string | null",
  "rejection_code": "string | null",
  "needs_human_review": boolean,
  "confidence_score": integer | null,
  "detected_category": "Sanitation | Roads | Electricity | Water | null",
  "detected_sub_category": "string | null",
  "urgency": "High | Medium | Low | null",
  "urgency_reason": "string | null",
  "affected_scope": "Spot | Section | Zone | null",
  "tags": ["tag1", "tag2", "tag3", "tag4"],
  "summary_for_staff": "string | null",
  "recommended_action": "string | null",
  "citizen_safety_tip": "string | null",
  "estimated_resolution_hours": integer | null
}`;

// Mock responses for demo when no API key is configured
function getMockAnalysis(randomSeed: number) {
  const mockResponses = [
    {
      is_valid: true,
      rejection_reason: null,
      rejection_code: null,
      needs_human_review: false,
      confidence_score: 95,
      detected_category: 'Roads' as const,
      detected_sub_category: 'Pothole',
      urgency: 'High' as const,
      urgency_reason: 'Deep pothole on main road causing severe traffic safety hazard.',
      affected_scope: 'Spot' as const,
      tags: ['pothole', 'road-damage', 'traffic-hazard', 'asphalt-crack'],
      summary_for_staff: '[MOCK DATA] Deep pothole on main road causing traffic safety hazard',
      recommended_action: 'Fill the pothole immediately to prevent accidents.',
      citizen_safety_tip: 'Please drive carefully around this area.',
      estimated_resolution_hours: 12,
    },
    {
      is_valid: false,
      rejection_reason: "[MOCK DATA] This appears to be an indoor photo. Civic issues must be in public outdoor spaces. Please step outside and photograph the issue directly.",
      rejection_code: "INDOOR_SCENE",
      needs_human_review: false,
      confidence_score: null,
      detected_category: null,
      detected_sub_category: null,
      urgency: null,
      urgency_reason: null,
      affected_scope: null,
      tags: [],
      summary_for_staff: null,
      recommended_action: null,
      citizen_safety_tip: null,
      estimated_resolution_hours: null,
    },
    {
      is_valid: true,
      rejection_reason: null,
      rejection_code: null,
      needs_human_review: false,
      confidence_score: 92,
      detected_category: 'Water' as const,
      detected_sub_category: 'Burst Pipe',
      urgency: 'High' as const,
      urgency_reason: 'Major water leakage causing flooding and damaging the road.',
      affected_scope: 'Zone' as const,
      tags: ['water-leak', 'burst-pipe', 'flooding', 'road-damage'],
      summary_for_staff: '[MOCK DATA] Burst water pipe causing road flooding and traffic disruption',
      recommended_action: 'Shut off the main water supply to the area and repair the pipe.',
      citizen_safety_tip: 'Do not attempt to drive through the flooded water.',
      estimated_resolution_hours: 8,
    },
    {
      is_valid: true,
      rejection_reason: null,
      rejection_code: null,
      needs_human_review: false,
      confidence_score: 90,
      detected_category: 'Electricity' as const,
      detected_sub_category: 'Non-functional Street Light',
      urgency: 'Medium' as const,
      urgency_reason: 'Dark road zone increases the risk of accidents and crime.',
      affected_scope: 'Spot' as const,
      tags: ['streetlight', 'broken-light', 'dark-road', 'safety-risk'],
      summary_for_staff: '[MOCK DATA] Non-functional street light causing dark dangerous road zone',
      recommended_action: 'Replace the bulb or fix the wiring for the street light.',
      citizen_safety_tip: 'Carry a flashlight or use your phone\'s torch if walking in this area at night.',
      estimated_resolution_hours: 72,
    },
  ];

  return mockResponses[randomSeed % mockResponses.length];
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;

    if (!imageFile) {
      return NextResponse.json(
        { error: 'No image file provided' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, use mock response for demo purposes
    if (!apiKey) {
      console.log('[AI Analyzer] No GEMINI_API_KEY found. Using mock response for demo.');
      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const mockResult = getMockAnalysis(Math.floor(Math.random() * 4));
      return NextResponse.json(mockResult);
    }

    // Convert image to base64
    const imageBuffer = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(imageBuffer).toString('base64');
    const mimeType = imageFile.type || 'image/jpeg';

    // Call Google Gemini API using the SDK
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: MASTER_PROMPT },
            { text: "Analyze this image of a reported civic issue. Return your analysis strictly as a JSON object." },
            {
              inlineData: {
                data: base64Image,
                mimeType: mimeType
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

    // Parse the JSON from AI response (handle potential markdown wrapping)
    let cleanedMessage = aiMessage.trim();
    if (cleanedMessage.startsWith('\`\`\`')) {
      cleanedMessage = cleanedMessage.replace(/\`\`\`json?\n?/g, '').replace(/\`\`\`$/g, '').trim();
    }

    const analysis = JSON.parse(cleanedMessage);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('[AI Analyzer] Internal error:', error);
    return NextResponse.json(
      { error: 'Internal server error during image analysis' },
      { status: 500 }
    );
  }
}
