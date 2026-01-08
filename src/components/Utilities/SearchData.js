let searchIndexCache = null;

/**
 * Helper: Calculates similarity between two strings (Levenshtein Distance)
 * Returns a score between 0 (completely different) and 1 (identical)
 */
const getSimilarity = (str1, str2) => {
  const s1 = str1.toLowerCase();
  const s2 = str2.toLowerCase();
  const len1 = s1.length;
  const len2 = s2.length;

  const matrix = Array.from({ length: len1 + 1 }, (_, i) => [i]);
  for (let j = 0; j <= len2; j++) matrix[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,      // deletion
        matrix[i][j - 1] + 1,      // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );
    }
  }
  const distance = matrix[len1][len2];
  return 1 - distance / Math.max(len1, len2);
};

/**
 * Loads the search index with a strict cache-buster.
 */
export const loadSearchIndex = async () => {
  if (searchIndexCache) return searchIndexCache;

  try {
    const response = await fetch(`/searchIndex.json?nocache=${Date.now()}`);
    if (!response.ok) throw new Error("Search index not found");
    
    searchIndexCache = await response.json();
    console.log("🔥 Search Brain Loaded with", searchIndexCache.length, "sections");
    return searchIndexCache;
  } catch (error) {
    console.error("❌ Search Load Error:", error);
    return [];
  }
};

/**
 * Aggressive Fuzzy Search:
 * Handles exact matches AND fuzzy matches (typos).
 */
export const searchAllPages = async (query) => {
  const index = await loadSearchIndex();
  const q = query.toLowerCase().trim();

  if (!q) return [];

  const results = index.map(item => {
    const title = item.title.toLowerCase();
    const content = item.content.toLowerCase();
    const keywords = (item.keywords || "").toLowerCase();
    
    // 1. Exact Match Check (High Priority)
    const isExact = title.includes(q) || content.includes(q) || keywords.includes(q);
    
    // 2. Fuzzy Similarity Check
    // We check against the title and individual words in the content
    const titleScore = getSimilarity(q, title);
    const words = content.split(/\s+/);
    const maxWordScore = Math.max(...words.map(word => getSimilarity(q, word)));
    
    const finalScore = Math.max(titleScore, maxWordScore);

    return { ...item, isExact, fuzzyScore: finalScore };
  });

  // Filter: Keep if exact match OR similarity > 65% (0.65)
  return results
    .filter(item => item.isExact || item.fuzzyScore > 0.65)
    .sort((a, b) => {
      // Sort priority: Exact matches first, then by priority, then by fuzzy score
      if (a.isExact && !b.isExact) return -1;
      if (!a.isExact && b.isExact) return 1;
      if (b.priority !== a.priority) return b.priority - a.priority;
      return b.fuzzyScore - a.fuzzyScore;
    });
};