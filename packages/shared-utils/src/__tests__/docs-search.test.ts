import { describe, expect, it } from "vitest";
import {
  buildDocs,
  contentPath,
  type Docs,
  loadDocs,
  normalizePath,
  pagePaths,
  terms,
} from "../docs-search";

// A small site in the shape Fumadocs publishes: llms.txt plus one markdown
// file per page whose first line is "# Title (/path)".
const ROOT_INDEX = `# Docs

- Company: Policies for everyone
  - [Company](/company): Policies, access and systems for everyone.
  - Policies
    - [Expense reimbursement](/company/policies/expense-reimbursement): How to get paid back for business expenses.
    - [Approval policy](/company/policies/approval-policy): Who approves spending and commitments.
- Capital: Advisory
  - [Capital](/capital): Procedures for Capital.
  - Onboarding
    - [Send an intake form](/capital/onboarding/send-an-intake-form): Send a new client their intake form.
    - [Custodian transfers](/capital/onboarding/custodian-transfers): Moving client accounts to a new custodian.
- Services: Business management
  - [Services](/services): Procedures for Services.
    - [Send an intake form](/services/onboarding/send-an-intake-form): Send a new client their intake form.
`;

const INTAKE = (path: string) => `# Send an intake form (${path})

Open the intake tool and send the form to the client's email.

## After they submit [#after-they-submit]

The documents land in Box.`;

const ROOT_FILES: Record<string, string> = {
  "/llms.txt": ROOT_INDEX,
  "/llms.mdx/company/content.md": `# Company (/company)

Everything for everyone at the company.`,
  "/llms.mdx/company/policies/expense-reimbursement/content.md": `# Expense reimbursement (/company/policies/expense-reimbursement)

Submit expenses within 30 days.



## Receipts [#receipts]

Keep every receipt. A lost receipt needs a written note &#x2A;signed&#x2A; by you.

\`\`\`text
# not a heading
\`\`\`

## How to submit [#how-to-submit]

Use the expense tool.`,
  "/llms.mdx/company/policies/approval-policy/content.md": `# Approval policy (/company/policies/approval-policy)

## Who approves [#who-approves]

The managing partner approves spending over $5,000.`,
  "/llms.mdx/capital/content.md": `# Capital (/capital)

Procedures for the advisory team.`,
  "/llms.mdx/capital/onboarding/send-an-intake-form/content.md": INTAKE(
    "/capital/onboarding/send-an-intake-form",
  ),
  "/llms.mdx/capital/onboarding/custodian-transfers/content.md": `# Custodian transfers (/capital/onboarding/custodian-transfers)

Fill in the custodian transfer form and send it to the new custodian.`,
  "/llms.mdx/services/content.md": `# Services (/services)

Procedures for the business management team.`,
  "/llms.mdx/services/onboarding/send-an-intake-form/content.md": INTAKE(
    "/services/onboarding/send-an-intake-form",
  ),
};

const DOCS_INDEX = `# Docs

- [Welcome](/docs): How to use this site.
- Scheduler
  - [Scheduler](/docs/scheduler): The scheduler for cohort companies.
  - [Command line](/docs/scheduler/cli): Run the scheduler from a terminal.
- [Glossary](/docs/glossary): Words this site uses.
`;

const DOCS_FILES: Record<string, string> = {
  "/llms.txt": DOCS_INDEX,
  "/llms.mdx/docs/content.md": `# Welcome (/docs)

Sign in with your Microsoft account.`,
  "/llms.mdx/docs/scheduler/content.md": `# Scheduler (/docs/scheduler)

Book office hours with cohort companies.`,
  "/llms.mdx/docs/scheduler/cli/content.md": `# Command line (/docs/scheduler/cli)

## Install [#install]

Install the command line tool, then sign in.`,
  "/llms.mdx/docs/glossary/content.md": `# Glossary (/docs/glossary)

A cohort company is a company in the current program.`,
};

