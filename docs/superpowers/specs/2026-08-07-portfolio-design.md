# Ness Hub Portfolio Design

## Purpose

Add a public Portfolio destination to Ness Hub without changing the established role of Work. Work remains the outward-facing venture directory for Ghost Security Services and Stilled.; Portfolio documents systems, software, client work, research tools, experiments, and games built by Ness.

## Experience

The page is a new wing of the existing museum/archive. It reuses the site's parchment, marble depth layers, Cinzel Decorative and SUSE Mono typography, fine black linework, Aegean blue annotations, restrained terracotta emphasis, ECG header trace, reveal motion, and generous negative space.

The sequence is intentionally hierarchical:

1. A restrained introduction and data-derived collection summary.
2. Released and mature featured work.
3. Systems in active development.
4. Internal infrastructure, led by the AI Operating System.
5. A compact archive grouped by six public disciplines.
6. A lower Labs / Internal Systems register for prototypes, pending implementations, and experimental work.

Featured projects use individually composed inline SVG schematics. Archive projects use compact ledger rows rather than repeated cards.

## Data model

`portfolio-data.js` is the single public factual source. Every record contains:

- `id`, `name`, `affiliation`, `category`, `status`, and `stage`
- concise `summary` and `stack`
- `problem`, `built`, `mechanism`, `decisions`, and `limitations`
- optional `featured` and `diagram` presentation metadata

Affiliations are archival provenance only: `STILLED.`, `THE AGENCY`, `N3SS`, or `NESS`. Counts shown in the interface are calculated from this dataset. No count is duplicated in HTML.

## Status and hierarchy

Allowed labels are Production Ready, Complete, Active Development, Functional Prototype, Design Complete / Implementation Pending, Internal / Experimental, and Archived. Stage controls placement independently of category:

- `released`: finished or mature work
- `motion`: operational or active development
- `internal`: consequential internal infrastructure
- `labs`: prototypes, pending implementations, and experiments

Status is always visible. Early-stage work must not share the scale, placement, or presentation weight of released work.

## Interaction

Category links form a quiet archive index and scroll to sections. Featured artifacts and archive rows open an accessible native dialog dossier. Each dossier presents the question/problem, what was built, architecture/mechanism, notable decisions, status, and limitations. The URL hash mirrors the selected project, enabling direct links and browser history without requiring separate routes.

The page remains useful with JavaScript unavailable: the introduction and collection structure render, while dynamic records require the dataset script. Reduced-motion preferences disable decorative animation and reveals.

## Responsive behavior

Desktop uses asymmetric featured compositions and wide schematic fields. Mobile becomes a single-column archival sequence; category navigation scrolls horizontally, diagrams simplify without clipping, project rows stack, and the dialog becomes a full-width sheet with a large close target.

## Security and privacy

Public copy is derived from the audit but rewritten to exclude credentials, private URLs, local paths, network exposure details, permission bypasses, weaknesses, exploit instructions, and unnecessary defensive implementation specifics. N3SS and other security records describe authorization gates, evidence integrity, threat modeling, methodology, and outcomes at an architectural level only.

## Files

- Create `portfolio.html` for presentation and interaction.
- Create `portfolio-data.js` for sanitized project records.
- Add Portfolio links to the navigation in all six existing HTML pages.
- Create `tests/test_portfolio.py` for dataset, hierarchy, navigation, and sensitive-pattern validation.

## Acceptance criteria

- Work retains its existing purpose and venture content.
- Counts and category totals are derived from `portfolio-data.js`.
- All public records have valid affiliation, category, stage, and status values.
- Released work precedes systems in motion; internal infrastructure precedes Labs.
- Room, EXAM OS, SIGNAL, and the AI Operating System are included with honest status.
- Featured work uses custom linework schematics.
- Dossiers are keyboard accessible, hash-addressable, and dismissible.
- Navigation works across all pages.
- No sensitive audit detail enters the public files.
- Desktop and mobile layouts render without horizontal page overflow.
