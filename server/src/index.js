import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import fetch from 'node-fetch';

const app = express();
app.use(express.json({ limit: '2mb' }));

// === CONFIGURATION CENTRALIZATION ===
const CONFIG = {
  PORT: process.env.PORT || 8080,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  RATE_LIMIT: {
    windowMs: (parseInt(process.env.RATE_LIMIT_WINDOW_MIN, 10) || 15) * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 50
  },
  CORS_ORIGINS: [
    process.env.CORS_ORIGIN,
    'chrome-extension://your-extension-id-here'
  ].filter(Boolean),
  GEMINI_TIMEOUT: 25000, // Reduced timeout for better UX
  MAX_WORD_LIMIT: 1000
};

// Validation
if (!CONFIG.GEMINI_API_KEY) {
  console.error('❌ CRITICAL: GEMINI_API_KEY not configured');
  process.exit(1);
}

// === SECURITY MIDDLEWARE ===
app.use((req, res, next) => {
  const origin = req.headers.origin;
  
  if (CONFIG.CORS_ORIGINS.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Vary', 'Origin');
  }
  
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

// === RATE LIMITING ===
const limiter = rateLimit({
  windowMs: CONFIG.RATE_LIMIT.windowMs,
  max: CONFIG.RATE_LIMIT.max,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.user?.sub || req.ip,
  message: { error: 'Rate limit exceeded. Please try again later.' }
});

// === AUTHENTICATION MIDDLEWARE ===
async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authorization token required' });
    }
    
    const token = authHeader.substring('Bearer '.length);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    try {
      const resp = await fetch(
        `https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=${encodeURIComponent(token)}`,
        { signal: controller.signal }
      );
      
      clearTimeout(timeoutId);
      
      if (!resp.ok) {
        return res.status(401).json({ error: 'Invalid or expired token' });
      }
      
      const info = await resp.json();
      
      if (CONFIG.GOOGLE_CLIENT_ID && info.aud !== CONFIG.GOOGLE_CLIENT_ID) {
        return res.status(401).json({ error: 'Token not valid for this application' });
      }
      
      req.user = info;
      next();
      
    } catch (fetchError) {
      clearTimeout(timeoutId);
      
      if (fetchError.name === 'AbortError') {
        return res.status(408).json({ error: 'Token verification timeout' });
      }
      
      throw fetchError;
    }
    
  } catch (error) {
    console.error('Authentication error:', error.message);
    res.status(401).json({ error: 'Authentication verification failed' });
  }
}

// === UNIFIED LANGUAGE CONFIGURATION ===
const LANGUAGE_SYSTEM = {
  supported: {
    'en': {
      name: 'English',
      nativeName: 'English',
      rules: ['subject-verb agreement', 'article usage', 'prepositions', 'tense consistency'],
      complexity: 'medium'
    },
    'es': {
      name: 'Spanish', 
      nativeName: 'Español',
      rules: ['gender agreement', 'ser vs estar', 'subjunctive mood', 'accent marks'],
      complexity: 'high'
    },
    'fr': {
      name: 'French',
      nativeName: 'Français', 
      rules: ['gender agreement', 'verb conjugation', 'liaison', 'accent marks'],
      complexity: 'high'
    },
    'de': {
      name: 'German',
      nativeName: 'Deutsch',
      rules: ['case system', 'verb position', 'compound words', 'capitalization'],
      complexity: 'very_high'
    },
    'it': {
      name: 'Italian',
      nativeName: 'Italiano',
      rules: ['gender agreement', 'verb conjugation', 'double consonants', 'elision'],
      complexity: 'high'
    }
  },
  
  normalize: (langCode) => {
    if (!langCode) return 'en';
    const normalized = langCode.toLowerCase().split('-')[0];
    return LANGUAGE_SYSTEM.supported[normalized] ? normalized : 'en';
  },
  
  getConfig: (langCode) => {
    const normalized = LANGUAGE_SYSTEM.normalize(langCode);
    return LANGUAGE_SYSTEM.supported[normalized];
  }
};

