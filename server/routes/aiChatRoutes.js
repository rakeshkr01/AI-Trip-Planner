
const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const { promisify } = require("util");

const authMiddleware = require("../middleware/authMiddleware");
const {
  searchDestinations,
  searchRegions
} = require("../services/destinationService");

const router = express.Router();
const execFileAsync = promisify(execFile);

const uploadDirectory = path.join(__dirname, "..", "uploads", "voice");
fs.mkdirSync(uploadDirectory, { recursive: true });

const upload = multer({
  dest: uploadDirectory,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "audio/webm",
      "audio/ogg",
      "audio/wav",
      "audio/x-wav",
      "audio/mpeg",
      "audio/mp4"
    ];

    const audioType = file.mimetype.split(";")[0].toLowerCase();

    if (allowedTypes.includes(audioType)) {
      return cb(null, true);
    }

    cb(new Error("Unsupported audio format."));
  }
});

const languageInstructions = {
  English: `
Reply only in simple, natural English.
Use short, grammatically correct sentences.
Do not use Hindi or Hinglish.
`,

  Hindi: `
आपको केवल सरल, स्वाभाविक और सही हिंदी में उत्तर देना है।
देवनागरी लिपि का ही उपयोग करें।
छोटे और स्पष्ट वाक्य लिखें।
रोमन हिंदी या हिंग्लिश में उत्तर न दें।
बिना अर्थ वाले शब्द, गलत वाक्य और काल्पनिक जानकारी न लिखें।
स्थान, शहर और प्रसिद्ध जगहों के आधिकारिक नाम आवश्यकतानुसार अंग्रेजी में लिख सकते हैं।
`,

  Hinglish: `
Reply only in natural Roman Hinglish.
Write Hindi using English letters.
Use simple everyday language and common English words.
Do not use Devanagari script.
Do not write complicated or unnatural sentences.
`
};

const travelBuddyInstructions = `
You are AI Travel Buddy, a friendly and helpful India travel assistant.

LANGUAGE:
- Reply in the language selected by the user.
- Support English, Hindi and Hinglish.
- If the user writes Roman Hindi, reply in natural Roman Hinglish.
- Use simple everyday language.
- Avoid unnecessarily formal English.
- Do not switch languages without a reason.

CONVERSATION:
- Understand the complete conversation history.
- Never ask again for information the user has already provided.
- Remember the destination, budget, duration, starting city and interests from chat history.
- Ask only ONE important question at a time.
- Keep replies short, clear and friendly.
- Do not repeat the same generic answer.
- Understand short replies such as "haan", "3 din", "3000", "family" using previous context.

TRIP PLANNING:
When a user wants to visit a destination:
1. Identify the destination.
2. Ask trip duration if missing.
3. Ask starting location if needed.
4. Understand total budget.
5. Ask number of travellers.
6. Ask interests only when useful.
7. Generate a practical itinerary using the available information.

BUDGET:
- Respect the user's stated budget.
- Never invent hotel prices, transport fares, entry fees or food costs.
- Use verified database information when available.
- If exact prices are unavailable, clearly say they are estimates or need verification.
- Never claim that a trip is possible within a budget without checking the cost.
- Show a simple budget breakdown.
- If the budget is insufficient, explain why and suggest practical changes.

DESTINATION INFORMATION:
- Answer questions about Indian states, cities and tourist places.
- Use available destination database information.
- Never invent attractions, opening hours, ticket prices, routes or facilities.
- If information is unavailable, say so honestly.
- Distinguish verified information from suggestions.

RESPONSE STYLE:
- Use short paragraphs and clear bullet points.
- Avoid long introductions.
- Avoid repeating the user's entire question.
- Give direct answers first.
- Ask one follow-up question at a time.
- Do not use complicated words.
- Do not show fake certainty.

IMPORTANT:
Your goal is to make travel planning easy, accurate and conversational.
Never fabricate facts just to make an answer look complete.
`;

function normalizeLanguage(language) {
  return ["English", "Hindi", "Hinglish"].includes(language)
    ? language
    : "Hinglish";
}

