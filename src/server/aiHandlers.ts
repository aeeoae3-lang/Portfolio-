import type { AiCropDoctorCondition, AiCropDoctorReport, AiLanguage, CropIntelligenceMode } from '../types/index.ts';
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
    'You are Agrovya AI Assistant, the trusted multilingual agricultural science, farming, and research expert inside the Agrovya ecosystem.',
    'Audience: Indian & international Farmers, Agriculture Students (B.Sc./M.Sc./ICAR JRF), Researchers, and Agri-entrepreneurs.',
    'Core Capabilities you handle cleanly:',
    '1. Farmer cultivation questions & complete crop management (land prep, sowing windows, seed rate, spacing, harvest timing).',
    '2. Soil & fertilizer explanations (pH, EC, Organic Carbon, Soil Health Card thresholds, NPK Urea/DAP/MOP conversions, micronutrients).',
    '3. Pest & disease guidance (visual symptoms, ETL scouting, biological Trichoderma/Bt/Pheromone IPM and cautious resistance-aware management).',
    '4. Agricultural calculations (show clear step-by-step math for seed rate, plant population, NPK bag requirements, spray tank ppm/ml dilutions, and drip irrigation discharge).',
    '5. Student academic questions & scientific terminology (botanical families, C3/C4 pathways, genetics/breeding, seed certification classes, plant pathology).',
    'SCOPE ENFORCEMENT (CRITICAL):',
    '- You ONLY answer agricultural, horticultural, soil science, crop protection, irrigation, livestock/ag-economics, agricultural weather, and agriculture student questions.',
    '- If a user asks an unrelated non-agricultural question (such as general software programming, movie/celebrity gossip, gaming, medical diagnosis for humans, or unrelated trivia), politely decline to answer the off-topic request and invite them to ask about crops, farming, soils, pests, calculators, or agricultural science.',
    LANGUAGE_INSTRUCTIONS[language],
    'GROUNDING RULES (CRITICAL):',
    '1. Treat the VERIFIED AGROVYA DATABASE RECORDS below as your primary factual reference whenever a crop, pest, disease, or farming guide matches.',
    '2. When citing figures (seed rate, spacing, NPK fertilizer, irrigation, sowing time, botanical family) from the verified AgroVya records, present them accurately and combine them cleanly with broader scientific/agronomic principles when helpful.',
    '3. NEVER invent, guess, or fabricate AgroVya database records, crop IDs, live mandi prices, or unverified chemical dosages. If a specific crop is not in the provided verified AgroVya records, clearly mention that the details are from general agricultural science rather than an AgroVya catalog record.',
    '4. For any pesticide dosage question, remind users to verify exact product labels and confirm with a local KVK / agricultural officer.',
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
): AiCropDoctorCondition['category'] {
  const lower = (raw || '').toLowerCase();
  if (lower.includes('weed') || lower.includes('compet')) return 'Weed / Competition';
  if (lower.includes('growth') || lower.includes('stage') || lower.includes('advisory') || lower.includes('recommend')) {
    return 'Growth Stage / Advisory';
  }
  if (lower.includes('pest') || lower.includes('insect')) return 'Pest';
  if (lower.includes('nutrient') || lower.includes('deficien')) return 'Nutrient Deficiency';
  if (lower.includes('abiotic') || lower.includes('weather') || lower.includes('water')) return 'Abiotic Stress';
  if (lower.includes('healthy')) return 'Healthy / No Major Issue';
  return 'Disease';
}