function reader(files: Record<string, string>, reads: string[] = []) {
  return async (path: string) => {
    reads.push(path);
    const file = files[path];
    if (file === undefined) throw new Error(`${path}: 404`);
    return file;
  };
}

const rootDocs: Docs = await loadDocs(reader(ROOT_FILES));
const docsDocs: Docs = await loadDocs(reader(DOCS_FILES), { base: "/docs" });

describe("loadDocs", () => {
  it("loads every page llms.txt lists, with its description", () => {
    for (const docs of [rootDocs, docsDocs]) {
      for (const path of pagePaths(docs.index)) {
        const page = docs.page(path);
        expect(page, path).toBeDefined();
        expect(page?.description, path).not.toBe("");
      }
    }
  });

  it("reads a few files at a time and leaves out a page it cannot read", async () => {
    const reads: string[] = [];
    const files = {
      ...DOCS_FILES,
      "/llms.txt": `${DOCS_INDEX}- [Gone](/docs/gone): Not built.\n`,
    };
    const docs = await loadDocs(reader(files, reads), {
      base: "/docs",
      concurrency: 2,
    });
    expect(reads[0]).toBe("/llms.txt");
    expect(reads).toContain("/llms.mdx/docs/gone/content.md");
    expect(docs.pages).toHaveLength(4);
    expect(docs.page("/docs/gone")).toBeUndefined();
  });
});

