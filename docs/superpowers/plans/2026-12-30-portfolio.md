# Portfolio redesign implementation plan

**Goal:** Implement the user's supplied portfolio brief and provide a verified local preview before deployment.

**Architecture:** Preserve the static HTML GitHub Pages site under `/portfolio/`. New homepage and compact archive share local CSS; native details elements expose experience cases. Small JavaScript opens hash-linked cases. Existing personal and case-study paths remain available.

**Tech stack:** HTML, CSS, SVG, plain JavaScript; Node preview server and headless Chrome verification only.

**Spec:** User-supplied “Pasted text #1” of 2026-12-30. Its design, content ordering, evidence constraints, palette, and pre-deployment preview requirement govern this work.

## Constraints and design decisions

- Warm paper #FAF8ED, forest #203B2A, leaf #47754A, sage #E0EBCF, tan #C99C69. Humanist sans-serif and an original vector pixel scene.
- Experience, Projects, About and Résumé are always visible navigation links. Relative URLs preserve the project base path.
- Both cases can remain open. Direct #pika and #admissions loads open and scroll to the case. Native keyboard interaction; reduced motion stops the cat blink.
- Keep all four featured projects in the specified order. No fabricated results, client screenshots, or applicant/child data.
- The follow-up team repository supersedes the historical fallback. Chart monthly totals from its final submission and link to its pipeline notebook. Model ownership remains at team level.
- Text project notes are complete destinations for Xplorators and Science& when no cleared artifact is supplied.
- Existing August résumé destination is the provisional common link. Both candidate filenames/URLs go in handoff.
- Git works after the restart. After preview, the user explicitly authorized committing, pushing and deploying to GitHub Pages.

## Work

- [x] Audit seven HTML files, image inventory, live desktop/mobile homepage and Work, existing links and public repositories.
- [x] Add a behavioral browser test that fails on missing disclosures/deep-link opening.
- [x] Build homepage, original pixel illustration, case diagrams and responsive historical data chart.
- [x] Replace flip-card Work with compact archive preserving prior content and real destinations. Keep personal/case pages and correct shared links.
- [x] Verify 390/768/1280, keyboard, deep links, reduced motion, local links and assets, résumé, image dimensions, contrast, console and no-JavaScript use. Save screenshots and source/asset handoff.

## Review focus

- Fresh direct case links must reveal details without closing the other case.
- Mobile chart labels and hero text must remain legible without clipping.
- Local URLs must resolve under `/portfolio/`, including archive, logo and case pages.
- Forecast results and historical observations must never be conflated.
- Missing cleared visuals must not become fake screenshots or dead links.

See [verification and source notes](../../portfolio-handoff.md) for the remaining content gaps.
