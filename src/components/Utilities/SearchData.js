let searchIndexCache = null;

/**
 * Calculates similarity between two strings (Levenshtein Distance)
 */
const getSimilarity = (str1, str2) => {
  const s1 = str1.toLowerCase();
  const s2 = str2.toLowerCase();
  const len1 = s1.length;
  const len2 = s2.length;

  if (Math.abs(len1 - len2) > 3) return 0; // Optimization: skip if lengths are too different

  const matrix = Array.from({ length: len1 + 1 }, (_, i) => [i]);
  for (let j = 0; j <= len2; j++) matrix[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return 1 - matrix[len1][len2] / Math.max(len1, len2);
};

export const loadSearchIndex = async () => {
  if (searchIndexCache) return searchIndexCache;
  try {
    // nocache ensures that even if you just ran your node script, the browser sees the new JSON
    const response = await fetch(`/searchIndex.json?nocache=${Date.now()}`);
    if (!response.ok) throw new Error("Search index not found");
    
    searchIndexCache = await response.json();
    return searchIndexCache;
  } catch (error) {
    console.error("❌ Search Load Error:", error);
    return [];
  }
};

export const searchAllPages = async (query) => {
  const index = await loadSearchIndex();
  const q = query.toLowerCase().trim();

  if (!q || q.length < 2) return [];

  const results = index.map(item => {
    const title = (item.title || "").toLowerCase();
    const content = (item.content || "").toLowerCase();
    
    // 1. SCORING SYSTEM
    let score = 0;
    let isExact = false;

    if (title === q) { score += 100; isExact = true; } // Perfect Title Match
    else if (title.includes(q)) { score += 50; isExact = true; } // Title contains query
    else if (content.includes(q)) { score += 20; isExact = true; } // Content contains query

    // 2. FUZZY CHECK (only if no exact match found to save CPU)
    let fuzzyScore = 0;
    if (!isExact) {
      const titleSim = getSimilarity(q, title);
      // Only split into words if the content is reasonably sized
      const words = content.split(/\s+/).slice(0, 50); 
      const maxWordScore = Math.max(0, ...words.map(w => getSimilarity(q, w)));
      fuzzyScore = Math.max(titleSim, maxWordScore);
    }

    // 3. SNIPPET HIGHLIGHTING
    // This finds where the word is in the content and centers the snippet around it
    let displaySnippet = item.snippet;
    const qIndex = content.indexOf(q);
    if (qIndex !== -1 && content.length > 70) {
        const start = Math.max(0, qIndex - 30);
        const end = Math.min(content.length, qIndex + 40);
        displaySnippet = (start > 0 ? "..." : "") + item.content.substring(start, end) + "...";
    }

    return { ...item, isExact, fuzzyScore, searchScore: score, displaySnippet };
  });

  return results
    .filter(item => item.isExact || item.fuzzyScore > 0.7) // Slightly stricter fuzzy threshold
    .sort((a, b) => {
      // Sort by the calculated searchScore first, then manual priority, then fuzzy
      if (b.searchScore !== a.searchScore) return b.searchScore - a.searchScore;
      if (b.priority !== a.priority) return b.priority - a.priority;
      return b.fuzzyScore - a.fuzzyScore;
    });
};