import { mkdir, writeFile } from "node:fs/promises";
import * as cheerio from "cheerio";

const OUTPUT_DIR = new URL("../src/data/", import.meta.url);
const USER_AGENT = "BibliotecaIslamicaPortugues/1.0 (+https://github.com/Abdallah0101/biblioteca-islamica-pt)";
const featuredTitles = [
  "os quarenta hadith",
  "o jardim dos virtuosos",
  "a verdadeira religiao de deus",
  "manual para o novo muculmano",
  "fortaleza do muculmano",
  "muhammad o mensageiro de deus",
  "a crenca muculmana",
  "a oracao no islam",
  "historias seleccionadas",
];

const arabicTitles = new Map(Object.entries({
  "fortaleza do muculmano": "حصن المسلم",
  "os quarenta hadith": "الأربعون النووية",
  "os quarenta hadith ditos": "الأربعون النووية",
  "o jardim dos virtuosos": "رياض الصالحين",
  "a crenca muculmana": "عقيدة أهل السنة والجماعة",
  "os tres principios e as suas evidencias": "الأصول الثلاثة وأدلتها",
  "os dois testemunhos de fe": "الشهادتان",
  "o conceito de deus no islam": "مفهوم الإله في الإسلام",
  "vida apos a morte": "الحياة بعد الموت",
  "a oracao no islam": "الصلاة في الإسلام",
  "o livro da purificacao": "كتاب الطهارة",
  "zakat o terceiro pilar do islam": "الزكاة",
  "o preparo para o mes de ramadan": "الاستعداد لرمضان",
  "muhammad o mensageiro de deus": "محمد رسول الله",
  "quem e o profeta muhammad": "من هو النبي محمد ﷺ؟",
  "a mensagem do islam": "رسالة الإسلام",
  "a verdadeira religiao de deus": "الدين الحق",
  "uma so mensagem": "رسالة واحدة فقط",
  "um resumo do que e o islam": "التعريف الموجز بالإسلام",
  "manual para o novo muculmano": "دليل المسلم الجديد",
  "a recordacao do muculmano diaria": "أذكار المسلم اليومية",
  "o caminho para a felicidade": "الطريق إلى السعادة",
  "maria no islao": "مريم في الإسلام",
  "jesus um profeta do islam": "عيسى نبي الإسلام",
  "o retorno de jesus": "عودة المسيح",
  "os nobres companheiros do profeta": "الصحابة الكرام",
  "a mulher no islam": "المرأة في الإسلام",
  "o hijab": "الحجاب",
  "agnosticismo": "اللاأدرية",
}));

function normalize(value = "") {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’'‘]/g, "").replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim();
}

function slugify(value) {
  return normalize(value).replace(/\s+/g, "-");
}

async function fetchText(url, retries = 2) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": USER_AGENT, accept: "text/html,application/json" },
        signal: AbortSignal.timeout(30000),
        redirect: "follow",
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < retries) await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
    }
  }
  throw new Error(`${url}: ${lastError?.message ?? "falha de rede"}`);
}