// === UNIFIED GRAMMAR PROCESSOR ===
class UnifiedGrammarProcessor {
  constructor() {
    this.apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${CONFIG.GEMINI_API_KEY}`;
  }

  async processText(text, languageCode, languageInfo) {
    const startTime = Date.now();
    
    try {
      // Language normalization
      const normalizedLang = LANGUAGE_SYSTEM.normalize(languageCode);
      const langConfig = LANGUAGE_SYSTEM.getConfig(normalizedLang);
      
      console.log(`Processing ${text.split(/\s+/).length} words in ${langConfig.name}`);
      
      // Enhanced Gemini processing
      const result = await this.callGeminiAPI(text, langConfig, languageInfo);
      
      // Result enhancement
      return this.enhanceResponse(result, langConfig, Date.now() - startTime);
      
    } catch (error) {
      console.error('Processing error:', error.message);
      throw new Error(`Grammar processing failed: ${error.message}`);
    }
  }

  async callGeminiAPI(text, langConfig, languageInfo) {
    const prompt = this.buildOptimizedPrompt(text, langConfig, languageInfo);
    
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { 
        temperature: 0.1,
        maxOutputTokens: 4096,
        topP: 0.8,
        topK: 20,
        candidateCount: 1
      },
      safetySettings: [
        { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
        { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
      ]
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.GEMINI_TIMEOUT);

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorBody = await response.text().catch(() => 'Unknown error');
        throw new Error(`API error ${response.status}: ${errorBody}`);
      }

      const data = await response.json();
      
      if (!data.candidates?.[0]) {
        throw new Error('Invalid API response structure');
      }
      
      const candidate = data.candidates[0];
      
      if (candidate.finishReason === 'SAFETY') {
        throw new Error('Content blocked by safety policies');
      }
      
      return this.parseAPIResponse(candidate.content?.parts?.[0]?.text || text, text, langConfig);
      
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        throw new Error('API request timeout - please try again');
      }
      
      throw error;
    }
  }

  buildOptimizedPrompt(text, langConfig, languageInfo) {
    return `You are an expert ${langConfig.name} grammar checker and linguistic analyst.

CRITICAL INSTRUCTIONS:
- Language: ${langConfig.name} (${langConfig.nativeName})
- NEVER translate or change the original language
- Preserve all formatting, line breaks, and structure
- Focus on these specific areas: ${langConfig.rules.join(', ')}

INPUT TEXT:
"""
${text}
"""

REQUIRED JSON OUTPUT:
{
  "correctedText": "Complete corrected version with original formatting preserved",
  "errors": [
    {
      "original": "exact problematic text",
      "suggestion": "corrected version", 
      "type": "grammar|spelling|style|punctuation",
      "category": "specific rule violated",
      "explanation": "clear explanation in ${langConfig.name}",
      "severity": "low|medium|high",
      "startIndex": 0,
      "endIndex": 10
    }
  ],
  "summary": {
    "totalErrors": 0,
    "errorsByType": {
      "grammar": 0,
      "spelling": 0,
      "style": 0,
      "punctuation": 0
    },
    "languageConfidence": "high|medium|low",
    "overallQuality": "excellent|good|fair|poor"
  }
}

IMPORTANT: Return ONLY valid JSON, no additional text or formatting. If no errors are found, return an empty array for 'errors'. If you make any corrections, always fill the 'errors' array with each change, including the original text, suggestion, and position. Do NOT omit the 'errors' array.`;
  }

  parseAPIResponse(apiResponse, originalText, langConfig) {
    try {
      // Clean and parse JSON response
      const cleanedResponse = apiResponse
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/gi, '')
        .trim();

      const parsed = JSON.parse(cleanedResponse);
      
      // Validate and structure response
      return {
        correctedText: parsed.correctedText || originalText,
        originalText: originalText,
        errors: this.validateErrors(parsed.errors || []),
        summary: this.validateSummary(parsed.summary || {}),
        language: {
          code: Object.keys(LANGUAGE_SYSTEM.supported).find(
            key => LANGUAGE_SYSTEM.supported[key].name === langConfig.name
          ),
          name: langConfig.name,
          nativeName: langConfig.nativeName,
          confidence: parsed.summary?.languageConfidence || 'medium'
        }
      };
      
    } catch (parseError) {
      console.warn('JSON parsing failed, using fallback method:', parseError.message);
      
      // Robust fallback with basic error detection
      return this.createFallbackResponse(apiResponse, originalText, langConfig);
    }
  }

  validateErrors(errors) {
    return errors
      .filter(error => error.original && error.suggestion)
      .map(error => ({
        original: String(error.original).trim(),
        suggestion: String(error.suggestion).trim(),
        type: this.validateErrorType(error.type),
        category: error.category || 'general',
        explanation: error.explanation || 'Grammar improvement suggested',
        severity: this.validateSeverity(error.severity),
        startIndex: Math.max(0, parseInt(error.startIndex) || 0),
        endIndex: Math.max(0, parseInt(error.endIndex) || 0)
      }))
      .slice(0, 25); // Reasonable limit for performance
  }

  validateSummary(summary) {
    return {
      totalErrors: Math.max(0, parseInt(summary.totalErrors) || 0),
      errorsByType: {
        grammar: Math.max(0, parseInt(summary.errorsByType?.grammar) || 0),
        spelling: Math.max(0, parseInt(summary.errorsByType?.spelling) || 0), 
        style: Math.max(0, parseInt(summary.errorsByType?.style) || 0),
        punctuation: Math.max(0, parseInt(summary.errorsByType?.punctuation) || 0)
      },
      languageConfidence: this.validateConfidence(summary.languageConfidence),
      overallQuality: this.validateQuality(summary.overallQuality)
    };
  }

  validateErrorType(type) {
    const validTypes = ['grammar', 'spelling', 'style', 'punctuation'];
    return validTypes.includes(type) ? type : 'grammar';
  }

  validateSeverity(severity) {
    const validSeverities = ['low', 'medium', 'high'];
    return validSeverities.includes(severity) ? severity : 'medium';
  }

  validateConfidence(confidence) {
    const validConfidences = ['low', 'medium', 'high'];
    return validConfidences.includes(confidence) ? confidence : 'medium';
  }

  validateQuality(quality) {
    const validQualities = ['poor', 'fair', 'good', 'excellent'];
    return validQualities.includes(quality) ? quality : 'good';
  }

  createFallbackResponse(response, originalText, langConfig) {
    const correctedText = response.replace(/^(CORRECTED|TEXTO CORREGIDO):\s*/i, '').trim() || originalText;
    const errors = this.generateBasicErrors(originalText, correctedText);
    
    return {
      correctedText,
      originalText,
      errors,
      summary: {
        totalErrors: errors.length,
        errorsByType: this.countErrorsByType(errors),
        languageConfidence: 'low',
        overallQuality: errors.length === 0 ? 'excellent' : 'good'
      },
      language: {
        code: Object.keys(LANGUAGE_SYSTEM.supported).find(
          key => LANGUAGE_SYSTEM.supported[key].name === langConfig.name
        ),
        name: langConfig.name,
        nativeName: langConfig.nativeName,
        confidence: 'low'
      }
    };
  }

  generateBasicErrors(original, corrected) {
    if (!original || !corrected || original === corrected) return [];
    // Mejorar: comparar por frases además de palabras
    const errors = [];
    // Frase por frase
    const originalSentences = original.split(/([.!?]\s*)/);
    const correctedSentences = corrected.split(/([.!?]\s*)/);
    const maxSentences = Math.max(originalSentences.length, correctedSentences.length);
    let charPosition = 0;
    for (let i = 0; i < maxSentences && errors.length < 25; i++) {
      const origSentence = originalSentences[i] || '';
      const corrSentence = correctedSentences[i] || '';
      if (origSentence.trim() && corrSentence.trim() && origSentence.trim() !== corrSentence.trim()) {
        errors.push({
          original: origSentence.trim(),
          suggestion: corrSentence.trim(),
          type: 'grammar',
          category: 'general',
          explanation: 'Frase mejorada',
          severity: 'medium',
          startIndex: charPosition,
          endIndex: charPosition + origSentence.length
        });
      }
      charPosition += origSentence.length;
    }
    // Palabra por palabra (solo si no se detectaron errores por frases)
    if (errors.length === 0) {
      const originalWords = original.split(/(\s+)/);
      const correctedWords = corrected.split(/(\s+)/);
      const maxLength = Math.max(originalWords.length, correctedWords.length);
      charPosition = 0;
      for (let i = 0; i < maxLength && errors.length < 25; i++) {
        const origWord = originalWords[i] || '';
        const corrWord = correctedWords[i] || '';
        if (origWord && corrWord && origWord.trim() !== corrWord.trim()) {
          if (origWord.trim() && corrWord.trim()) {
            errors.push({
              original: origWord.trim(),
              suggestion: corrWord.trim(),
              type: this.determineErrorType(origWord, corrWord),
              category: 'general',
              explanation: 'Palabra mejorada',
              severity: 'medium',
              startIndex: charPosition,
              endIndex: charPosition + origWord.length
            });
          }
        }
        charPosition += origWord.length;
      }
    }
    return errors;
  }

  determineErrorType(original, corrected) {
    // Case-only difference
    if (original.toLowerCase() === corrected.toLowerCase()) {
      return 'style';
    }
    
    // Similar strings (likely spelling)
    const similarity = this.calculateSimilarity(original.toLowerCase(), corrected.toLowerCase());
    if (similarity > 0.6) {
      return 'spelling';
    }
    
    // Punctuation patterns
    if (/[.,;:!?]/.test(original) || /[.,;:!?]/.test(corrected)) {
      return 'punctuation';
    }
    
    return 'grammar';
  }

  calculateSimilarity(str1, str2) {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  levenshteinDistance(a, b) {
    const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));
    
    for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
    for (let j = 0; j <= b.length; j++) matrix[j][0] = j;
    
    for (let j = 1; j <= b.length; j++) {
      for (let i = 1; i <= a.length; i++) {
        const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,     // insertion
          matrix[j - 1][i] + 1,     // deletion
          matrix[j - 1][i - 1] + indicator // substitution
        );
      }
    }
    
    return matrix[b.length][a.length];
  }

  countErrorsByType(errors) {
    return errors.reduce((counts, error) => {
      counts[error.type] = (counts[error.type] || 0) + 1;
      return counts;
    }, { grammar: 0, spelling: 0, style: 0, punctuation: 0 });
  }

  enhanceResponse(result, langConfig, processingTime) {
    return {
      ...result,
      metadata: {
        processingTimeMs: processingTime,
        wordCount: result.originalText.split(/\s+/).length,
        languageComplexity: langConfig.complexity,
        grammarRules: langConfig.rules,
        timestamp: new Date().toISOString(),
        version: '2.0.0'
      }
    };
  }
}

// Initialize unified processor
const grammarProcessor = new UnifiedGrammarProcessor();

// === MAIN API ENDPOINT ===
app.post('/checkGrammar', authMiddleware, limiter, async (req, res) => {
  const requestStart = Date.now();
  
  try {
    const { text, language, languageInfo } = req.body;
    
    // Comprehensive input validation
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ 
        error: 'Field "text" is required and must be a string',
        code: 'INVALID_INPUT'
      });
    }
    
    const trimmedText = text.trim();
    if (!trimmedText) {
      return res.status(400).json({ 
        error: 'Text cannot be empty',
        code: 'EMPTY_TEXT'
      });
    }
    
    const wordCount = trimmedText.split(/\s+/).length;
    if (wordCount > CONFIG.MAX_WORD_LIMIT) {
      return res.status(413).json({ 
        error: `Text exceeds ${CONFIG.MAX_WORD_LIMIT} word limit (current: ${wordCount})`,
        code: 'TEXT_TOO_LONG'
      });
    }
    
    // Process with unified grammar processor
    const result = await grammarProcessor.processText(trimmedText, language, languageInfo);
    
    const processingTime = Date.now() - requestStart;
    console.log(`✅ Processed ${wordCount} words in ${processingTime}ms for ${req.user.email || req.user.sub}`);
    
    // Consistent response structure
    res.json({
      success: true,
      data: result,
      metadata: {
        ...result.metadata,
        processingTimeMs: processingTime,
        requestId: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      }
    });
    
  } catch (error) {
    const processingTime = Date.now() - requestStart;
    console.error(`❌ Request failed (${processingTime}ms):`, error.message);
    
    // Standardized error responses
    const errorMap = {
      'timeout': { status: 408, code: 'REQUEST_TIMEOUT' },
      'safety': { status: 400, code: 'CONTENT_BLOCKED' }, 
      'api': { status: 503, code: 'SERVICE_UNAVAILABLE' }
    };
    
    let errorType = 'api';
    if (error.message.includes('timeout')) errorType = 'timeout';
    if (error.message.includes('safety')) errorType = 'safety';
    
    const errorInfo = errorMap[errorType];
    
    res.status(errorInfo.status).json({
      success: false,
      error: {
        message: error.message,
        code: errorInfo.code,
        timestamp: new Date().toISOString(),
        processingTimeMs: processingTime
      }
    });
  }
});

// === UTILITY ROUTES ===
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
    version: '2.0.0',
    services: {
      gemini: CONFIG.GEMINI_API_KEY ? 'configured' : 'missing',
      cors: CONFIG.CORS_ORIGINS.length > 0 ? 'configured' : 'missing'
    }
  });
});

app.get('/languages', (req, res) => {
  res.json({
    supported: LANGUAGE_SYSTEM.supported,
    count: Object.keys(LANGUAGE_SYSTEM.supported).length
  });
});

app.get('/stats', authMiddleware, (req, res) => {
  res.json({
    user: {
      email: req.user.email,
      id: req.user.sub
    },
    server: {
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      version: '2.0.0'
    }
  });
});

// === ERROR HANDLING ===
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: {
      message: 'Internal server error',
      code: 'INTERNAL_ERROR',
      timestamp: new Date().toISOString()
    }
  });
});

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found',
      code: 'ROUTE_NOT_FOUND',
      timestamp: new Date().toISOString()
    }
  });
});

// === SERVER STARTUP ===
app.listen(CONFIG.PORT, () => {
  console.log(`🚀 Grammar Checker Backend v2.0.0`);
  console.log(`📍 Port: ${CONFIG.PORT}`);
  console.log(`📊 Rate Limit: ${CONFIG.RATE_LIMIT.max} req/${CONFIG.RATE_LIMIT.windowMs/60000}min`);
  console.log(`🔑 Gemini API: ${CONFIG.GEMINI_API_KEY ? '✅ Configured' : '❌ Missing'}`);
  console.log(`🌐 CORS Origins: ${CONFIG.CORS_ORIGINS.length} configured`);
  console.log(`🗣️ Languages: ${Object.keys(LANGUAGE_SYSTEM.supported).join(', ')}`);
  console.log(`✅ Server ready for requests`);
});

export { grammarProcessor };