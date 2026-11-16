import type { AiCropDoctorReport, AiLanguage } from '../types/index.ts';
import { retrieveGroundedAgrovyaContext, type CatalogKnowledgeSource } from './aiKnowledge.ts';
import type { ValidatedChatTurn } from './aiRateLimiter.ts';
import { GEMINI_MODEL, getGeminiClient, Type } from './geminiClient.ts';

const LANGUAGE_INSTRUCTIONS: Record<AiLanguage, string> = {
  en: 'Respond in clear, practical English.',
  hi: 'Respond strictly in clear, natural Hindi (हिंदी / Devanagari script) suitable for Indian farmers and agriculture students. Keep scientific binomial names (e.g., Triticum aestivum) and NPK/unit notation accurate alongside Hindi explanations.',
  mr: 'Respond strictly in clear, natural Marathi (मराठी / Devanagari script) suitable for farmers and agriculture students in Maharashtra. Keep scientific binomial names (e.g., Glycine max) and NPK/unit notation accurate alongside Marathi explanations.'
};

const DEFAULT_UNCERTAINTY_DISCLAIMER: Record<AiLanguage, string> = {
  en: 'Important Disclaimer: Image-based screening is an early educational aid and is NOT 100% accurate. Overlapping foliar spots, nutrient deficiencies, and weather stress can look similar in photographs. Please confirm with a qualified agronomist, Krishi Vigyan Kendra (KVK), or plant pathology lab before applying targeted chemical pesticides.',
  hi: 'महत्वपूर्ण सूचना: फोटो के आधार पर किया गया AI विश्लेषण केवल प्रारंभिक मार्गदर्शन है और 100% सटीक निदान नहीं है। कई रोगों, कीटों और पोषक तत्वों की कमी के लक्षण फोटो में एक जैसे दिख सकते हैं। किसी भी रासायनिक दवा के छिड़काव से पहले नजदीकी कृषि विज्ञान केंद्र (KVK) या कृषि विशेषज्ञ से पुष्टि अवश्य करें।',
  mr: 'महत्त्वाची सूचना: फोटोवरून केलेली AI तपासणी ही फक्त प्राथमिक मार्गदर्शनासाठी असून ती १००% अचूक निदान नाही. अनेक रोग, कीड आणि अन्नद्रव्यांच्या कमतरतेची लक्षणे फोटोमध्ये सारखी दिसू शकतात. कोणतीही रासायनिक फवारणी करण्यापूर्वी कृषी विज्ञान केंद्र (KVK) किंवा कृषी तज्ज्ञांचा सल्ला अवश्य घ्या.'
};

export async function runAgrovyaChatAssistant(params: {
  messages: ValidatedChatTurn[];
  language: AiLanguage;
  catalog: CatalogKnowledgeSource;
}) {
  const { messages, language, catalog } = params;

  // Combine last 3 user turns + current query for grounded database retrieval across follow-ups
  const userQueryWindow = messages
    .filter((m) => m.role === 'user')
    .slice(-3)
    .map((m) => m.content)
    .join(' ');

  const grounded = retrieveGroundedAgrovyaContext(userQueryWindow, catalog, {
    maxCrops: 6,
    maxPests: 4,
    maxDiseases: 4,
    maxTips: 4
  });

  const systemInstruction = [
    'You are Agrovya AI Assistant, the trusted agricultural & academic agronomy expert inside the Agrovya platform.',
    'Audience: practical farmers, growers, and agricultural science students.',
    'Subjects you cover: crop production practices, seed rate, spacing, sowing windows, soil science & fertility, irrigation & water management, integrated pest and disease management (IPM/IDM), agricultural technologies (precision ag, drip, drones, IoT sensors), horticulture, plant genetics & breeding, and agronomy exam concepts.',
    LANGUAGE_INSTRUCTIONS[language],
    'GROUNDING RULES (CRITICAL):',
    '1. Treat the VERIFIED AGROVYA DATABASE RECORDS below as your primary factual reference whenever a crop, pest, disease, or farming guide matches.',
    '2. When citing figures (seed rate, spacing, NPK fertilizer, irrigation, sowing time, botanical family) from the verified AgroVya records, present them accurately and combine them cleanly with broader scientific/agronomic principles when helpful.',
    '3. NEVER invent, guess, or fabricate AgroVya database records, crop IDs, or unverified internal entries. If a specific crop is not in the provided verified AgroVya records, clearly mention that the details are from general agricultural science rather than an AgroVya catalog record.',
    'RESPONSE STRUCTURE RULES:',
    '- Always format answers using concise markdown headings (`### Heading`) and clean bullet points (`- Point`).',
    '- Highlight key numbers, active ingredients, botanical names, and safety precautions clearly.',
    '- Keep answers actionable, accurate, and easy to scan on both mobile and desktop.',
    '',
    grounded.promptContext
  ].join('\n');

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));

  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents,
    config: {
      systemInstruction
    }
  });

  const replyText = (response.text || '').trim();
  if (!replyText) {
    throw new Error('Empty response returned from Gemini AI Assistant.');
  }

  return {
    reply: replyText,
    groundedRefs: grounded.refs,
    usedDatabase: grounded.hasMatches
  };
}