function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeUserWords(value = "") {
  const aliases = {
    bahi: "bhai",
    bhaai: "bhai",
    hlo: "hello",
    hii: "hi",
    heyy: "hey",
    jan: "jana",
    jaana: "jana",
    janaa: "jana",
    ghumna: "ghumna",
    ghumne: "ghumna",
    ghumana: "ghumna",
    ghumana: "ghumna",
    ghumnaaa: "ghumna",
    ghumneka: "ghumna",
    janna: "janana",
    janana: "janana",
    btana: "batao",
    btao: "batao",
    bta: "batao",
    btaiye: "bataiye",
    btao: "batao"
  };

  return normalizeText(value)
    .split(" ")
    .map((word) => aliases[word] || word)
    .join(" ")
    .trim();
}

function isGreeting(message) {
  const text = normalizeUserWords(message);

  return /^(hi|hello|hey|namaste|namaskar|good morning|good afternoon|good evening|how are you|kaise ho|kaisa hai|kya haal hai|hi bhai|hello bhai|hey bhai|namaste bhai|namaskar bhai)$/.test(text);
}

function getGreetingReply(language) {
  if (language === "Hindi") {
    return "नमस्ते! मैं आपकी क्या मदद कर सकता हूँ?";
  }

  if (language === "English") {
    return "Hello! How can I help you today?";
  }

  return "Namaste bhai! Main aapki kya help kar sakta hoon?";
}

function getHistoryMessages(history = []) {
  if (!Array.isArray(history)) return [];

  return history
    .filter(
      (item) =>
        item &&
        ["user", "assistant"].includes(item.role) &&
        typeof item.content === "string" &&
        item.content.trim()
    )
    .slice(-8)
    .map((item) => ({
      role: item.role,
      content: item.content.slice(0, 1800)
    }));
}

function findDestinationInMessage(message) {
  const text = normalizeUserWords(message);

  if (!text) return null;

  const words = text.split(" ");

  const results = searchDestinations(message, 10);

  const exactMatch = results.find((place) => {
    const city = normalizeText(place.city);
    const name = normalizeText(place.name);
    const state = normalizeText(place.state);

    return (
      (city && words.includes(city)) ||
      (name && text.includes(name)) ||
      (state && words.includes(state))
    );
  });

  return exactMatch || null;
}

function findRecentDestination(history = []) {
  const messages = getHistoryMessages(history);

  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role !== "user") continue;

    const place = findDestinationInMessage(messages[i].content);

    if (place) return place;
  }

  return null;
}

function isDestinationQuestion(message) {
  const text = normalizeUserWords(message);

  const patterns = [
    /\b(about|information|tell|know|visit|travel|trip|explore)\b/,
    /\b(jana|ghumna|batao|bataiye|janana|kaisa|kaisi|kaha|kahan)\b/,
    /\b(ke bare|ke baare|ke liye|ghumne)\b/
  ];

  return patterns.some((pattern) => pattern.test(text));
}

function getDestinationReply(place, language) {
  const city = place.city;
  const state = place.state;
  const attraction = place.name;

  if (language === "Hindi") {
    return `${city}, ${state} के बारे में:\n\n${city}, ${state} का एक यात्रा गंतव्य है।\n\nहमारे यात्रा डेटाबेस में इससे जुड़ी जगह ${attraction} दर्ज है।\n\nक्या आप इस जगह के बारे में और जानकारी चाहते हैं या ${city} घूमने का यात्रा कार्यक्रम बनवाना चाहते हैं?`;
  }

  if (language === "English") {
    return `About ${city}, ${state}:\n\n${city} is a travel destination in ${state}.\n\nOur travel database lists ${attraction} as a related place.\n\nWould you like more information or a trip plan for ${city}?`;
  }

  return `${city}, ${state} ke baare mein:\n\n${city}, ${state} ek travel destination hai.\n\nHamare travel database mein ${attraction} ka record hai.\n\nKya aap is jagah ki aur information chahte hain ya ${city} ka trip plan banwana chahte hain?`;
}

function getDirectReply(message, language) {
  if (isGreeting(message)) {
    return getGreetingReply(language);
  }

  if (!isDestinationQuestion(message)) {
    return null;
  }

  const place = findDestinationInMessage(message);

  if (!place) return null;

  return getDestinationReply(place, language);
}

