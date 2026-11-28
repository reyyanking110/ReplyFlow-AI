export function splitTextIntoChunks(text: string, chunkSize = 600, overlap = 80): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= chunkSize) return [cleaned];

  const chunks: string[] = [];
  let start = 0;
  while (start < cleaned.length) {
    const end = Math.min(start + chunkSize, cleaned.length);
    chunks.push(cleaned.slice(start, end));
    if (end >= cleaned.length) break;
    start = end - overlap;
  }
  return chunks;
}

export function retrieveRelevantDocs(
  query: string,
  docs: { title: string; content: string }[],
  limit = 3
): { title: string; content: string; score: number }[] {
  const keywords = query
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);

  if (keywords.length === 0) {
    return docs.slice(0, limit).map((d) => ({ ...d, score: 0 }));
  }

  const scored = docs.map((doc) => {
    const haystack = `${doc.title} ${doc.content}`.toLowerCase();
    let score = 0;
    for (const kw of keywords) {
      if (haystack.includes(kw)) score += 1;
    }
    return { ...doc, score };
  });

  return scored
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
