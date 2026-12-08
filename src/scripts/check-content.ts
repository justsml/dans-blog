import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import {
  getCanonicalTag,
  getPreferredCategory,
  getVisibilityWarnings,
  isEditorialCategory,
  isKebabCaseTag,
} from "../shared/editorialRules.ts";
import { ACTIVE_LOCALES, FUTURE_LOCALES, DEFAULT_LOCALE, isLocale } from "../shared/i18n.ts";
import { parsePostId } from "../shared/pathHelpers.ts";
import { findOrphanedPins, loadPins } from "./i18n/pins.ts";

const postsDir = join(process.cwd(), "src/content/posts");
const staticRoutes = new Set([
  "/",
  "/about/",
  "/challenges/",
  "/consulting/",
  "/contact/",
  "/open-source-journal/",
  "/rss.xml",
  "/rss.json",
  "/robots.txt",
]);

const assetRoutePrefixes = [
  "/apple-touch-icon",
  "/docs/",
  "/favicon",
  "/icons/",
  "/images/",
  "/js/",
  "/manifest.webmanifest",
  "/previews/",
  "/styles/",
];

type FrontmatterValue = string | boolean | string[] | number | undefined;

type PostFile = {
  path: string;
  relPath: string;
  dirName: string;
  slug: string;
  baseSlug: string;
  locale: string;
  isTranslation: boolean;
  directoryDate?: string;
  body: string;
  bodyLineOffset: number;
  frontmatter: Record<string, FrontmatterValue>;
};

type Finding = {
  level: "error" | "warning";
  file: string;
  message: string;
};

const findings: Finding[] = [];
const strict = process.argv.includes("--strict");
// These MDX components intentionally render Markdown children (quiz slots and code tabs).
const markdownChildComponents = new Set(["Challenge", "CodeTabs"]);
// Code blocks wrap to the rendered article column, not the repo's printWidth.
const CODE_BLOCK_MAX_WIDTH = 53;
const posts = readPosts();
const routeBySlug = new Map(posts.map((post) => [post.slug, `/${post.slug}/`]));
const knownPostRoutes = new Set(routeBySlug.values());

for (const post of posts) {
  checkLocalePlacement(post);
  checkTaxonomy(post);
  checkVisibility(post);
  checkDate(post);
  checkBodyHeadings(post);
  checkRelated(post);
  checkAbsoluteInternalLinks(post);
  checkMarkdownInsideJsx(post);
  checkCodeBlockWidth(post);
  checkPins(post);
}

for (const finding of findings) {
  const prefix = finding.level === "error" ? "ERROR" : "WARN";
  console.log(`${prefix} ${finding.file}: ${finding.message}`);
}

const errorCount = findings.filter((finding) => finding.level === "error").length;
const warningCount = findings.length - errorCount;

if (findings.length === 0) {
  console.log("Content check passed with no findings.");
} else {
  console.log(
    `Content check finished with ${errorCount} error(s) and ${warningCount} warning(s).`,
  );
}

process.exitCode = strict && errorCount > 0 ? 1 : 0;

function readPosts(): PostFile[] {
  return readdirSync(postsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => {
      const postFiles = [readPostFile(entry.name)];
      const translationFiles = readdirSync(join(postsDir, entry.name), {
        withFileTypes: true,
      })
        .filter((child) => child.isDirectory())
        .flatMap((child) => readPostFile(`${entry.name}/${child.name}`));

      return [...postFiles, ...translationFiles].flatMap((post) =>
        post == null ? [] : [post],
      );
    });
}

