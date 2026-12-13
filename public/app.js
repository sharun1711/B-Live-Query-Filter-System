const DEBOUNCE_DELAY_MS = 350;

const CATEGORY_CLASS_MAP = {
  "projects": "cat-projects",
  "experience": "cat-experience",
  "frontend": "cat-frontend",
  "backend & apis": "cat-backend",
  "databases & cloud": "cat-databases",
  "certifications & education": "cat-certs"
};

function getCategoryClass(categoryName) {
  return CATEGORY_CLASS_MAP[(categoryName || "").toLowerCase()] || "cat-projects";
}

const state = {
  search: "",
  categories: [],
  page: 1,
  limit: 6,
  simulateDelay: false,
  keystrokes: 0,
  apiCalls: 0,
  lastLatencyMs: null,
  items: [],
  facets: [],
  pagination: {
    page: 1,
    limit: 6,
    totalItems: 0,
    totalPages: 0,
    hasPrevPage: false,
    hasNextPage: false
  },
  isLoading: false,
  error: null
};

let activeAbortController = null;
let lastFocusedElement = null;

const el = {
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  searchSpinner: document.getElementById("searchSpinner"),
  kbdHint: document.getElementById("kbdHint"),
  limitSelect: document.getElementById("limitSelect"),
  categoryCheckboxes: document.getElementById("categoryCheckboxes"),
  clearCategoriesBtn: document.getElementById("clearCategoriesBtn"),
  selectAllCategoriesBtn: document.getElementById("selectAllCategoriesBtn"),
  simulateDelayToggle: document.getElementById("simulateDelayToggle"),
  metricKeystrokes: document.getElementById("metricKeystrokes"),
  metricApiCalls: document.getElementById("metricApiCalls"),
  metricSaved: document.getElementById("metricSaved"),
  metricLatency: document.getElementById("metricLatency"),
  liveApiUrl: document.getElementById("liveApiUrl"),
  apiStatusBadge: document.getElementById("apiStatusBadge"),
  resultsCount: document.getElementById("resultsCount"),
  activeChips: document.getElementById("activeChips"),
  resultsGrid: document.getElementById("resultsGrid"),
  paginationBar: document.getElementById("paginationBar"),
  prevPageBtn: document.getElementById("prevPageBtn"),
  nextPageBtn: document.getElementById("nextPageBtn"),
  pageNumbers: document.getElementById("pageNumbers"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  printBtn: document.getElementById("printBtn"),
  detailModal: document.getElementById("detailModal"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalDoneBtn: document.getElementById("modalDoneBtn"),
  modalCategory: document.getElementById("modalCategory"),
  modalPeriod: document.getElementById("modalPeriod"),
  modalImpact: document.getElementById("modalImpact"),
  modalTitle: document.getElementById("modalTitle"),
  modalSubtitle: document.getElementById("modalSubtitle"),
  modalDescription: document.getElementById("modalDescription"),
  modalHighlights: document.getElementById("modalHighlights"),
  modalTags: document.getElementById("modalTags"),
  modalExternalLink: document.getElementById("modalExternalLink")
};

function debounce(fn, delayMs) {
  let timerId = null;
  return (...args) => {
    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      timerId = null;
      fn(...args);
    }, delayMs);
  };
}

function buildApiQueryParams({ includeDelay = true } = {}) {
  const params = new URLSearchParams();
  if (state.search.trim()) {
    params.set("search", state.search.trim());
  }
  if (state.categories.length > 0) {
    params.set("category", state.categories.join(","));
  }
  params.set("page", String(state.page));
  params.set("limit", String(state.limit));
  if (includeDelay && state.simulateDelay) {
    params.set("delay", "350");
  }
  return params;
}

function readStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  state.search = (params.get("search") ?? "").trim();

  const rawCategories = params.getAll("category");
  const parsedCategories = [];
  const seen = new Set();
  for (const entry of rawCategories) {
    for (const part of entry.split(",")) {
      const clean = part.trim();
      if (clean && !seen.has(clean.toLowerCase())) {
        seen.add(clean.toLowerCase());
        parsedCategories.push(clean);
      }
    }
  }
  state.categories = parsedCategories;

  const page = Number.parseInt(params.get("page") ?? "1", 10);
  state.page = Number.isFinite(page) && page >= 1 ? page : 1;

  const limit = Number.parseInt(params.get("limit") ?? "6", 10);
  state.limit = [6, 9, 12].includes(limit) ? limit : 6;

  el.searchInput.value = state.search;
  el.limitSelect.value = String(state.limit);
  updateSearchInputAccessories();
}

function syncStateToUrl() {
  const params = buildApiQueryParams({ includeDelay: false });
  const nextQuery = params.toString();
  const nextUrl = nextQuery ? `${window.location.pathname}?${nextQuery}` : window.location.pathname;
  window.history.replaceState(null, "", nextUrl);
}

function updateSearchInputAccessories() {
  const hasValue = el.searchInput.value.trim().length > 0;
  el.clearSearchBtn.hidden = !hasValue;
  el.kbdHint.hidden = hasValue;
}

function updateTelemetryUI(statusText, statusClass = "") {
  const queryString = buildApiQueryParams({ includeDelay: false }).toString();
  el.liveApiUrl.textContent = `/api/search?${queryString}`;

  el.apiStatusBadge.textContent = statusText;
  el.apiStatusBadge.className = `api-status-badge ${statusClass}`.trim();

  el.metricKeystrokes.textContent = String(state.keystrokes);
  el.metricApiCalls.textContent = String(state.apiCalls);

  const savedPct =
    state.keystrokes > state.apiCalls && state.keystrokes > 0
      ? Math.round(((state.keystrokes - state.apiCalls) / state.keystrokes) * 100)
      : 0;
  el.metricSaved.textContent = `${savedPct}%`;
  el.metricLatency.textContent =
    state.lastLatencyMs !== null ? `${state.lastLatencyMs} ms` : "—";
}

function renderSkeletonCards() {
  el.resultsGrid.setAttribute("aria-busy", "true");
  el.resultsGrid.replaceChildren();

  const count = state.limit;
  for (let i = 0; i < count; i += 1) {
    const sk = document.createElement("div");
    sk.className = "skeleton-card";
    sk.setAttribute("aria-hidden", "true");
    sk.innerHTML = `
      <div class="skeleton-line sk-sm"></div>
      <div class="skeleton-line sk-title"></div>
      <div class="skeleton-line sk-sub"></div>
      <div class="skeleton-line sk-body"></div>
      <div class="skeleton-line sk-tags"></div>
    `;
    el.resultsGrid.appendChild(sk);
  }
}

function renderCategoryCheckboxes() {
  const selectedSet = new Set(state.categories.map((c) => c.toLowerCase()));
  el.categoryCheckboxes.replaceChildren();

  for (const facet of state.facets) {
    const isChecked = selectedSet.has(facet.name.toLowerCase());
    const catClass = getCategoryClass(facet.name);
    const label = document.createElement("label");
    label.className = `category-option ${catClass}${isChecked ? " is-checked" : ""}`;

    const left = document.createElement("span");
    left.className = "category-option-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = facet.name;
    checkbox.checked = isChecked;
    checkbox.addEventListener("change", () => handleCategoryToggle(facet.name, checkbox.checked));

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.setAttribute("aria-hidden", "true");

    const nameSpan = document.createElement("span");
    nameSpan.className = "category-name";
    nameSpan.textContent = facet.name;

    left.append(checkbox, dot, nameSpan);

    const countSpan = document.createElement("span");
    countSpan.className = "category-count";
    countSpan.textContent = String(facet.count);
    countSpan.title = `${facet.count} matching (${facet.totalCount} total)`;

    label.append(left, countSpan);
    el.categoryCheckboxes.appendChild(label);
  }
}

function renderActiveChips() {
  el.activeChips.replaceChildren();

  if (state.search) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.textContent = `Search: "${state.search}" ×`;
    chip.title = "Remove search filter";
    chip.addEventListener("click", clearSearch);
    el.activeChips.appendChild(chip);
  }

  for (const category of state.categories) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `filter-chip ${getCategoryClass(category)}`;
    chip.textContent = `${category} ×`;
    chip.title = `Remove ${category} filter`;
    chip.addEventListener("click", () => handleCategoryToggle(category, false));
    el.activeChips.appendChild(chip);
  }
}