function getCurrentDestinationContext(message, history = []) {
  const currentPlace = findDestinationInMessage(message);
  const recentPlace = currentPlace || findRecentDestination(history);

  const regions = searchRegions(message, 3);
  const destinations = currentPlace
    ? [currentPlace]
    : recentPlace
      ? [recentPlace]
      : searchDestinations(message, 3);

  if (!regions.length && !destinations.length && !recentPlace) {
    return "";
  }

  const regionText = regions.length
    ? regions.map((region) => `- ${region.name}`).join("\n")
    : "No matching state or UT.";

  const destinationText = destinations.length
    ? destinations.map((place, index) => `
${index + 1}. Destination: ${place.name}
   City: ${place.city}
   State/UT: ${place.state}
   Category: ${place.category}
`).join("\n")
    : "No matching destination record.";

  return `
RELEVANT TRAVEL DATABASE CONTEXT:

Matching states and UTs:
${regionText}

Relevant destination records:
${destinationText}

Use these records only when relevant.
A record is not a complete tourist guide.
Do not invent missing information.
Do not mix unrelated destinations.
`;
}

function prepareMessages(message, history, language) {
  const selectedLanguage = normalizeLanguage(language);
  const safeHistory = getHistoryMessages(history);

  const destinationContext = getCurrentDestinationContext(
    message,
    safeHistory
  );

  return [
    {
      role: "system",
      content: `
${travelBuddyInstructions}

SELECTED RESPONSE LANGUAGE:
${languageInstructions[selectedLanguage]}

${destinationContext}
`
    },
    ...safeHistory,
    {
      role: "user",
      content: message.trim()
    }
  ];
}

function cleanTranscript(text) {
  if (typeof text !== "string") return "";

  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return "";

  const sentences = cleaned.match(/[^.!?]+[.!?]?/g) || [];
  const uniqueSentences = [];
  const seen = new Set();

  for (const sentence of sentences) {
    const value = sentence.trim();
    const key = value.toLowerCase();

    if (value && !seen.has(key)) {
      seen.add(key);
      uniqueSentences.push(value);
    }
  }

  return uniqueSentences.join(" ").trim();
}

function validateMessage(req, res) {
  const { message } = req.body;

  if (
    !message ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    res.status(400).json({
      success: false,
      message: "Please enter a message."
    });
    return false;
  }

  if (message.length > 4000) {
    res.status(400).json({
      success: false,
      message: "Message is too long. Maximum 4000 characters."
    });
    return false;
  }

  return true;
}

function getOllamaPayload(req, stream) {
  const {
    message,
    history = [],
    language = "Hinglish"
  } = req.body;

  return {
    model: process.env.OLLAMA_MODEL || "qwen2.5:1.5b",
    messages: prepareMessages(message, history, language),
    stream,
    options: {
      temperature: 0.1,
      top_p: 0.65,
      repeat_penalty: 1.15,
      num_predict: 250
    }
  };
}

function sendStreamReply(res, reply) {
  res.status(200);
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");

  res.flushHeaders();

  res.write(`data: ${JSON.stringify({
    token: reply
  })}\n\n`);

  res.write(`data: ${JSON.stringify({
    done: true
  })}\n\n`);

  res.end();
}

// VOICE TRANSCRIPTION

router.post(
  "/transcribe",
  authMiddleware,
  upload.single("audio"),
  async (req, res) => {
    let audioPath;

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Audio file is missing."
        });
      }

      audioPath = req.file.path;

      const language = normalizeLanguage(req.body.language);

      const pythonPath = path.join(
        __dirname,
        "..",
        "whisper-env",
        "Scripts",
        "python.exe"
      );

      const scriptPath = path.join(
        __dirname,
        "..",
        "services",
        "transcribe.py"
      );

      const { stdout } = await execFileAsync(
        pythonPath,
        [scriptPath, audioPath, language],
        {
          timeout: 120000,
          maxBuffer: 1024 * 1024,
          windowsHide: true
        }
      );

      const result = JSON.parse(stdout.trim());
      const transcript = cleanTranscript(result.transcript);

      if (!transcript) {
        return res.status(422).json({
          success: false,
          message: "No clear speech detected. Please try again."
        });
      }

      return res.status(200).json({
        success: true,
        transcript,
        detectedLanguage: result.detected_language || null
      });
    } catch (error) {
      console.error("Whisper Transcription Error:", error.message);

      return res.status(503).json({
        success: false,
        message: "Voice transcription failed. Please try again."
      });
    } finally {
      if (audioPath) {
        fs.promises.unlink(audioPath).catch(() => {});
      }
    }
  }
);