function readPostFile(postDir: string): PostFile | null {
  const mdxPath = join(postsDir, postDir, "index.mdx");
  const mdPath = join(postsDir, postDir, "index.md");
  const path = existsSync(mdxPath) ? mdxPath : existsSync(mdPath) ? mdPath : "";
  if (!path) return null;

  const source = readFileSync(path, "utf8");
  const { frontmatter, body, bodyLineOffset } = parseFrontmatter(source);
  const parsed = parsePostId(`${postDir}/index`);
  const dateMatch = parsed.baseDir.match(/^(\d{4}-\d{2}-\d{2})--(.+)$/);

  return {
    path,
    relPath: relative(process.cwd(), path),
    dirName: postDir,
    slug: parsed.routeSlug,
    baseSlug: parsed.baseSlug,
    locale: parsed.locale,
    isTranslation: parsed.isTranslation,
    directoryDate: dateMatch?.[1],
    body,
    bodyLineOffset,
    frontmatter,
  };
}

function parseFrontmatter(source: string) {
  if (!source.startsWith("---"))
    return { frontmatter: {}, body: source, bodyLineOffset: 0 };

  const endIndex = source.indexOf("\n---", 3);
  if (endIndex === -1)
    return { frontmatter: {}, body: source, bodyLineOffset: 0 };

  const raw = source.slice(3, endIndex).trim();
  const body = source.slice(endIndex + 4);
  // Lines consumed by the frontmatter, so checks can report file line numbers.
  const bodyLineOffset = source.slice(0, endIndex + 4).split(/\r?\n/).length - 1;
  const frontmatter: Record<string, FrontmatterValue> = {};

  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.*)$/);
    if (!match) continue;

    const [, key, rawValue] = match;
    const value = rawValue.trim();

    if (value === "true") frontmatter[key] = true;
    else if (value === "false") frontmatter[key] = false;
    else if (/^\d+(\.\d+)?$/.test(value)) frontmatter[key] = Number(value);
    else if (value.startsWith("[") && value.endsWith("]")) {
      frontmatter[key] = value
        .slice(1, -1)
        .split(",")
        .map((item) => stripQuotes(item.trim()))
        .filter(Boolean);
    } else {
      frontmatter[key] = stripQuotes(value);
    }
  }

  return { frontmatter, body, bodyLineOffset };
}

