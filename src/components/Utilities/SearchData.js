let searchIndexCache = null;

/**
 * Loads the search index with a strict cache-buster.
 */
export const loadSearchIndex = async () => {
  if (searchIndexCache) return searchIndexCache;

  try {
    // Fresh fetch every time the app initializes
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
 * Aggressive Search: Returns every section where the string appears.
 * It searches Title, Content, and Keywords simultaneously.
 */
export const searchAllPages = async (query) => {
  const index = await loadSearchIndex();
  const q = query.toLowerCase().trim();

  // If user types nothing or just spaces, return empty
  if (!q) return [];

  return index.filter(item => {
    // We combine all text fields into one "searchable haystack"
    const haystack = [
      item.title,
      item.content,
      item.keywords,
      item.id
    ].join(" ").toLowerCase();

    // Aggressive substring match: returns true if 'the' is inside 'athletics'
    return haystack.includes(q);
  });
};

/**
 * UI Constants: Used for manual navigation links
 */
export const WebsiteContent = [
  { id: "infrastructure", title: "Infrastructure", path: "/" },
  { id: "introduction", title: "About Us", path: "/about" },
  { id: "gallery", title: "Gallery", path: "/" },
  { id: "events", title: "Events", path: "/" },
  { id: "services", title: "Services", path: "/" }
];