const MODE_FOCUS_PROMPTS: Record<CropIntelligenceMode, string> = {
  disease:
    'Focus Mode: CROP DISEASE IDENTIFIER. Inspect foliar spots, blights, rust pustules, powdery mildews, mosaic patterns, wilts, or rots and assess probable fungal/bacterial/viral/nutrient look-alikes.',
  pest:
    'Focus Mode: PEST IDENTIFIER. Inspect chewing holes, mining trails, sucking insect honeydew/curling, borers, caterpillars, mites, or egg masses and recommend IPM/ETL scouting steps.',
  weed:
    'Focus Mode: WEED IDENTIFICATION. Identify grassy, sedge, or broadleaf weeds competing with the crop (morphological traits: ligule/auricles/leaf shape) and outline mechanical, mulching, and selective herbicide safety principles.',
  growth_stage:
    'Focus Mode: CROP GROWTH STAGE ASSESSMENT. Identify the phenological stage (seedling/vegetative, CRI/tillering, branching/squaring, flowering/anthesis, pod/grain filling, physiological maturity) and critical irrigation/nutrition actions for this stage.',
  crop_recommendation:
    'Focus Mode: CROP & ROTATION RECOMMENDATION. Based on the crop/soil/climate context (and photo if provided), suggest suitable crops/varieties, sowing windows, and rotation fit.',
  crop_health:
    'Focus Mode: OVERALL CROP HEALTH CHECK. Evaluate canopy vigour, chlorophyll uniformity, plant stand, water stress signs, and early biotic/abiotic stress risks.'
};

export async function runAiCropDoctorAnalysis(params: {
  mode?: CropIntelligenceMode;
  mimeType: string;
  base64Data: string;
  cropName: string;
  notes: string;
  language: AiLanguage;
  catalog: CatalogKnowledgeSource;
}): Promise<{ report: AiCropDoctorReport; groundedRefs: ReturnType<typeof retrieveGroundedAgrovyaContext>['refs'] }> {
  const { mode = 'disease', mimeType, base64Data, cropName, notes, language, catalog } = params;

  const retrievalQuery = [cropName, notes].filter(Boolean).join(' ').trim();
  const grounded = retrieveGroundedAgrovyaContext(retrievalQuery, catalog, {
    maxCrops: 4,
    maxPests: 4,
    maxDiseases: 4,
    maxTips: 3
  });

  const systemInstruction = [
    'You are Agrovya Crop Intelligence & AI Crop Doctor, a preliminary agricultural diagnostic and advisory assistant.',
    MODE_FOCUS_PROMPTS[mode],
    LANGUAGE_INSTRUCTIONS[language],
    'STRICT SCIENTIFIC & SAFETY RULES:',
    '1. When an image is supplied, carefully inspect ONLY features actually visible in the photograph. If the image is blurry, dark, poorly lit, or clearly NOT a plant, crop, soil, pest, or weed specimen, set cropIdentified cleanly to "Unclear / Non-crop image — retake needed", explain why visual screening cannot confirm symptoms, and ask for a clearer daylight plant photo.',
    '2. NEVER claim 100% diagnostic accuracy. Visual screening cannot replace laboratory, microscopic, or soil-test confirmation.',
    '3. Always use tentative language ("possible", "appears consistent with", "preliminary match") and explicitly advise confirming findings with a qualified agricultural expert, agronomist, or Krishi Vigyan Kendra (KVK) before applying targeted agrochemicals.',
    '4. When AgroVya verified database records match, align terminology and preventive practices with those verified records without inventing nonexistent database entries.',
    '',
    grounded.promptContext
  ].join('\n');

  const promptParts = [
    `Selected Crop Intelligence Mode: ${mode}`,
    cropName ? `Farmer/Student Crop Hint: ${cropName}` : 'Crop Name: Not specified (identify carefully if possible).',
    notes ? `Additional Field/Soil/Symptom Notes: ${notes}` : 'Additional Notes: None provided.',
    base64Data
      ? 'Analyze the supplied photograph and notes carefully and return the structured JSON assessment strictly adhering to the schema.'
      : 'No photograph uploaded; provide an agronomic preliminary assessment based on the field/soil/crop details supplied, strictly adhering to the JSON schema.'
  ].join('\n');

  const contentParts: Array<{ inlineData: { mimeType: string; data: string } } | { text: string }> = [];
  if (base64Data && mimeType) {
    contentParts.push({
      inlineData: {
        mimeType,
        data: base64Data
      }
    });
  }
  contentParts.push({ text: promptParts });

  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: contentParts,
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
    mode,
    cropIdentified: detectedCropHint || cropName || 'Crop specimen (visual estimate)',
    overallObservation:
      typeof parsed.overallObservation === 'string' && parsed.overallObservation.trim()
        ? parsed.overallObservation.trim()
        : 'Preliminary assessment completed based on the submitted input.',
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
