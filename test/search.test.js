import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, RESUME_ITEMS } from "../data/resumeData.js";
import {
  parseCategories,
  parseSearchParams,
  queryResumeItems
} from "../lib/searchService.js";
import { createAppServer } from "../server.js";

describe("searchService unit tests", () => {
  it("parses comma-separated and repeated category parameters", () => {
    assert.deepEqual(parseCategories("Projects, Frontend"), ["Projects", "Frontend"]);
    assert.deepEqual(
      parseCategories(["projects", "BACKEND & APIS,projects", "all", ""]),
      ["Projects", "Backend & APIs"]
    );
  });

  it("normalizes invalid page and limit defaults safely", () => {
    const parsed = parseSearchParams({
      search: "  react  ",
      category: "Frontend",
      page: "-3",
      limit: "999"
    });
    assert.equal(parsed.search, "react");
    assert.deepEqual(parsed.categories, ["Frontend"]);
    assert.equal(parsed.page, 1);
    assert.equal(parsed.limit, 50);
  });

  it("returns paginated results and accurate facets with default params", () => {
    const res = queryResumeItems({}, RESUME_ITEMS);
    assert.equal(res.items.length, 6);
    assert.equal(res.pagination.page, 1);
    assert.equal(res.pagination.limit, 6);
    assert.equal(res.pagination.totalItems, RESUME_ITEMS.length);
    assert.equal(res.pagination.totalPages, Math.ceil(RESUME_ITEMS.length / 6));
    assert.equal(res.pagination.hasPrevPage, false);
    assert.equal(res.pagination.hasNextPage, true);
    assert.equal(res.facets.categories.length, CATEGORIES.length);
  });

  it("filters by multi-word search across fields and ranks title matches higher", () => {
    const res = queryResumeItems({ search: "live query filter" }, RESUME_ITEMS);
    assert.ok(res.items.length >= 1);
    assert.equal(res.items[0].id, "proj-live-query-filter");
  });

  it("filters across multiple selected categories with OR semantics", () => {
    const res = queryResumeItems(
      { category: ["Frontend", "Databases & Cloud"], limit: 50 },
      RESUME_ITEMS
    );
    assert.equal(res.pagination.totalItems, 8);
    assert.ok(
      res.items.every(
        (item) => item.category === "Frontend" || item.category === "Databases & Cloud"
      )
    );
  });

  it("combines search, multi-category, and pagination accurately", () => {
    const page1 = queryResumeItems(
      { search: "api", category: "Projects,Backend & APIs", page: 1, limit: 2 },
      RESUME_ITEMS
    );
    const page2 = queryResumeItems(
      { search: "api", category: "Projects,Backend & APIs", page: 2, limit: 2 },
      RESUME_ITEMS
    );
    assert.ok(page1.pagination.totalItems >= 3);
    assert.equal(page1.items.length, 2);
    assert.ok(page2.items.length >= 1);
    assert.notEqual(page1.items[0].id, page2.items[0].id);
  });

  it("handles zero results and out-of-range pages cleanly", () => {
    const empty = queryResumeItems({ search: "nonexistent_xyz_token_123" }, RESUME_ITEMS);
    assert.equal(empty.items.length, 0);
    assert.equal(empty.pagination.totalItems, 0);
    assert.equal(empty.pagination.totalPages, 0);
    assert.equal(empty.pagination.hasNextPage, false);

    const outOfRange = queryResumeItems({ page: 99, limit: 6 }, RESUME_ITEMS);
    assert.equal(outOfRange.items.length, 0);
    assert.equal(outOfRange.pagination.hasNextPage, false);
    assert.equal(outOfRange.pagination.hasPrevPage, true);
  });
});

describe("HTTP API integration tests", () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createAppServer();
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it("GET /api/health returns service status", async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
    assert.equal(body.totalItems, RESUME_ITEMS.length);
  });

  it("GET /api/profile returns resume profile and categories", async () => {
    const res = await fetch(`${baseUrl}/api/profile`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.profile.name);
    assert.deepEqual(body.categories, CATEGORIES);
  });

  it("GET /api/search supports search, multi-category, page, and limit", async () => {
    const url = `${baseUrl}/api/search?search=node&category=Projects&category=Backend%20%26%20APIs&page=1&limit=2`;
    const res = await fetch(url);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.query.search, "node");
    assert.deepEqual(body.query.categories, ["Projects", "Backend & APIs"]);
    assert.equal(body.pagination.page, 1);
    assert.equal(body.pagination.limit, 2);
    assert.ok(body.items.length <= 2 && body.items.length > 0);
  });

  it("GET /api/unknown returns 404", async () => {
    const res = await fetch(`${baseUrl}/api/unknown`);
    assert.equal(res.status, 404);
  });

  it("GET / serves index.html with security headers", async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/html/);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    const html = await res.text();
    assert.match(html, /Live Query Filter System/);
  });
});
