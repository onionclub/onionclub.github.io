# Ness Hub Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a museum-style, data-driven Portfolio destination that accurately presents mature, active, internal, and experimental work without altering Work's role.

**Architecture:** Keep the existing dependency-free static architecture. Store sanitized project content in a browser-loadable JavaScript dataset, render it into a purpose-built exhibition page, and use a native dialog plus URL hashes for project dossiers.

**Tech Stack:** Vanilla HTML, CSS, JavaScript, inline SVG, Python standard-library validation.

## Global Constraints

- Preserve the existing Ness Hub typography, parchment, linework, accent colors, navigation, animation language, and museum/archive tone.
- Derive displayed counts from `portfolio-data.js`.
- Treat affiliation as subtle provenance, not a category.
- Keep Work unchanged except for its new Portfolio navigation link.
- Exclude secrets, local paths, private URLs, security weaknesses, and operational configuration.
- Honor reduced motion and keyboard accessibility.

---

### Task 1: Public portfolio data contract

**Files:**
- Create: `portfolio-data.js`
- Create: `tests/test_portfolio.py`

**Interfaces:**
- Produces: `window.PORTFOLIO_PROJECTS` array and `window.PORTFOLIO_CATEGORIES` array.

- [ ] Write validation tests for required fields, allowed enums, unique IDs, featured hierarchy, required named projects, and sensitive patterns.
- [ ] Run `python -m unittest tests/test_portfolio.py -v` and verify it fails because the dataset does not exist.
- [ ] Add the sanitized records and category metadata.
- [ ] Re-run the validation test and verify it passes.

### Task 2: Museum exhibition page

**Files:**
- Create: `portfolio.html`
- Modify: `tests/test_portfolio.py`

**Interfaces:**
- Consumes: `window.PORTFOLIO_PROJECTS` and `window.PORTFOLIO_CATEGORIES`.
- Produces: data-derived summary, featured collections, archive groups, Labs register, and hash-addressable dossier dialog.

- [ ] Add failing structural and accessibility assertions for the new page.
- [ ] Run the targeted tests and confirm expected failures.
- [ ] Implement shared site layers, responsive header, introduction, hierarchy containers, SVG schematic templates, archive index, dialog, and render logic.
- [ ] Implement dialog focus behavior, hash synchronization, Escape/native dismissal, deep-link opening, and reduced-motion behavior.
- [ ] Re-run tests and correct all failures.

### Task 3: Site-wide navigation

**Files:**
- Modify: `index.html`
- Modify: `library.html`
- Modify: `about.html`
- Modify: `reading.html`
- Modify: `work.html`
- Modify: `contact.html`
- Modify: `tests/test_portfolio.py`

**Interfaces:**
- Produces: a consistent `portfolio.html` destination on every existing page while preserving each active state and Work content.

- [ ] Add failing navigation coverage and Work-content preservation assertions.
- [ ] Run tests and confirm the missing-link failures.
- [ ] Insert Portfolio between Work and Contact in each navigation.
- [ ] Re-run tests and verify navigation and Work assertions pass.

### Task 4: Verification and responsive review

**Files:**
- Modify as needed: `portfolio.html`, `portfolio-data.js`, `tests/test_portfolio.py`

- [ ] Run the full validation suite.
- [ ] Run an HTML link and asset check across every page.
- [ ] Serve the static site locally.
- [ ] Review Portfolio at desktop and mobile widths, including dialog, category navigation, hash links, and reduced motion.
- [ ] Fix any overflow, contrast, focus, or content defects and repeat validation.
- [ ] Inspect the final diff and confirm no unrelated existing behavior changed.
