/**
 * Search and read a docs site the way it publishes itself for AI tools:
 * `llms.txt` (the page tree, one line per page with its description) and one
 * markdown file per page at `/llms.mdx/<page path>/content.md`, whose first
 * line is `# Title (/page/path)`. Fumadocs writes both.
 *
 * Runtime-free: no file system and no network. The caller hands in the text,
 * or a `read` function for `loadDocs`, so the same code runs in Node and in a
 * Cloudflare Worker. Factory Docs and TCC Docs both use it for their docs
 * connectors.
 */

export interface Section {
  /** empty for the text before the page's first heading */
  heading: string;
  /** the heading's link anchor, empty for the opening text */
  anchor: string;
  text: string;
}

export interface Page {
  /** site path, e.g. `/company/policies/expense-reimbursement` */
  path: string;
  /** the same page's other addresses, when the site shows it in several places */
  also: string[];
  title: string;
  description: string;
  /** the page as markdown, with heading anchors removed */
  markdown: string;
  sections: Section[];
}

export interface Hit {
  page: Page;
  section: Section;
  score: number;
  snippet: string;
}

export interface DocsOptions {
  /**
   * The route every page lives under, such as `/docs`. Empty (the default)
   * when pages sit at the site root. `normalizePath` adds it to a bare path.
   */
  base?: string;
}