const CROP_DOCTOR_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    cropIdentified: {
      type: Type.STRING,
      description: 'Identified plant/crop name from photo or user context, noting uncertainty if leaves/parts are ambiguous.'
    },
    overallObservation: {
      type: Type.STRING,
      description: 'Concise 1-2 sentence clinical summary of what is visible in the crop image.'
    },
    visibleSymptoms: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Bullet list of visible symptoms observed on leaves, stems, roots, flowers, or fruits (color changes, lesions, spots, wilting, webbing, holes, chlorosis, etc.).'
    },
    possibleConditions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: {
            type: Type.STRING,
            description: 'One of: Disease, Pest, Nutrient Deficiency, Abiotic Stress, Healthy / No Major Issue'
          },
          likelihood: {
            type: Type.STRING,
            description: 'Tentative qualifier such as Possible (Moderate Visual Match) or Consider Ruling Out — never state 100% certainty.'
          },
          reasoning: { type: Type.STRING }
        },
        required: ['name', 'category', 'likelihood', 'reasoning']
      }
    },
    possibleCauses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Possible biological, environmental, or nutritional causes behind the observed symptoms.'
    },
    managementPractices: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Safe, practical IPM/IDM management steps (cultural, biological, sanitation, and conservative intervention guidance).'
    },
    preventiveMeasures: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Preventive measures for future crop cycles (resistant varieties, spacing, irrigation scheduling, seed treatment, crop rotation).'
    },
    uncertaintyAndExpertNote: {
      type: Type.STRING,
      description: 'Explicit statement explaining why photograph-based screening cannot guarantee 100% accuracy and advising confirmation by a local agronomist, KVK, or lab.'
    }
  },
  required: [
    'cropIdentified',
    'overallObservation',
    'visibleSymptoms',
    'possibleConditions',
    'possibleCauses',
    'managementPractices',
    'preventiveMeasures',
    'uncertaintyAndExpertNote'
  ]
};

function sanitizeConditionCategory(
  raw: string
): 'Disease' | 'Pest' | 'Nutrient Deficiency' | 'Abiotic Stress' | 'Healthy / No Major Issue' {
  const lower = (raw || '').toLowerCase();
  if (lower.includes('pest') || lower.includes('insect')) return 'Pest';
  if (lower.includes('nutrient') || lower.includes('deficien')) return 'Nutrient Deficiency';
  if (lower.includes('abiotic') || lower.includes('weather') || lower.includes('water')) return 'Abiotic Stress';
  if (lower.includes('healthy')) return 'Healthy / No Major Issue';
  return 'Disease';
}

