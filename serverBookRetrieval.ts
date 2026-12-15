import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface RetrievedOnlineBook {
  found: boolean;
  title: string;
  author: string;
  sourceOrigin: 'wikipedia' | 'online_search';
  sourceTitle: string;
  sourceUrl: string;
  referenceUrls: string[];
  extract: string;
  coverImageUrl?: string;
  retrievedAt: string;
}

function normalizeLookup(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanWikiText(raw: string): string {
  return raw
    .replace(/\[\d+\]/g, '')
    .replace(/\u00a0/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function scoreWikiCandidate(candidateTitle: string, snippet: string, queryTitle: string): number {
  const cNorm = normalizeLookup(candidateTitle);
  const qNorm = normalizeLookup(queryTitle);
  const sNorm = normalizeLookup(snippet);
  let score = 0;

  if (cNorm === qNorm) score += 120;
  else if (cNorm.startsWith(qNorm)) score += 65;
  else if (cNorm.includes(qNorm)) score += 45;

  if (
    /truyen|co tich|tieu thuyet|tac pham|sach|van hoc|nha van|book|novel|fairy tale|story/.test(
      `${cNorm} ${sNorm}`
    )
  ) {
    score += 40;
  }
  if (/phim|dien anh|ca si|album|bai hat|chuyen chua ke/.test(cNorm) && !qNorm.includes('phim')) {
    score -= 45;
  }
  return score;
}

async function fetchWikiServer(
  lang: 'vi' | 'en',
  title: string,
  author: string
): Promise<{
  title: string;
  url: string;
  extract: string;
  coverImageUrl?: string;
} | null> {
  const queries = [title];
  if (author && author !== 'Đang cập nhật') queries.push(`${title} ${author}`);
  if (lang === 'vi') queries.push(`${title} truyện`);

  for (const query of queries) {
    try {
      const searchUrl =
        `https://${lang}.wikipedia.org/w/api.php?action=query&list=search` +
        `&srsearch=${encodeURIComponent(query)}&srlimit=6&format=json`;
      const sRes = await fetch(searchUrl, {
        headers: { 'User-Agent': 'AIReadingPassport/1.0' },
        signal: AbortSignal.timeout(4500),
      });
      if (!sRes.ok) continue;
      const sJson = (await sRes.json()) as {
        query?: { search?: Array<{ pageid: number; title: string; snippet?: string }> };
      };
      const hits = sJson?.query?.search ?? [];
      if (hits.length === 0) continue;

      const sorted = [...hits].sort(
        (a, b) =>
          scoreWikiCandidate(b.title, b.snippet ?? '', title) -
          scoreWikiCandidate(a.title, a.snippet ?? '', title)
      );
      const best = sorted[0];
      if (!best || scoreWikiCandidate(best.title, best.snippet ?? '', title) < 20) {
        continue;
      }

      const detailUrl =
        `https://${lang}.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages|info` +
        `&inprop=url&explaintext=1&pithumbsize=640&pageids=${best.pageid}&format=json`;
      const dRes = await fetch(detailUrl, {
        headers: { 'User-Agent': 'AIReadingPassport/1.0' },
        signal: AbortSignal.timeout(4500),
      });
      if (!dRes.ok) continue;
      const dJson = (await dRes.json()) as {
        query?: {
          pages?: Record<
            string,
            {
              title?: string;
              extract?: string;
              fullurl?: string;
              thumbnail?: { source?: string };
            }
          >;
        };
      };
      const page = dJson?.query?.pages?.[String(best.pageid)];
      const clean = cleanWikiText(page?.extract ?? '');
      if (clean.length < 220) continue;

      return {
        title: page?.title ?? best.title,
        url:
          page?.fullurl ??
          `https://${lang}.wikipedia.org/wiki/${encodeURIComponent((page?.title ?? best.title).replace(/\s+/g, '_'))}`,
        extract: clean.slice(0, 14000),
        coverImageUrl: page?.thumbnail?.source,
      };
    } catch {
      // ignore and try next query
    }
  }
  return null;
}

async function fetchOpenLibraryServer(
  title: string,
  author: string
): Promise<{ coverImageUrl?: string; note: string; url?: string } | null> {
  try {
    const q = author && author !== 'Đang cập nhật' ? `${title} ${author}` : title;
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=3`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'AIReadingPassport/1.0' },
      signal: AbortSignal.timeout(3800),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      docs?: Array<{
        title?: string;
        author_name?: string[];
        cover_i?: number;
        first_sentence?: string[];
        subject?: string[];
        key?: string;
      }>;
    };
    const doc = data?.docs?.[0];
    if (!doc) return null;
    const noteParts = [
      doc.author_name?.[0] ? `Tác giả (OpenLibrary): ${doc.author_name[0]}` : '',
      doc.first_sentence?.[0] ? `Câu mở đầu: ${doc.first_sentence[0]}` : '',
      doc.subject?.length ? `Chủ đề: ${doc.subject.slice(0, 8).join(', ')}` : '',
    ].filter(Boolean);
    return {
      coverImageUrl: doc.cover_i
        ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`
        : undefined,
      note: noteParts.join('\n'),
      url: doc.key ? `https://openlibrary.org${doc.key}` : undefined,
    };
  } catch {
    return null;
  }
}

async function fetchViaGeminiGoogleSearch(
  ai: GoogleGenAI,
  title: string,
  author: string
): Promise<{ text: string; urls: string[] } | null> {
  try {
    const resp = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Hãy tìm kiếm thông tin chính xác trên Internet về tác phẩm/cuốn sách "${title}"${
        author && author !== 'Đang cập nhật' ? ` (tác giả: ${author})` : ''
      }.

Trình bày chi tiết bằng tiếng Việt theo 5 mục rõ ràng để làm tư liệu ra câu hỏi đọc hiểu cho học sinh:
1. Giới thiệu tác phẩm & tác giả (xuất xứ, thể loại, bối cảnh).
2. Nhân vật chính và đặc điểm/vai trò từng nhân vật.
3. Tóm tắt đầy đủ diễn biến cốt truyện / nội dung các phần chính theo trình tự.
4. Những chi tiết, sự kiện, lời thoại hoặc kiến thức tiêu biểu trong tác phẩm.
5. Chủ đề, giá trị nhân văn và bài học rút ra từ tác phẩm.

Lưu ý: Chỉ tổng hợp các tình tiết thực sự có trong tác phẩm gốc dựa trên kết quả tìm kiếm, không bịa đặt chi tiết ngoài sách.`,
      config: {
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      } as never,
    });

    const text = (resp.text ?? '').trim();
    const chunks = resp.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const urls = chunks
      .map((c: { web?: { uri?: string } }) => c?.web?.uri)
      .filter((u): u is string => typeof u === 'string' && u.startsWith('http'));

    if (text.length < 250) return null;
    return { text, urls: Array.from(new Set(urls)).slice(0, 5) };
  } catch {
    return null;
  }
}

export class OnlineBookCacheStore {
  private readonly filePath: string;
  private cache = new Map<string, RetrievedOnlineBook>();

  constructor(cacheDir: string) {
    this.filePath = path.resolve(cacheDir, '.online-book-cache.json');
    this.load();
  }

  private load() {
    try {
      if (!fs.existsSync(this.filePath)) return;
      const raw = fs.readFileSync(this.filePath, 'utf-8');
      const parsed = JSON.parse(raw) as Record<string, RetrievedOnlineBook>;
      if (parsed && typeof parsed === 'object') {
        for (const [k, v] of Object.entries(parsed)) {
          if (v && v.found && v.extract) {
            this.cache.set(k, v);
          }
        }
      }
    } catch {
      // ignore corrupt cache
    }
  }

  private save() {
    try {
      const obj: Record<string, RetrievedOnlineBook> = {};
      for (const [k, v] of this.cache.entries()) {
        obj[k] = v;
      }
      fs.writeFileSync(this.filePath, JSON.stringify(obj, null, 2), 'utf-8');
    } catch {
      // non-fatal
    }
  }

  get(title: string): RetrievedOnlineBook | null {
    return this.cache.get(normalizeLookup(title)) ?? null;
  }

  set(title: string, record: RetrievedOnlineBook) {
    this.cache.set(normalizeLookup(title), record);
    this.save();
  }
}

export async function retrieveBookContentFromWeb(params: {
  ai?: GoogleGenAI | null;
  title: string;
  author: string;
  cache?: OnlineBookCacheStore;
}): Promise<RetrievedOnlineBook | null> {
  const { ai, title, author, cache } = params;
  const cached = cache?.get(title);
  if (cached) return cached;

  // Step 1: Fast parallel lookup from Vietnamese Wikipedia & OpenLibrary
  const [viWiki, openLib] = await Promise.all([
    fetchWikiServer('vi', title, author),
    fetchOpenLibraryServer(title, author),
  ]);

  let wiki = viWiki;
  if (!wiki) {
    wiki = await fetchWikiServer('en', title, author);
  }

  const combinedParts: string[] = [];
  const referenceUrls: string[] = [];
  let sourceOrigin: RetrievedOnlineBook['sourceOrigin'] = 'wikipedia';
  let sourceTitle = title;
  let sourceUrl = '';
  const coverImageUrl = wiki?.coverImageUrl || openLib?.coverImageUrl;

  if (wiki) {
    combinedParts.push(`=== NGUỒN WIKIPEDIA: ${wiki.title} ===\n${wiki.extract}`);
    sourceTitle = wiki.title;
    sourceUrl = wiki.url;
    referenceUrls.push(wiki.url);
  }

  if (openLib?.note) {
    combinedParts.push(`=== THÔNG TIN MỞ RỘNG (OPENLIBRARY) ===\n${openLib.note}`);
    if (openLib.url) referenceUrls.push(openLib.url);
  }

  // Step 2: If Wikipedia didn't have rich text (< 750 chars), query Gemini with Google Search grounding!
  const currentLen = combinedParts.join('\n').length;
  if (ai && currentLen < 750) {
    const searchRes = await fetchViaGeminiGoogleSearch(ai, title, author);
    if (searchRes) {
      combinedParts.push(`=== TỔNG HỢP TÌM KIẾM TRỰC TUYẾN (GOOGLE SEARCH) ===\n${searchRes.text}`);
      sourceOrigin = 'online_search';
      if (!sourceUrl && searchRes.urls[0]) {
        sourceUrl = searchRes.urls[0];
      }
      for (const u of searchRes.urls) {
        if (!referenceUrls.includes(u)) referenceUrls.push(u);
      }
    }
  }

  const extract = combinedParts.join('\n\n').trim().slice(0, 18000);
  if (extract.length < 220) {
    return null;
  }

  const record: RetrievedOnlineBook = {
    found: true,
    title,
    author,
    sourceOrigin,
    sourceTitle,
    sourceUrl: sourceUrl || referenceUrls[0] || 'https://vi.wikipedia.org',
    referenceUrls,
    extract,
    coverImageUrl,
    retrievedAt: new Date().toISOString(),
  };

  cache?.set(title, record);
  return record;
}