const HEADING = /^(#{1,6})\s+(.*?)(?:\s+\[#([^\]\s]+)\])?\s*$/;
const FENCE = /^\s*(```|~~~)/;

const STOP_WORDS = new Set(
  `a about an and are as at be by can do does for from get has have how i if
  in into is it its me my of on or our should so that the their them then there
  these they this to us was we what when where which who why will with you your`
    .split(/\s+/)
    .filter(Boolean),
);

/** Lowercase words, without stop words, cut to a rough stem so "approved" finds "approve". */
export function terms(text: string): string[] {
  const words =
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .match(/[a-z0-9]+/g) ?? [];
  return words.filter((word) => !STOP_WORDS.has(word)).map(stem);
}

function stem(word: string): string {
  if (word.length <= 3 || /^\d+$/.test(word)) return word;
  let base = word;
  if (base.endsWith("ies") && base.length > 4) base = `${base.slice(0, -3)}y`;
  else if (base.endsWith("ing") && base.length > 5) base = base.slice(0, -3);
  else if (base.endsWith("ed") && base.length > 4) base = base.slice(0, -2);
  else if (/(ches|shes|xes|sses)$/.test(base)) base = base.slice(0, -2);
  else if (base.endsWith("s") && !/(ss|us|is)$/.test(base))
    base = base.slice(0, -1);
  if (base.endsWith("e") && base.length > 4) base = base.slice(0, -1);
  return base;
}

/**
 * A page path from whatever an assistant passes: a path, a slug, a full URL,
 * a `.md` link or a `/llms.mdx/.../content.md` file. A path outside `base`
 * gets `base` in front of it.
 */
export function normalizePath(input: string, base = ""): string {
  let value = input.trim();
  try {
    value = new URL(value).pathname;
  } catch {
    // not a full URL
  }
  value = value.split(/[?#]/)[0];
  value = value
    .replace(/^\/?llms\.mdx(?=\/|$)/, "")
    .replace(/\/content\.md$/, "")
    .replace(/\.md$/, "");
  if (!value.startsWith("/")) value = `/${value}`;
  while (value.length > 1 && value.endsWith("/")) value = value.slice(0, -1);
  if (base && value !== base && !value.startsWith(`${base}/`)) {
    value = value === "/" ? base : `${base}${value}`;
  }
  return value;
}

/**
 * Where each markdown link's target sits: the index of its `](` and of the
 * `)` that closes it. One pass over the text, so a run of `](` with no `)`
 * cannot make it slow the way a backtracking regular expression would.
 */
function links(text: string): [open: number, close: number][] {
  const found: [number, number][] = [];
  let from = 0;
  for (;;) {
    const open = text.indexOf("](", from);
    if (open === -1) break;
    const close = text.indexOf(")", open + 2);
    if (close === -1) break;
    found.push([open, close]);
    from = close + 1;
  }
  return found;
}

/** The target of each markdown link in the text that is a site path. */
function linkPaths(text: string): string[] {
  return links(text)
    .map(([open, close]) => text.slice(open + 2, close))
    .filter((target) => target.startsWith("/"));
}

/** The text with each markdown link's target removed: `[Title](/x)` becomes `[Title]`. */
function withoutLinkTargets(text: string): string {
  let out = "";
  let from = 0;
  for (const [open, close] of links(text)) {
    out += text.slice(from, open + 1);
    from = close + 1;
  }
  return out + text.slice(from);
}

/** The address of a page's markdown file. */
export function contentPath(path: string): string {
  return `/llms.mdx${path === "/" ? "" : path}/content.md`;
}

/** Every page path that `llms.txt` links to, in order, without repeats. */
export function pagePaths(index: string): string[] {
  return [...new Set(linkPaths(index))];
}

function parsePage(
  raw: string,
  descriptions: Map<string, string>,
): Page | null {
  const text = raw.replace(/\r\n?/g, "\n");
  const newline = text.indexOf("\n");
  const first = newline === -1 ? text : text.slice(0, newline);
  const match = /^# (.*) \((\/[^)]*)\)\s*$/.exec(first);
  if (!match) return null;
  const [, title, path] = match;
  const body = (newline === -1 ? "" : text.slice(newline + 1))
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const sections: Section[] = [];
  let current: Section = { heading: "", anchor: "", text: "" };
  const lines: string[] = [];
  let fenced = false;
  for (const line of body.split("\n")) {
    if (FENCE.test(line)) fenced = !fenced;
    const heading = fenced ? null : HEADING.exec(line);
    if (heading) {
      sections.push(current);
      current = { heading: heading[2], anchor: heading[3] ?? "", text: "" };
      lines.push(`${heading[1]} ${heading[2]}`);
    } else {
      current.text += `${line}\n`;
      lines.push(line);
    }
  }
  sections.push(current);

  return {
    path,
    also: [],
    title,
    description: descriptions.get(path) ?? "",
    markdown: lines.join("\n"),
    sections: sections
      .map((section) => ({ ...section, text: section.text.trim() }))
      .filter((section) => section.heading || section.text),
  };
}

interface Indexed {
  page: Page;
  section: Section;
  /** word counts in the section text (and, for the opening text, the page description) */
  counts: Map<string, number>;
  length: number;
  title: Set<string>;
  heading: Set<string>;
  lower: string;
}

// A word in the page title or the section heading says more about the topic
// than the same word in the text, so each adds a share of the word's weight.
const TITLE_WEIGHT = 1.5;
const HEADING_WEIGHT = 0.75;

export class Docs {
  /** `llms.txt` as published */
  readonly index: string;
  readonly pages: Page[];
  readonly base: string;
  #byPath: Map<string, Page>;
  #sections: Indexed[];
  #frequency = new Map<string, number>();
  #averageLength: number;

  constructor(index: string, pages: Page[], options: DocsOptions = {}) {
    this.index = index;
    this.pages = pages;
    this.base = options.base ?? "";
    this.#byPath = new Map(
      pages.flatMap((page) =>
        [page.path, ...page.also].map((path) => [path, page] as const),
      ),
    );
    this.#sections = pages.flatMap((page) =>
      page.sections.map((section) => {
        // Link targets and image paths name other pages, so they are not searched.
        const plain = withoutLinkTargets(section.text).replace(
          /\b(href|src)="[^"]*"/g,
          "",
        );
        const words = [
          ...terms(plain),
          ...(section.heading ? [] : terms(page.description)),
        ];
        const counts = new Map<string, number>();
        for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
        return {
          page,
          section,
          counts,
          length: words.length,
          title: new Set(terms(page.title)),
          heading: new Set(terms(section.heading)),
          lower: `${section.heading}\n${section.text}`.toLowerCase(),
        };
      }),
    );
    for (const { counts, title, heading } of this.#sections) {
      for (const word of new Set([...counts.keys(), ...title, ...heading])) {
        this.#frequency.set(word, (this.#frequency.get(word) ?? 0) + 1);
      }
    }
    this.#averageLength =
      this.#sections.reduce((sum, { length }) => sum + length, 0) /
      Math.max(this.#sections.length, 1);
  }

  page(path: string): Page | undefined {
    return this.#byPath.get(normalizePath(path, this.base));
  }

  /** BM25 over page sections; returns each page once, at its best section. */
  search(query: string, limit = 5): Hit[] {
    const wanted = [...new Set(terms(query))];
    if (wanted.length === 0) return [];
    const total = this.#sections.length;
    // A short word also matches longer words that start with it, at a discount.
    const expansions = wanted.map((term) =>
      [...this.#frequency.keys()]
        .filter(
          (word) =>
            word === term || (term.length >= 4 && word.startsWith(term)),
        )
        .map((word) => ({
          word,
          weight: word === term ? 1 : 0.7,
          idf: Math.log(
            1 +
              (total - (this.#frequency.get(word) ?? 0) + 0.5) /
                ((this.#frequency.get(word) ?? 0) + 0.5),
          ),
        })),
    );
    const phrase = query.trim().toLowerCase().replace(/\s+/g, " ");

    const best = new Map<Page, { indexed: Indexed; score: number }>();
    for (const indexed of this.#sections) {
      let score = 0;
      let matched = 0;
      for (const options of expansions) {
        let termScore = 0;
        for (const { word, weight, idf } of options) {
          const count = indexed.counts.get(word) ?? 0;
          const norm =
            1.2 * (0.25 + (0.75 * indexed.length) / this.#averageLength);
          const body = count > 0 ? (idf * (count * 2.2)) / (count + norm) : 0;
          const title = indexed.title.has(word) ? TITLE_WEIGHT * idf : 0;
          const heading = indexed.heading.has(word) ? HEADING_WEIGHT * idf : 0;
          termScore = Math.max(termScore, weight * (body + title + heading));
        }
        if (termScore > 0) matched++;
        score += termScore;
      }
      if (score === 0) continue;
      score *= 0.5 + (0.5 * matched) / wanted.length;
      if (phrase.includes(" ") && indexed.lower.includes(phrase)) score *= 1.5;
      const previous = best.get(indexed.page);
      if (!previous || score > previous.score) {
        best.set(indexed.page, { indexed, score });
      }
    }

    return [...best.values()]
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(({ indexed, score }) => ({
        page: indexed.page,
        section: indexed.section,
        score,
        snippet: snippet(indexed.section.text, query),
      }));
  }

  /**
   * The page tree from `llms.txt`, for the whole site or one top-level
   * folder: the first path segment after `base`, such as `company` or
   * `scheduler`.
   */
  list(folder?: string): string {
    const lines = this.index.replace(/\r\n?/g, "\n").split("\n");
    const blocks: string[][] = [];
    for (const line of lines) {
      if (line.startsWith("- ")) blocks.push([line]);
      else if (blocks.length > 0 && line.trim()) blocks.at(-1)?.push(line);
    }
    const chosen = folder
      ? blocks.filter((block) => {
          const [link] = linkPaths(block.join("\n"));
          if (!link) return false;
          const rest = link.startsWith(`${this.base}/`)
            ? link.slice(this.base.length)
            : link;
          return rest.split("/")[1] === folder;
        })
      : blocks;
    return chosen.map((block) => block.join("\n")).join("\n");
  }
}

/** About two hundred characters of the section around the first query word. */
function snippet(text: string, query: string): string {
  const flat = withoutLinkTargets(
    text
      .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
        String.fromCodePoint(Number.parseInt(hex, 16)),
      )
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
      .replace(/&amp;/g, "&")
      .replace(/<[^<>]+>/g, " ")
      .replace(/[|*_`]+/g, " "),
  )
    .replace(/[[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const lower = flat.toLowerCase();
  const words = (query.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter(
    (word) => word.length > 2 && !STOP_WORDS.has(word),
  );
  const positions = words
    .map((word) => lower.indexOf(stem(word)))
    .filter((index) => index >= 0);
  const at = positions.length > 0 ? Math.min(...positions) : 0;
  let start = Math.max(0, at - 60);
  let end = Math.min(flat.length, start + 220);
  if (start > 0) start = flat.indexOf(" ", start) + 1 || start;
  if (end < flat.length) end = flat.lastIndexOf(" ", end) || end;
  return `${start > 0 ? "…" : ""}${flat.slice(start, end)}${end < flat.length ? "…" : ""}`;
}

/**
 * Builds the docs from `llms.txt` and the pages' markdown files. A page the
 * site shows at several addresses with the same text is kept once, and
 * answers at every address.
 */
export function buildDocs(
  index: string,
  raws: string[],
  options: DocsOptions = {},
): Docs {
  const descriptions = new Map<string, string>();
  // Each llms.txt line reads "- [Title](/path): description".
  for (const line of index.split("\n")) {
    const [link] = links(line);
    if (!link) continue;
    const [open, close] = link;
    const path = line.slice(open + 2, close);
    if (path.startsWith("/") && line.startsWith(": ", close + 1)) {
      descriptions.set(path, line.slice(close + 3).trim());
    }
  }
  const parsed = raws
    .map((raw) => parsePage(raw, descriptions))
    .filter((page): page is Page => page !== null)
    .sort((a, b) => a.path.localeCompare(b.path));
  const pages: Page[] = [];
  const seen = new Map<string, Page>();
  for (const page of parsed) {
    const key = `${page.title}\n${page.markdown}`;
    const first = seen.get(key);
    if (first) first.also.push(page.path);
    else {
      seen.set(key, page);
      pages.push(page);
    }
  }
  return new Docs(index, pages, options);
}

export interface LoadOptions extends DocsOptions {
  /** how many page files to read at once; default 6 */
  concurrency?: number;
}

/**
 * Reads `llms.txt`, then the markdown file of every page it lists, through
 * `read` (a fetch from the live site, from a Worker's static assets, or from
 * a build folder). A page whose file cannot be read is left out.
 */
export async function loadDocs(
  read: (path: string) => Promise<string>,
  options: LoadOptions = {},
): Promise<Docs> {
  const { concurrency = 6, ...docsOptions } = options;
  const index = await read("/llms.txt");
  const paths = pagePaths(index);
  const raws: string[] = [];
  for (let i = 0; i < paths.length; i += concurrency) {
    raws.push(
      ...(await Promise.all(
        paths
          .slice(i, i + concurrency)
          .map((path) => read(contentPath(path)).catch(() => "")),
      )),
    );
  }
  return buildDocs(index, raws, docsOptions);
}
