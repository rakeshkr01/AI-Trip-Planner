
const {
  indiaRegions
} = require("../data/travel/indiaStates");

const destinations = require("../data/travel/destinations");

const regionAliases = {
  "odisha": ["odisha", "orissa", "odisa"],
  "jharkhand": ["jharkhand", "jharखंड"],
  "uttar pradesh": ["uttar pradesh", "up"],
  "madhya pradesh": ["madhya pradesh", "mp"],
  "himachal pradesh": ["himachal pradesh", "himachal"],
  "andhra pradesh": ["andhra pradesh", "ap"],
  "tamil nadu": ["tamil nadu"],
  "west bengal": ["west bengal", "bengal"],
  "jammu and kashmir": ["jammu and kashmir", "jammu kashmir", "j and k"],
  "dadra and nagar haveli and daman and diu": [
    "dadra and nagar haveli and daman and diu",
    "daman diu",
    "dnhdd"
  ]
};

const destinationAliases = {
  "ranchi": ["ranchi", "ran chi"],
  "puri": ["puri", "jagannath", "jagannath dham"],
  "goa": ["goa"],
  "manali": ["manali"],
  "jaipur": ["jaipur", "pink city"],
  "hundru falls": ["hundru falls", "hundru waterfall"]
};

function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getWords(text) {
  return normalizeText(text).split(" ").filter(Boolean);
}

function includesPhrase(text, phrase) {
  if (!text || !phrase) return false;

  return (` ${text} `).includes(` ${phrase} `);
}

function searchRegions(query, limit = 3) {
  const text = normalizeText(query);

  if (!text || text.length < 3) return [];

  const words = getWords(text);

  return indiaRegions
    .map((region) => {
      const name = normalizeText(region.name);
      const aliases = regionAliases[name] || [name];

      let score = 0;

      for (const alias of aliases) {
        const normalizedAlias = normalizeText(alias);

        if (includesPhrase(text, normalizedAlias)) {
          score = Math.max(score, 20);
        }
      }

      if (words.length === 1 && name === text) {
        score += 10;
      }

      return { ...region, score };
    })
    .filter((region) => region.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ score, ...region }) => region);
}

function searchDestinations(query, limit = 5) {
  const text = normalizeText(query);

  if (!text || text.length < 2) return [];

  const words = getWords(text);

  const matchedRegions = searchRegions(query, 3);
  const matchedRegionNames = matchedRegions.map((region) =>
    normalizeText(region.name)
  );

  return destinations
    .map((place) => {
      const name = normalizeText(place.name);
      const city = normalizeText(place.city);
      const state = normalizeText(place.state);
      const category = normalizeText(place.category);

      const aliases = destinationAliases[name] || [name];
      let score = 0;

      if (includesPhrase(text, name)) score += 20;
      if (includesPhrase(text, city)) score += 16;
      if (includesPhrase(text, state)) score += 8;

      for (const alias of aliases) {
        const normalizedAlias = normalizeText(alias);

        if (includesPhrase(text, normalizedAlias)) {
          score += 18;
        }
      }

      if (matchedRegionNames.includes(state)) {
        score += 10;
      }

      for (const word of words) {
        if (word.length < 3) continue;

        if (name === word) score += 12;
        else if (name.includes(word)) score += 3;

        if (city === word) score += 12;
        else if (city.includes(word)) score += 3;

        if (state === word) score += 8;
      }

      if (category && words.includes(category)) {
        score += 1;
      }

      return { ...place, score };
    })
    .filter((place) => place.score >= 8)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ score, ...place }) => place);
}

module.exports = {
  searchRegions,
  searchDestinations
};
