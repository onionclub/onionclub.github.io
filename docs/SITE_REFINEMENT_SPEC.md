# Ness Hub Site Refinement

## Design contract

- Portfolio remains the visual-quality benchmark and is not recomposed.
- Shared shell changes are limited to navigation, focus, hidden-state correctness, and reduced motion.
- Each page keeps its own spatial metaphor: entrance hall, annotated essay, threshold, research index, horizontal gallery, and correspondence desk.
- Existing claims and page meanings remain intact.

## Page direction

- **About:** convert the long centered manuscript into an annotated editorial sequence. Headings and section numbers occupy the margin; prose keeps a deliberate reading measure; emphasized conclusions become restrained pull statements.
- **Work:** stage Ghost and Stilled. as two branches from a shared Ness threshold. Ghost receives precise rectilinear traces; Stilled. receives an open orbital trace. Preserve exactly two destinations.
- **Home:** preserve the giant NESS identity, improve the biography measure and make the transition into the horizontal Library feel like crossing a threshold.
- **Reading:** keep the utility, compress filter controls into a legible research index, clarify result count/category/title/author hierarchy, and make mobile filtering horizontally navigable.
- **Library:** preserve a horizontal gallery on desktop and a deliberate snap-scroll gallery on mobile. Strengthen exhibit numbering, edge affordance, and visual continuity with the Home preview.
- **Contact:** preserve the quiet desk metaphor, fix hidden/form states, improve field and validation hierarchy, and keep interaction restrained.

## Shared checks

- Active navigation remains visible on narrow screens.
- Keyboard focus is consistently visible.
- Native `hidden` semantics win over layout declarations.
- Motion is removed under `prefers-reduced-motion`.
- All local links, JavaScript, and existing tests remain valid.