function renderResultsCount() {
  const { page, limit, totalItems } = state.pagination;
  el.resultsCount.replaceChildren();

  if (totalItems === 0) {
    const strong = document.createElement("strong");
    strong.textContent = "0 matching entries";
    el.resultsCount.append(strong, " in resume catalog");
    return;
  }

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, totalItems);

  const rangeStrong = document.createElement("strong");
  rangeStrong.textContent = `${start}–${end}`;
  const totalStrong = document.createElement("strong");
  totalStrong.textContent = String(totalItems);

  el.resultsCount.append("Showing ", rangeStrong, " of ", totalStrong, " resume items");
}

function renderResultCards() {
  el.resultsGrid.setAttribute("aria-busy", "false");
  el.resultsGrid.replaceChildren();

  if (state.error) {
    const errBox = document.createElement("div");
    errBox.className = "state-card is-error";
    const h3 = document.createElement("h3");
    h3.textContent = "Unable to load search results";
    const p = document.createElement("p");
    p.textContent = state.error;
    const retryBtn = document.createElement("button");
    retryBtn.type = "button";
    retryBtn.className = "btn btn-primary";
    retryBtn.textContent = "Retry Query";
    retryBtn.addEventListener("click", () => fetchResults());
    errBox.append(h3, p, retryBtn);
    el.resultsGrid.appendChild(errBox);
    return;
  }

  if (state.items.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "state-card";
    const h3 = document.createElement("h3");
    h3.textContent = "No matching resume entries found";
    const p = document.createElement("p");
    p.textContent =
      "Try a broader keyword (e.g. Node, React, SQL, Pagination) or clear one of your active category filters.";
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn-primary";
    resetBtn.textContent = "Reset All Filters";
    resetBtn.addEventListener("click", resetAllFilters);
    emptyBox.append(h3, p, resetBtn);
    el.resultsGrid.appendChild(emptyBox);
    return;
  }

  state.items.forEach((item, index) => {
    const catClass = getCategoryClass(item.category);
    const card = document.createElement("article");
    card.className = `result-card ${catClass}`;
    card.style.animationDelay = `${Math.min(index * 30, 240)}ms`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${item.title}`);
    card.addEventListener("click", () => openModal(item));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item);
      }
    });

    const top = document.createElement("div");
    top.className = "card-top";
    const catBadge = document.createElement("span");
    catBadge.className = "badge";
    catBadge.textContent = item.category;
    const period = document.createElement("span");
    period.className = "card-period";
    period.textContent = item.period;
    top.append(catBadge, period);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.title;

    const subtitle = document.createElement("p");
    subtitle.className = "card-subtitle";
    subtitle.textContent = item.subtitle;

    const summary = document.createElement("p");
    summary.className = "card-summary";
    summary.textContent = item.summary;

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "tag-list";
    const visibleTags = item.tags.slice(0, 4);
    for (const tag of visibleTags) {
      const tagEl = document.createElement("span");
      tagEl.className = "tag";
      tagEl.textContent = tag;
      tagsWrap.appendChild(tagEl);
    }
    if (item.tags.length > 4) {
      const moreTag = document.createElement("span");
      moreTag.className = "tag";
      moreTag.textContent = `+${item.tags.length - 4}`;
      tagsWrap.appendChild(moreTag);
    }

    const footer = document.createElement("div");
    footer.className = "card-footer";
    const impact = document.createElement("span");
    impact.className = "card-impact";
    impact.textContent = item.impact;
    const cta = document.createElement("span");
    cta.className = "card-cta";
    cta.textContent = "Details →";
    footer.append(impact, cta);

    card.append(top, title, subtitle, summary, tagsWrap, footer);
    el.resultsGrid.appendChild(card);
  });
}

function buildPageList(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push("...");
    }
    result.push(sorted[i]);
  }
  return result;
}

function renderPagination() {
  const { page, totalPages, hasPrevPage, hasNextPage } = state.pagination;
  el.prevPageBtn.disabled = !hasPrevPage || state.isLoading;
  el.nextPageBtn.disabled = !hasNextPage || state.isLoading;
  el.pageNumbers.replaceChildren();

  if (totalPages <= 0) {
    el.paginationBar.style.visibility = "hidden";
    return;
  }
  el.paginationBar.style.visibility = "visible";

  const entries = buildPageList(page, totalPages);
  for (const entry of entries) {
    if (entry === "...") {
      const span = document.createElement("span");
      span.className = "page-ellipsis";
      span.textContent = "…";
      el.pageNumbers.appendChild(span);
      continue;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `page-btn${entry === page ? " is-active" : ""}`;
    btn.textContent = String(entry);
    btn.setAttribute("aria-label", `Go to page ${entry}`);
    if (entry === page) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.addEventListener("click", () => goToPage(entry));
    }
    el.pageNumbers.appendChild(btn);
  }
}

async function fetchResults() {
  if (activeAbortController) {
    activeAbortController.abort();
  }
  activeAbortController = new AbortController();

  state.isLoading = true;
  state.error = null;
  el.searchSpinner.classList.add("is-active");
  renderSkeletonCards();
  renderPagination();
  updateTelemetryUI("Fetching...", "is-loading");

  const params = buildApiQueryParams({ includeDelay: true });
  const endpoint = `/api/search?${params.toString()}`;
  const requestStart = performance.now();
  state.apiCalls += 1;

  try {
    const response = await fetch(endpoint, {
      signal: activeAbortController.signal,
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const payload = await response.json();
    state.lastLatencyMs = Math.max(1, Math.round(performance.now() - requestStart));
    state.items = payload.items ?? [];
    state.facets = payload.facets?.categories ?? [];
    state.pagination = payload.pagination ?? state.pagination;
    state.isLoading = false;

    el.searchSpinner.classList.remove("is-active");
    syncStateToUrl();
    renderCategoryCheckboxes();
    renderActiveChips();
    renderResultsCount();
    renderResultCards();
    renderPagination();
    updateTelemetryUI(`200 OK · ${state.lastLatencyMs}ms`);
  } catch (err) {
    if (err && err.name === "AbortError") {
      return;
    }
    state.isLoading = false;
    state.error = err?.message || "Network request failed.";
    el.searchSpinner.classList.remove("is-active");
    renderResultCards();
    renderPagination();
    updateTelemetryUI("Error", "is-error");
  }
}

const debouncedFetchResults = debounce(() => {
  state.page = 1;
  fetchResults();
}, DEBOUNCE_DELAY_MS);

function handleSearchInput() {
  state.keystrokes += 1;
  state.search = el.searchInput.value.trim();
  updateSearchInputAccessories();
  updateTelemetryUI("Debouncing (350ms)...", "is-loading");
  debouncedFetchResults();
}

function clearSearch() {
  el.searchInput.value = "";
  state.search = "";
  state.page = 1;
  updateSearchInputAccessories();
  fetchResults();
  el.searchInput.focus();
}

function handleCategoryToggle(categoryName, checked) {
  const lower = categoryName.toLowerCase();
  if (checked) {
    if (!state.categories.some((c) => c.toLowerCase() === lower)) {
      state.categories.push(categoryName);
    }
  } else {
    state.categories = state.categories.filter((c) => c.toLowerCase() !== lower);
  }
  state.page = 1;
  fetchResults();
}

function clearCategories() {
  if (state.categories.length === 0) return;
  state.categories = [];
  state.page = 1;
  fetchResults();
}

function selectAllCategories() {
  state.categories = state.facets.map((f) => f.name);
  state.page = 1;
  fetchResults();
}

function resetAllFilters() {
  el.searchInput.value = "";
  state.search = "";
  state.categories = [];
  state.page = 1;
  updateSearchInputAccessories();
  fetchResults();
}

function goToPage(nextPage) {
  if (nextPage === state.page || nextPage < 1) return;
  state.page = nextPage;
  fetchResults();
  el.resultsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openModal(item) {
  lastFocusedElement = document.activeElement;
  el.modalCategory.className = `badge ${getCategoryClass(item.category)}`;
  el.modalCategory.textContent = item.category;
  el.modalPeriod.textContent = item.period;
  el.modalImpact.textContent = item.impact;
  el.modalTitle.textContent = item.title;
  el.modalSubtitle.textContent = item.subtitle;
  el.modalDescription.textContent = item.description;

  el.modalHighlights.replaceChildren();
  for (const bullet of item.highlights ?? []) {
    const li = document.createElement("li");
    li.textContent = bullet;
    el.modalHighlights.appendChild(li);
  }

  el.modalTags.replaceChildren();
  for (const tag of item.tags ?? []) {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    el.modalTags.appendChild(span);
  }

  if (item.linkUrl && item.linkUrl.startsWith("http")) {
    el.modalExternalLink.href = item.linkUrl;
    el.modalExternalLink.textContent = `${item.linkLabel || "Open Reference"} →`;
    el.modalExternalLink.hidden = false;
  } else {
    el.modalExternalLink.hidden = true;
  }

  el.detailModal.hidden = false;
  document.body.style.overflow = "hidden";
  el.modalCloseBtn.focus();
}

function closeModal() {
  if (el.detailModal.hidden) return;
  el.detailModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function initTheme() {
  const saved = localStorage.getItem("resume-ui-theme");
  const theme = saved === "light" || saved === "dark" ? saved : "light";
  document.documentElement.setAttribute("data-theme", theme);
  el.themeIcon.textContent = theme === "dark" ? "☀" : "☾";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("resume-ui-theme", next);
  el.themeIcon.textContent = next === "dark" ? "☀" : "☾";
}

function bindEvents() {
  el.searchInput.addEventListener("input", handleSearchInput);
  el.clearSearchBtn.addEventListener("click", clearSearch);
  el.clearCategoriesBtn.addEventListener("click", clearCategories);
  el.selectAllCategoriesBtn.addEventListener("click", selectAllCategories);

  el.limitSelect.addEventListener("change", () => {
    state.limit = Number.parseInt(el.limitSelect.value, 10) || 6;
    state.page = 1;
    fetchResults();
  });

  el.simulateDelayToggle.addEventListener("change", () => {
    state.simulateDelay = el.simulateDelayToggle.checked;
  });

  el.prevPageBtn.addEventListener("click", () => {
    if (state.pagination.hasPrevPage) {
      goToPage(state.page - 1);
    }
  });

  el.nextPageBtn.addEventListener("click", () => {
    if (state.pagination.hasNextPage) {
      goToPage(state.page + 1);
    }
  });

  el.themeToggle.addEventListener("click", toggleTheme);
  el.printBtn.addEventListener("click", () => window.print());

  el.modalCloseBtn.addEventListener("click", closeModal);
  el.modalDoneBtn.addEventListener("click", closeModal);
  el.detailModal.addEventListener("click", (e) => {
    if (e.target === el.detailModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el.detailModal.hidden) {
        closeModal();
      } else if (document.activeElement === el.searchInput && el.searchInput.value) {
        clearSearch();
      }
      return;
    }

    if (
      e.key === "/" &&
      el.detailModal.hidden &&
      document.activeElement !== el.searchInput &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      el.searchInput.focus();
    }
  });

  window.addEventListener("popstate", () => {
    readStateFromUrl();
    fetchResults();
  });
}

async function hydrateProfile() {
  try {
    const res = await fetch("/api/profile");
    if (!res.ok) return;
    const { profile } = await res.json();
    if (!profile) return;

    document.getElementById("profileName").textContent = profile.name;
    document.getElementById("profileHeadline").textContent = profile.headline;
    document.getElementById("profileLocation").textContent = profile.location;
    document.getElementById("profileAvailability").textContent = profile.availability;
    document.getElementById("profileSummary").textContent = profile.summary;
    document.getElementById("githubLink").href = profile.github;
    document.getElementById("linkedinLink").href = profile.linkedin;
    document.getElementById("emailLink").href = `mailto:${profile.email}`;
  } catch {
    // Fallback static profile content in HTML remains intact.
  }
}

initTheme();
readStateFromUrl();
bindEvents();
hydrateProfile();
fetchResults();