function stripQuotes(value: string) {
  return value.replace(/^["']|["']$/g, "");
}

function checkLocalePlacement(post: PostFile) {
  if (post.dirName.includes("/") && post.locale === DEFAULT_LOCALE) {
    const folder = post.dirName.split("/").at(-1);
    add("error", post, `nested post folder "${folder}" is not a supported locale`);
    return;
  }

  if (post.locale === DEFAULT_LOCALE) return;

  if (!isLocale(post.locale)) {
    add("error", post, `translation folder "${post.locale}" is not a supported locale`);
  }

  if (FUTURE_LOCALES.includes(post.locale as (typeof FUTURE_LOCALES)[number])) {
    add("warning", post, `locale "${post.locale}" is reserved for later rollout`);
  }

  if (
    !ACTIVE_LOCALES.includes(post.locale as (typeof ACTIVE_LOCALES)[number]) &&
    !FUTURE_LOCALES.includes(post.locale as (typeof FUTURE_LOCALES)[number])
  ) {
    add("error", post, `locale "${post.locale}" is not active or reserved`);
  }
}

function checkTaxonomy(post: PostFile) {
  if (post.isTranslation && !post.frontmatter.category) return;

  const category = stringValue(post.frontmatter.category);
  if (!category) {
    add("warning", post, "missing category frontmatter");
    return;
  }

  const preferredCategory = getPreferredCategory(category);
  if (preferredCategory && category !== preferredCategory) {
    add("warning", post, `category "${category}" should be "${preferredCategory}"`);
  } else if (!isEditorialCategory(category)) {
    add("warning", post, `category "${category}" is outside the controlled taxonomy`);
  }

  const tags = arrayValue(post.frontmatter.tags);
  for (const tag of tags) {
    const canonicalTag = getCanonicalTag(tag);
    if (canonicalTag) {
      add("warning", post, `tag "${tag}" should be "${canonicalTag}"`);
    } else if (!isKebabCaseTag(tag)) {
      add("warning", post, `tag "${tag}" should be lowercase kebab-case`);
    }
  }
}

function checkVisibility(post: PostFile) {
  for (const warning of getVisibilityWarnings(post.frontmatter)) {
    add("warning", post, warning);
  }
}

function checkDate(post: PostFile) {
  if (post.isTranslation && !post.frontmatter.date) return;

  const frontmatterDate = stringValue(post.frontmatter.date);
  if (!frontmatterDate) {
    add("warning", post, "missing date frontmatter");
    return;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(frontmatterDate)) {
    add("warning", post, `date "${frontmatterDate}" should use YYYY-MM-DD`);
  }

  if (post.directoryDate && post.directoryDate !== frontmatterDate) {
    add(
      "warning",
      post,
      `directory date ${post.directoryDate} differs from frontmatter date ${frontmatterDate}`,
    );
  }

  const modified = stringValue(post.frontmatter.modified);
  if (modified && !isValidIsoDate(modified)) {
    add("error", post, `modified "${modified}" is not a valid YYYY-MM-DD date`);
  }
}

function checkBodyHeadings(post: PostFile) {
  const body = stripMdxComments(stripFencedMarkdown(post.body));
  const lines = body.split(/\r?\n/);
  const markdownH1 = lines.findIndex((line) => /^#\s+\S/.test(line.trim()));
  if (markdownH1 >= 0) {
    add(
      "warning",
      post,
      `body starts or contains an H1 near line ${markdownH1 + 1}; use ## under the layout title`,
    );
  }

  const htmlH1 = lines.findIndex((line) => /<h1\b/i.test(line));
  if (htmlH1 >= 0) {
    add(
      "warning",
      post,
      `raw <h1> appears near line ${htmlH1 + 1}; use ## under the layout title`,
    );
  }
}

function checkRelated(post: PostFile) {
  const related = arrayValue(post.frontmatter.related);
  const seen = new Set<string>();

  for (const slug of related) {
    if (slug === post.slug) {
      add("error", post, "related includes the current post slug");
    } else if (seen.has(slug)) {
      add("error", post, `related includes duplicate slug "${slug}"`);
    } else if (!routeBySlug.has(slug)) {
      add("error", post, `related slug "${slug}" does not match a post`);
    }
    seen.add(slug);
  }
}

/** Pinned adaptations must parse and still point at text in the English source. */
function checkPins(post: PostFile) {
  if (post.isTranslation) return;
  try {
    const source = readFileSync(post.path, "utf8");
    for (const pin of findOrphanedPins(loadPins(post.path), source)) {
      add("warning", post, `i18n-pins.json pins text that is no longer in the post: ${JSON.stringify(pin.source)}`);
    }
  } catch (error) {
    add("error", post, error instanceof Error ? error.message : String(error));
  }
}

function checkAbsoluteInternalLinks(post: PostFile) {
  const body = stripFencedMarkdown(post.body);
  const links = [
    ...body.matchAll(/\[[^\]]+\]\((\/[^)#?\s]+)(?:[)#?][^)]*)?\)/g),
    ...body.matchAll(/\bhref=["'](\/[^"'#?\s]+)(?:[#?][^"']*)?["']/g),
  ].map((match) => normalizeRoute(match[1]));

  for (const link of links) {
    if (isAllowedAbsoluteRoute(link)) continue;
    if (!knownPostRoutes.has(link) && !staticRoutes.has(link)) {
      add("warning", post, `absolute internal link "${link}" does not match a known route`);
    }
  }
}

function checkMarkdownInsideJsx(post: PostFile) {
  // Blank comments but keep their newlines, so line numbers still match the file.
  const lines = post.body
    .replace(/\{\/\*[\s\S]*?\*\/}/g, (comment) => comment.replace(/[^\n]/g, ""))
    .split(/\r?\n/);
  const jsxStack: string[] = [];
  let componentStartLine = 0;
  let firstComponentStartLine = 0;
  const matches: number[] = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();
    const openingComponent = trimmed.match(/^<([A-Z][\w.:]*)(\s|>|$)/);

    if (
      openingComponent != null &&
      !trimmed.includes("</") &&
      !/\/\>\s*$/.test(trimmed)
    ) {
      jsxStack.push(openingComponent[1]);
      componentStartLine = index + 1 + post.bodyLineOffset;
      firstComponentStartLine ||= componentStartLine;
    }

    if (
      jsxStack.length > 0 &&
      !jsxStack.some((component) => markdownChildComponents.has(component)) &&
      !trimmed.startsWith("{") &&
      /^(#{1,6}\s|\*\*[^*]+\*\*|_[^_]+_|\[[^\]]+\]\([^)]+\)|`[^`]+`)/.test(trimmed)
    ) {
      matches.push(index + 1 + post.bodyLineOffset);
    }

    if (jsxStack.length > 0 && /^<\/[A-Z][\w.:]*>/.test(trimmed)) {
      jsxStack.pop();
    }
  }

  if (matches.length > 0) {
    add(
      "warning",
      post,
      `markdown syntax appears inside JSX children ${matches.length} time(s); first near line ${matches[0]} (component starts near line ${firstComponentStartLine})`,
    );
  }
}

// Fenced code in posts wraps narrower than source files do: the constraint is
// the rendered article column, not .prettierrc. Some lines genuinely cannot be
// wrapped (compound CSS selectors, long URLs), so this warns rather than errors.
function checkCodeBlockWidth(post: PostFile) {
  // Translations copy code blocks verbatim from their source post, so the fix
  // always belongs upstream. Reporting both would be ~10x noise for one edit.
  if (post.isTranslation) return;

  const lines = post.body.split(/\r?\n/);
  const overflows: number[] = [];
  let fence = "";

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const fenceMatch = line.match(/^\s*(```+|~~~+)/);

    if (fenceMatch != null) {
      const marker = fenceMatch[1];
      if (fence === "") fence = marker;
      else if (marker.startsWith(fence[0]) && marker.length >= fence.length)
        fence = "";
      continue;
    }

    if (
      fence !== "" &&
      line.length > CODE_BLOCK_MAX_WIDTH &&
      isWrappable(line)
    ) {
      overflows.push(index + 1 + post.bodyLineOffset);
    }
  }

  if (overflows.length > 0) {
    const shown = overflows.slice(0, 5).join(", ");
    const rest =
      overflows.length > 5 ? ` and ${overflows.length - 5} more` : "";
    add(
      "warning",
      post,
      `code block line(s) exceed ${CODE_BLOCK_MAX_WIDTH} columns at line ${shown}${rest}; wrap them unless the line cannot be broken`,
    );
  }
}

// A line can only be wrapped if breaking at whitespace would actually help.
// URLs, compound CSS selectors, base64 and long identifiers are single tokens
// wider than the budget, so flagging them would demand an impossible edit.
function isWrappable(line: string) {
  const indent = line.length - line.trimStart().length;
  const longestToken = line
    .trim()
    .split(/\s+/)
    .reduce((widest, token) => Math.max(widest, token.length), 0);
  return indent + longestToken <= CODE_BLOCK_MAX_WIDTH;
}

function normalizeRoute(route: string) {
  if (route === "/") return route;
  return route.endsWith("/") || route.includes(".") ? route : `${route}/`;
}

function isAllowedAbsoluteRoute(route: string) {
  return assetRoutePrefixes.some((prefix) => route.startsWith(prefix));
}

function stripFencedMarkdown(body: string) {
  return body.replace(/(```|~~~)[\s\S]*?\1/g, "");
}

function stripMdxComments(body: string) {
  return body.replace(/\{\/\*[\s\S]*?\*\/}/g, "");
}

function isValidIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function stringValue(value: FrontmatterValue) {
  return typeof value === "string" ? value : undefined;
}

function arrayValue(value: FrontmatterValue) {
  return Array.isArray(value) ? value : [];
}

function add(level: Finding["level"], post: PostFile, message: string) {
  findings.push({ level, file: post.relPath, message });
}