async function mapLimit(items, limit, callback) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await callback(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

function classification(title) {
  const value = normalize(title);
  const has = (...terms) => terms.some((term) => value.includes(term));
  let category = "introducao";
  let subcategories = [];

  if (has("principios da fe", "crenca", "tawhid", "tauhid", "testemunhos de fe", "conceito de deus", "vida apos a morte", "la ilaaha", "juizo final")) {
    category = "aqidah";
    subcategories = has("vida apos a morte", "juizo final") ? ["vida-apos-morte"] : ["tawhid"];
  } else if (has("jesus", "cristo", "biblia", "trindade", "cristao", "cristianismo", "testamento")) {
    category = "religioes-comparadas";
  } else if (has("desenvolvimento embrionario", "milagroso alcorao", "milagres cientificos")) {
    category = "esclarecimentos";
  } else if (has("hadith", "sunnah", "jardim dos virtuosos", "riadhus")) {
    category = "hadith";
    if (has("quarenta", "40 ")) subcategories = ["quarenta"];
    else subcategories = ["coletaneas"];
  } else if (has("alcorao", "al qur", "quran", "tajwid", "surata", "surah")) {
    category = "alcorao";
    if (has("tafsir", "explicacao", "licoes", "caminho para o alcorao")) subcategories = ["tafsir"];
    else if (has("historia", "ciencia")) subcategories = ["ciencias"];
    else subcategories = ["traducoes"];
  } else if (has("crianca", "infantil", "alfabeto")) {
    category = has("alfabeto") ? "lingua-arabe" : "infantil";
  } else if (has("mulher", "mulheres", "hijab", "condicao feminina", "verdadeira beleza")) {
    category = "mulher";
  } else if (has("novo muculmano", "novos muculmanos", "nova muculmana", "guia para o novo", "abracei o islam", "descoberta do isla")) {
    category = "novos-muculmanos";
  } else if (has("jesus", "cristo", "biblia", "trindade", "cristao", "cristianismo", "testamento")) {
    category = "religioes-comparadas";
  } else if (has("maria", "adao e eva", "historias seleccionadas", "profetas abraao")) {
    category = "historias-profetas";
  } else if (has("companheiros", "sahaba")) {
    category = "companheiros";
  } else if (has("historia do mundo", "historia islamica", "civilizacao", "mundo muculmano")) {
    category = "historia";
  } else if (has("crise financeira", "gripe suina")) {
    category = "fiqh";
    subcategories = [has("financeira") ? "transacoes" : "contemporaneo"];
  } else if (has("purificacao", "oracao", "rezar", "salat", "zakat", "jejum", "ramadan", "hajj", "umrah", "fiqh", "jurisprudencia", "heranca", "oracoes noturnas")) {
    category = "fiqh";
    if (has("purificacao")) subcategories = ["purificacao"];
    else if (has("oracao", "rezar", "salat")) subcategories = ["oracao"];
    else if (has("zakat", "heranca")) subcategories = ["zakat"];
    else if (has("jejum", "ramadan")) subcategories = ["jejum"];
    else if (has("hajj", "umrah")) subcategories = ["hajj-umrah"];
  } else if (has("muhammad", "mensageiro", "profeta do isslam", "viagem noturna", "casa do mensageiro")) {
    category = "sirah";
    subcategories = ["vida-do-profeta"];
  } else if (has("suplica", "recordacao", "fortaleza", "adhkar", "sunnas noite")) {
    category = "suplicas";
    subcategories = ["adhkar"];
  } else if (has("felicidade", "paz interior", "temor a allah", "coracao", "alma", "pratica do bem", "fim da vida")) {
    category = "espiritualidade";
  } else if (has("moderacao", "etica", "comportamento", "moral")) {
    category = "etica";
  } else if (has("casamento", "familia", "filhos", "quanto ao sexo")) {
    category = "familia";
  } else if (has("ateismo", "agnosticismo", "milagroso", "terrorismo", "milagres cientificos", "duvidas", "islam e a espada")) {
    category = "esclarecimentos";
  } else if (has("direito islamico", "shariah", "pesquisa", "estudo academico")) {
    category = "academico";
  } else if (has("crenca", "tawhid", "tauhid", "testemunhos de fe", "conceito de deus", "vida apos a morte", "principios da fe", "la ilaaha", "fundamentos da fe", "pilares da fe")) {
    category = "aqidah";
    if (has("vida apos a morte")) subcategories = ["vida-apos-morte"];
    else subcategories = ["tawhid"];
  } else if (has("dawah", "divulgacao")) {
    category = "dawah";
  }

  return { category, subcategories };
}

function bookType(title) {
  const value = normalize(title);
  if (/volume|vol [ivx0-9]/.test(value)) return "volume";
  if (/resumo|breve guia|abc do islam/.test(value)) return "summary";
  if (/direito islamico|pesquisa|academico/.test(value)) return "academic";
  if (/preparo para o mes|heranca da mulher|causas do temor/.test(value)) return "article";
  return "book";
}

function originalTitleFor(title) {
  const normalized = normalize(title);
  for (const [key, arabic] of arabicTitles) {
    if (normalized === key || normalized.startsWith(`${key} `)) return arabic;
  }
  return null;
}

async function importMuslimLibrary(quranMetadata) {
  const cards = new Map();
  for (let page = 1; page <= 4; page += 1) {
    const url = `https://www.muslim-library.com/category/portuguese/${page > 1 ? `page/${page}/` : ""}?lang=Portuguese`;
    const $ = cheerio.load(await fetchText(url));
    $("article.book-card").each((_, element) => {
      const card = $(element);
      const anchor = card.find("h3.book-card__title a").first();
      const sourceUrl = anchor.attr("href");
      const title = anchor.text().replace(/\s+/g, " ").trim();
      const id = card.find("[data-fav]").attr("data-fav");
      if (!sourceUrl || !title || !id) return;
      cards.set(id, {
        id,
        title,
        sourceUrl,
        coverUrl: card.find("img.cover__img").attr("src") || null,
      });
    });
  }

  console.log(`Muslim Library: ${cards.size} registros encontrados.`);
  const books = await mapLimit([...cards.values()], 5, async (card) => {
    try {
      const $ = cheerio.load(await fetchText(card.sourceUrl));
      const schemas = $("script[type='application/ld+json']").map((_, element) => {
        try { return JSON.parse($(element).html() || "{}"); } catch { return null; }
      }).get().filter(Boolean);
      const article = schemas.flatMap((schema) => schema["@graph"] || []).find((item) => item["@type"] === "Article");
      const author = quranMetadata.get(card.id)?.author || null;
      const pdfUrl = $("a[href]").map((_, element) => $(element).attr("href")).get().find((href) => /\/dl\/books\/.+\.pdf(?:$|\?)/i.test(href || "")) || null;
      const { category, subcategories } = classification(card.title);
      const normalizedTitle = normalize(card.title);
      const readUrl = `${card.sourceUrl}?read=1#reader`;
      return {
        id: `muslim-library-${card.id}`,
        slug: new URL(card.sourceUrl).pathname.split("/").filter(Boolean).at(-1),
        title: card.title,
        originalTitle: originalTitleFor(card.title),
        subtitle: null,
        author,
        translator: null,
        publisher: null,
        publicationYear: null,
        description: null,
        category,
        subcategories,
        tags: [],
        language: "pt",
        pageCount: null,
        coverUrl: card.coverUrl,
        pdfUrl,
        readUrl,
        downloadUrl: pdfUrl || `${card.sourceUrl}?download_id=${card.id}`,
        sourceUrl: card.sourceUrl,
        sourceName: "Muslim Library",
        license: "unknown",
        downloadAllowed: true,
        featured: featuredTitles.some((title) => normalizedTitle.includes(title)),
        priority: featuredTitles.findIndex((title) => normalizedTitle.includes(title)) + 1 || 99,
        readingLevel: ["introducao", "novos-muculmanos", "infantil"].includes(category) ? "Iniciante" : "Intermediário",
        type: bookType(card.title),
        fileFormat: "PDF",
        fileSize: null,
        createdAt: article?.datePublished || null,
        updatedAt: article?.dateModified || null,
        linkStatus: "unchecked",
        reviewStatus: "pending",
      };
    } catch (error) {
      console.warn(`Registro ignorado: ${error.message}`);
      return null;
    }
  });
  return books.filter(Boolean);
}

async function crossCheckQuranForAll() {
  const metadata = new Map();
  for (let page = 1; page <= 3; page += 1) {
    const url = `https://www.quran-for-all.com/books/portuguese${page > 1 ? `/${page}` : ""}`;
    const $ = cheerio.load(await fetchText(url));
    $("a[href*='/books/portuguese/show/']").each((_, element) => {
      const anchor = $(element);
      const id = anchor.attr("href")?.match(/show\/(\d+)/)?.[1];
      if (!id || metadata.has(id)) return;
      const container = anchor.closest(".row");
      const author = container.find("div[title='Author'] a").text().replace(/\s+/g, " ").trim() || null;
      metadata.set(id, { author });
    });
  }
  console.log(`Quran For All: ${metadata.size} registros conferidos; o catálogo remete ao Muslim Library.`);
  return metadata;
}

async function checkIslamHouseApi() {
  const base = process.env.ISLAMHOUSE_API_BASE || "https://api.islamhouse.com";
  const url = `${base.replace(/\/$/, "")}/main/books/pt/pt/1/25/json`;
  try {
    const text = await fetchText(url, 0);
    const data = JSON.parse(text);
    console.log(`IslamHouse: endpoint respondeu em ${url}.`, Object.keys(data));
  } catch (error) {
    console.warn(`IslamHouse indisponível nesta importação: ${error.message}. Nenhum registro foi inferido.`);
  }
}

async function validatePdf(book) {
  if (!book.pdfUrl) return book;
  try {
    const response = await fetch(book.pdfUrl, {
      method: "HEAD",
      headers: { "user-agent": USER_AGENT },
      signal: AbortSignal.timeout(20000),
      redirect: "follow",
    });
    return { ...book, linkStatus: response.ok ? "valid" : "broken", downloadAllowed: response.ok };
  } catch {
    return { ...book, linkStatus: "broken", downloadAllowed: false };
  }
}

await mkdir(OUTPUT_DIR, { recursive: true });
const [, quranMetadata] = await Promise.all([
  checkIslamHouseApi(),
  crossCheckQuranForAll().catch((error) => {
    console.warn(error.message);
    return new Map();
  }),
]);
const imported = await importMuslimLibrary(quranMetadata);
const books = await mapLimit(imported, 6, validatePdf);
books.sort((a, b) => a.priority - b.priority || a.title.localeCompare(b.title, "pt-BR"));

const authorsMap = new Map();
for (const book of books) {
  if (!book.author) continue;
  const slug = slugify(book.author);
  const current = authorsMap.get(slug) || { slug, name: book.author, bookIds: [], roles: ["author"] };
  current.bookIds.push(book.id);
  authorsMap.set(slug, current);
}
const translatorsMap = new Map();
for (const book of books) {
  if (!book.translator) continue;
  const slug = slugify(book.translator);
  const current = translatorsMap.get(slug) || { slug, name: book.translator, bookIds: [], roles: ["translator"] };
  current.bookIds.push(book.id);
  translatorsMap.set(slug, current);
}
const authors = [...authorsMap.values(), ...translatorsMap.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

await writeFile(new URL("books.json", OUTPUT_DIR), `${JSON.stringify(books, null, 2)}\n`);
await writeFile(new URL("authors.json", OUTPUT_DIR), `${JSON.stringify(authors, null, 2)}\n`);
console.log(`Catálogo gerado: ${books.length} livros, ${authors.length} autores, ${books.filter((book) => book.linkStatus === "valid").length} PDFs validados.`);