describe("pages", () => {
  it("turns headings into sections with anchors, but not fenced lines", () => {
    const page = rootDocs.page("/company/policies/expense-reimbursement");
    expect(
      page?.sections.map(({ heading, anchor }) => [heading, anchor]),
    ).toEqual([
      ["", ""],
      ["Receipts", "receipts"],
      ["How to submit", "how-to-submit"],
    ]);
    expect(page?.markdown).toMatch(/^## Receipts$/m);
    expect(page?.markdown).not.toMatch(/\[#receipts\]/);
    expect(page?.markdown).not.toMatch(/\n{3,}/);
    expect(page?.markdown).toMatch(/# not a heading/);
  });

  it("keeps a page shown at two addresses once, answering at both", () => {
    const capital = rootDocs.page("/capital/onboarding/send-an-intake-form");
    const services = rootDocs.page("/services/onboarding/send-an-intake-form");
    expect(capital).toBeDefined();
    expect(capital).toBe(services);
    expect(capital?.also).toEqual(["/services/onboarding/send-an-intake-form"]);
    const hits = rootDocs.search("send intake form", 10);
    expect(
      hits.filter(({ page }) => page.title === "Send an intake form"),
    ).toHaveLength(1);
  });

  it("ignores a file without a title line", () => {
    const docs = buildDocs(DOCS_INDEX, ["no title here", ""]);
    expect(docs.pages).toEqual([]);
  });
});

describe("normalizePath", () => {
  it("finds a root-level page from slugs, links and markdown addresses", () => {
    const path = "/company/policies/approval-policy";
    for (const input of [
      path,
      `${path}/`,
      "company/policies/approval-policy",
      `https://docs.example.com${path}#who-approves`,
      `https://docs.example.com${path}.md`,
      `/llms.mdx${path}/content.md`,
    ]) {
      expect(normalizePath(input), input).toBe(path);
      expect(rootDocs.page(input)?.path, input).toBe(path);
    }
    expect(normalizePath("https://docs.example.com/")).toBe("/");
  });

  it("adds the base to a path outside it", () => {
    const path = "/docs/scheduler/cli";
    for (const input of [
      path,
      "/scheduler/cli",
      "scheduler/cli/",
      `https://docs.example.com${path}?x=1`,
      `${path}.md`,
      contentPath(path),
    ]) {
      expect(normalizePath(input, "/docs"), input).toBe(path);
      expect(docsDocs.page(input)?.path, input).toBe(path);
    }
    expect(normalizePath("/", "/docs")).toBe("/docs");
    expect(normalizePath("https://docs.example.com/docs/", "/docs")).toBe(
      "/docs",
    );
    expect(normalizePath("/docsx", "/docs")).toBe("/docs/docsx");
  });

  it("builds markdown file addresses", () => {
    expect(contentPath("/")).toBe("/llms.mdx/content.md");
    expect(contentPath("/docs/glossary")).toBe(
      "/llms.mdx/docs/glossary/content.md",
    );
  });
});

describe("search", () => {
  it("matches word forms", () => {
    expect(terms("Receipts")).toEqual(terms("receipt"));
    expect(terms("approved")).toEqual(terms("approve"));
    expect(terms("policies")).toEqual(terms("policy"));
    expect(terms("how do I submit")).toEqual(terms("submit"));
    expect(terms("Café")).toEqual(["cafe"]);
  });

  it("ranks the page about the topic first", () => {
    const [first] = rootDocs.search("lost receipt");
    expect(first.page.title).toBe("Expense reimbursement");
    expect(first.section.anchor).toBe("receipts");
    expect(first.snippet).toMatch(/receipt/);
    expect(first.snippet).not.toMatch(/&#x2A;/);
    expect(rootDocs.search("who approves spending")[0].page.title).toBe(
      "Approval policy",
    );
    expect(rootDocs.search("custodian transfer form")[0].page.path).toBe(
      "/capital/onboarding/custodian-transfers",
    );
    expect(docsDocs.search("cohort company")[0].page.path).toBe(
      "/docs/glossary",
    );
  });

  it("returns each page once, honors the limit, and skips stop words", () => {
    const hits = rootDocs.search("procedures", 2);
    expect(hits.length).toBeLessThanOrEqual(2);
    expect(new Set(hits.map(({ page }) => page.path)).size).toBe(hits.length);
    expect(rootDocs.search("the and of")).toEqual([]);
  });
});

describe("hostile input", () => {
  it("stays fast on long runs that slow a backtracking pattern", () => {
    const runs = [
      "](/".repeat(50_000),
      "[".repeat(50_000),
      "[\\".repeat(50_000),
      `/docs${"/".repeat(50_000)}x`,
      "<".repeat(50_000),
    ];
    const started = performance.now();
    for (const run of runs) {
      normalizePath(run, "/docs");
      pagePaths(run);
      const docs = buildDocs(run, [`# Hostile (/docs/hostile)\n\n${run}`], {
        base: "/docs",
      });
      docs.search("hostile docs");
      docs.list("docs");
    }
    expect(performance.now() - started).toBeLessThan(2_000);
  });

  it("reads links the way the patterns did", () => {
    expect(
      pagePaths("- [A](/a): one\n- [B](https://x.test): two\n- [C](/c)"),
    ).toEqual(["/a", "/c"]);
    const docs = buildDocs("- [A](/a): The first page.\n- [B](/b):no space", [
      "# A (/a)\n\nSee [B](/b) and [the site](https://x.test).",
      "# B (/b)\n\nB text.",
    ]);
    expect(docs.page("/a")?.description).toBe("The first page.");
    expect(docs.page("/b")?.description).toBe("");
    expect(docs.search("site")[0].snippet).toBe("See B and the site.");
    expect(docs.search("x.test")).toEqual([]);
  });
});

describe("list", () => {
  it("narrows to one top-level folder", () => {
    const capital = rootDocs.list("capital");
    expect(capital).toMatch(/^- Capital/);
    expect(capital).not.toMatch(/^- Company/m);
    expect(rootDocs.list()).toMatch(/\]\(\/company/);
  });

  it("reads the folder after the base", () => {
    const scheduler = docsDocs.list("scheduler");
    expect(scheduler).toMatch(/^- Scheduler/);
    expect(scheduler).toMatch(/\(\/docs\/scheduler\/cli\)/);
    expect(scheduler).not.toMatch(/Glossary/);
    expect(docsDocs.list("glossary")).toMatch(/^- \[Glossary\]/);
  });
});