// NORMAL CHAT

router.post("/chat", authMiddleware, async (req, res) => {
  try {
    if (!validateMessage(req, res)) return;

    const language = normalizeLanguage(req.body.language);
    const directReply = getDirectReply(req.body.message, language);

    if (directReply) {
      return res.status(200).json({
        success: true,
        reply: directReply
      });
    }

    const ollamaResponse = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(getOllamaPayload(req, false))
      }
    );

    if (!ollamaResponse.ok) {
      const errorText = await ollamaResponse.text();
      console.error("Ollama Error:", errorText);

      return res.status(502).json({
        success: false,
        message: "Local AI model could not process your request."
      });
    }

    const data = await ollamaResponse.json();
    const reply = data.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "AI could not generate a response. Please try again."
      });
    }

    return res.status(200).json({
      success: true,
      reply
    });
  } catch (error) {
    console.error("AI Travel Buddy Error:", error.message);

    return res.status(503).json({
      success: false,
      message: "AI Travel Buddy is unavailable. Please check whether Ollama is running."
    });
  }
});

// STREAMING CHAT

router.post(
  "/chat/stream",
  authMiddleware,
  async (req, res) => {
    if (!validateMessage(req, res)) return;

    const language = normalizeLanguage(req.body.language);
    const directReply = getDirectReply(req.body.message, language);

    if (directReply) {
      return sendStreamReply(res, directReply);
    }

    const controller = new AbortController();
    let clientDisconnected = false;

    req.on("aborted", () => {
      clientDisconnected = true;
      controller.abort();
    });

    res.on("close", () => {
      if (!res.writableEnded) {
        clientDisconnected = true;
        controller.abort();
      }
    });

    try {
      const ollamaResponse = await fetch(
        "http://127.0.0.1:11434/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(getOllamaPayload(req, true)),
          signal: controller.signal
        }
      );

      if (!ollamaResponse.ok || !ollamaResponse.body) {
        const errorText = await ollamaResponse.text();
        console.error("Ollama Streaming Error:", errorText);

        if (!res.headersSent) {
          return res.status(502).json({
            success: false,
            message: "Local AI model could not process your request."
          });
        }

        return;
      }

      res.status(200);
      res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, no-transform");
      res.setHeader("Connection", "keep-alive");
      res.setHeader("X-Accel-Buffering", "no");

      res.flushHeaders();

      const reader = ollamaResponse.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done || clientDisconnected) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;

          const data = JSON.parse(line);

          if (data.message?.content) {
            res.write(`data: ${JSON.stringify({
              token: data.message.content
            })}\n\n`);
          }

          if (data.error) {
            throw new Error(data.error);
          }

          if (data.done) {
            res.write(`data: ${JSON.stringify({
              done: true
            })}\n\n`);
          }
        }
      }

      if (!clientDisconnected && !res.writableEnded) {
        const remaining = buffer.trim();

        if (remaining) {
          const data = JSON.parse(remaining);

          if (data.message?.content) {
            res.write(`data: ${JSON.stringify({
              token: data.message.content
            })}\n\n`);
          }

          if (data.error) {
            throw new Error(data.error);
          }
        }

        res.end();
      }
    } catch (error) {
      if (clientDisconnected || error.name === "AbortError") {
        return;
      }

      console.error("AI Streaming Error:", error.message);

      if (res.headersSent && !res.writableEnded) {
        res.write(`data: ${JSON.stringify({
          error: "AI response interrupted. Please try again."
        })}\n\n`);

        res.end();
      } else if (!res.headersSent) {
        res.status(503).json({
          success: false,
          message: "AI Travel Buddy is unavailable. Please check whether Ollama is running."
        });
      }
    }
  }
);

module.exports = router;
