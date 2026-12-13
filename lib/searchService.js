import { CATEGORIES, RESUME_ITEMS } from "../data/resumeData.js";

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 6;
const MAX_LIMIT = 50;

const CANONICAL_CATEGORY_MAP = new Map(
  CATEGORIES.map((category) => [category.toLowerCase(), category])
);

/**
 * Parses category parameters from comma-separated strings or arrays.
 * Ignores empty values and "all" sentinel values, returning deduplicated canonical names.
 */
export function parseCategories(rawCategory) {
  const values = Array.isArray(rawCategory) ? rawCategory : [rawCategory];
  const seen = new Set();
  const parsed = [];

  for (const entry of values) {
    if (typeof entry !== "string") continue;
    for (const part of entry.split(",")) {
      const trimmed = part.trim();
      if (!trimmed || trimmed.toLowerCase() === "all") continue;
      const canonical = CANONICAL_CATEGORY_MAP.get(trimmed.toLowerCase()) ?? trimmed;
      const key = canonical.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        parsed.push(canonical);
      }
    }
  }

  return parsed;
}

/**
 * Parses positive integer query params with fallback and optional max bound.
 */
function parsePositiveInt(value, fallback, max = Number.MAX_SAFE_INTEGER) {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }
  const num = Number.parseInt(String(value), 10);
  if (!Number.isFinite(num) || num < 1) {
    return fallback;
  }
  return Math.min(num, max);
}

/**
 * Normalizes URLSearchParams or plain query objects into typed search options.
 */
export function parseSearchParams(input) {
  if (input instanceof URLSearchParams) {
    const categories = input.getAll("category");
    return {
      search: (input.get("search") ?? "").trim(),
      categories: parseCategories(categories),
      page: parsePositiveInt(input.get("page"), DEFAULT_PAGE),
      limit: parsePositiveInt(input.get("limit"), DEFAULT_LIMIT, MAX_LIMIT),
      delayMs: parsePositiveInt(input.get("delay"), 0, 1500)
    };
  }

  const obj = input && typeof input === "object" ? input : {};
  return {
    search: typeof obj.search === "string" ? obj.search.trim() : "",
    categories: parseCategories(obj.category ?? obj.categories ?? []),
    page: parsePositiveInt(obj.page, DEFAULT_PAGE),
    limit: parsePositiveInt(obj.limit, DEFAULT_LIMIT, MAX_LIMIT),
    delayMs: parsePositiveInt(obj.delay, 0, 1500)
  };
}

/**
 * Computes a relevance score for an item against whitespace-separated search tokens.
 * Every token must appear in at least one searchable field (AND semantics).
 * Returns 0 if the item does not match.
 */
function scoreItem(item, tokens) {
  if (tokens.length === 0) return 1;

  const title = item.title.toLowerCase();
  const subtitle = (item.subtitle ?? "").toLowerCase();
  const category = item.category.toLowerCase();
  const summary = (item.summary ?? "").toLowerCase();
  const description = (item.description ?? "").toLowerCase();
  const tags = (item.tags ?? []).map((t) => t.toLowerCase());
  const tagsJoined = tags.join(" ");
  const highlights = (item.highlights ?? []).join(" ").toLowerCase();

  const haystack = `${title} ${subtitle} ${category} ${tagsJoined} ${summary} ${description} ${highlights}`;

  for (const token of tokens) {
    if (!haystack.includes(token)) {
      return 0;
    }
  }

  let score = 1;
  for (const token of tokens) {
    if (title === token) score += 20;
    else if (title.includes(token)) score += 10;

    if (tags.some((tag) => tag === token)) score += 8;
    else if (tagsJoined.includes(token)) score += 5;

    if (subtitle.includes(token)) score += 4;
    if (category.includes(token)) score += 3;
    if (summary.includes(token)) score += 2;
    if (description.includes(token) || highlights.includes(token)) score += 1;
  }

  return score;
}

/**
 * Executes search, multi-category filtering, facet aggregation, and pagination.
 */
export function queryResumeItems(rawParams, dataset = RESUME_ITEMS) {
  const startedAt = performance.now();
  const query = parseSearchParams(rawParams);
  const tokens = query.search
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  // 1. Apply search filter + relevance scoring
  const searchMatched = [];
  for (const item of dataset) {
    const score = scoreItem(item, tokens);
    if (score > 0) {
      searchMatched.push({ item, score });
    }
  }

  if (tokens.length > 0) {
    searchMatched.sort((a, b) => b.score - a.score);
  }

  // 2. Compute category facets against the search-filtered set
  const totalByCategory = new Map(CATEGORIES.map((c) => [c, 0]));
  for (const item of dataset) {
    totalByCategory.set(item.category, (totalByCategory.get(item.category) ?? 0) + 1);
  }

  const matchedByCategory = new Map(CATEGORIES.map((c) => [c, 0]));
  for (const { item } of searchMatched) {
    matchedByCategory.set(item.category, (matchedByCategory.get(item.category) ?? 0) + 1);
  }

  const categoryFacets = CATEGORIES.map((name) => ({
    name,
    count: matchedByCategory.get(name) ?? 0,
    totalCount: totalByCategory.get(name) ?? 0
  }));

  // 3. Apply multi-category filter (OR across selected categories)
  const selectedKeys = new Set(query.categories.map((c) => c.toLowerCase()));
  const filtered = selectedKeys.size > 0
    ? searchMatched.filter(({ item }) => selectedKeys.has(item.category.toLowerCase()))
    : searchMatched;

  // 4. Paginate
  const totalItems = filtered.length;
  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / query.limit);
  const startIndex = (query.page - 1) * query.limit;
  const pagedItems = filtered
    .slice(startIndex, startIndex + query.limit)
    .map(({ item }) => item);

  const responseTimeMs = Number((performance.now() - startedAt).toFixed(2));

  return {
    items: pagedItems,
    pagination: {
      page: query.page,
      limit: query.limit,
      totalItems,
      totalPages,
      hasPrevPage: query.page > 1 && totalPages > 0,
      hasNextPage: totalPages > 0 && query.page < totalPages
    },
    facets: {
      categories: categoryFacets
    },
    query: {
      search: query.search,
      categories: query.categories,
      page: query.page,
      limit: query.limit
    },
    meta: {
      responseTimeMs,
      totalCatalogItems: dataset.length
    }
  };
}