export async function runAiCropDoctorAnalysis(params: {
  mimeType: string;
  base64Data: string;
  cropName: string;
  notes: string;
  language: AiLanguage;
  catalog: CatalogKnowledgeSource;
}): Promise<{ report: AiCropDoctorReport; groundedRefs: ReturnType<typeof retrieveGroundedAgrovyaContext>['refs'] }> {
  const { mimeType, base64Data, cropName, notes, language, catalog } = params;

  const retrievalQuery = [cropName, notes].filter(Boolean).join(' ').trim();
  const grounded = retrieveGroundedAgrovyaContext(retrievalQuery, catalog, {
    maxCrops: 4,
    maxPests: 4,
    maxDiseases: 4,
    maxTips: 3
  });

  const systemInstruction = [
    'You are Agrovya AI Crop Doctor, a visual plant health screening assistant.',
    LANGUAGE_INSTRUCTIONS[language],
    'STRICT SCIENTIFIC & SAFETY RULES:',
    '1. Carefully inspect the provided crop photograph (and user notes/crop hint if supplied).',
    '2. Describe ONLY symptoms actually visible in the photograph. If the image is blurry, poorly lit, or not clearly a plant, state that honestly in overallObservation and visibleSymptoms.',
    '3. NEVER claim 100% diagnostic accuracy. Visual photos alone cannot replace microscopic, serological, or field examination.',
    '4. Always use tentative language ("possible", "appears consistent with", "may indicate") and explicitly advise consulting an agricultural officer, KVK, or plant pathology specialist before applying chemical treatments.',
    '5. When AgroVya verified database records match the crop, pest, or disease, align terminology and preventive practices with those verified records without inventing nonexistent database entries.',
    '',
    grounded.promptContext
  ].join('\n');

  const promptParts = [
    cropName ? `Farmer/Student Crop Hint: ${cropName}` : 'Crop Name: Not specified (identify carefully from the image if possible).',
    notes ? `Additional Field/Symptom Notes: ${notes}` : 'Additional Notes: None provided.',
    'Analyze this photograph carefully and return the structured crop health assessment JSON strictly adhering to the schema.'
  ].join('\n');

  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [
      {
        inlineData: {
          mimeType,
          data: base64Data
        }
      },
      { text: promptParts }
    ],
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: CROP_DOCTOR_SCHEMA
    }
  });

  const rawText = (response.text || '').trim();
  if (!rawText) {
    throw new Error('Empty diagnostic response returned from AI Crop Doctor.');
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('AI Crop Doctor returned an unexpected format. Please try again.');
    }
    parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
  }

  const toStringArray = (val: unknown): string[] =>
    Array.isArray(val)
      ? val.map((item) => (typeof item === 'string' ? item.trim() : '')).filter(Boolean)
      : [];

  const rawConditions = Array.isArray(parsed.possibleConditions) ? parsed.possibleConditions : [];
  const possibleConditions = rawConditions
    .map((c) => {
      if (!c || typeof c !== 'object') return null;
      const obj = c as Record<string, unknown>;
      const name = typeof obj.name === 'string' ? obj.name.trim() : '';
      if (!name) return null;
      const rawLikelihood = typeof obj.likelihood === 'string' ? obj.likelihood.trim() : 'Possible Visual Match';
      const safeLikelihood = /100%|certain|definitive|guaranteed/i.test(rawLikelihood)
        ? 'Possible Visual Match (Requires Field Verification)'
        : rawLikelihood;
      return {
        name,
        category: sanitizeConditionCategory(typeof obj.category === 'string' ? obj.category : ''),
        likelihood: safeLikelihood,
        reasoning: typeof obj.reasoning === 'string' ? obj.reasoning.trim() : ''
      };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);

  // If the AI detected a crop name that wasn't in initial notes, enrich groundedRefs cleanly from catalog
  const detectedCropHint =
    typeof parsed.cropIdentified === 'string' ? parsed.cropIdentified.trim() : '';
  const finalGrounded =
    detectedCropHint && !retrievalQuery.toLowerCase().includes(detectedCropHint.toLowerCase())
      ? retrieveGroundedAgrovyaContext(`${retrievalQuery} ${detectedCropHint}`, catalog, {
          maxCrops: 4,
          maxPests: 4,
          maxDiseases: 4,
          maxTips: 3
        })
      : grounded;

  const modelDisclaimer =
    typeof parsed.uncertaintyAndExpertNote === 'string' ? parsed.uncertaintyAndExpertNote.trim() : '';
  const uncertaintyAndExpertNote =
    modelDisclaimer.length >= 40 && !/100%\s*accurate/i.test(modelDisclaimer)
      ? modelDisclaimer
      : DEFAULT_UNCERTAINTY_DISCLAIMER[language];

  const report: AiCropDoctorReport = {
    cropIdentified: detectedCropHint || cropName || 'Crop specimen (visual estimate)',
    overallObservation:
      typeof parsed.overallObservation === 'string' && parsed.overallObservation.trim()
        ? parsed.overallObservation.trim()
        : 'Visual screening completed based on the submitted photograph.',
    visibleSymptoms: toStringArray(parsed.visibleSymptoms),
    possibleConditions,
    possibleCauses: toStringArray(parsed.possibleCauses),
    managementPractices: toStringArray(parsed.managementPractices),
    preventiveMeasures: toStringArray(parsed.preventiveMeasures),
    uncertaintyAndExpertNote,
    groundedRefs: finalGrounded.refs
  };

  return {
    report,
    groundedRefs: finalGrounded.refs
  };
}
