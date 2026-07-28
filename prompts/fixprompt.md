Audit and fix the existing portfolio website:

```text
https://probabil-el lli.chatgpt.site
```

The website is already designed and implemented. Do not rebuild it from scratch and do not add new sections.

The main problems appear while scrolling:

* Large empty spaces appear between sections.
* Some transitions leave blank or nearly blank screens.
* Certain sections remain pinned longer than their content requires.
* Some content appears too late or disappears too early.
* The page occasionally feels visually disconnected.
* Three-dimensional scenes and text do not always remain synchronised.
* Section heights are inconsistent.
* Some layouts look unfinished at particular scroll positions.
* Mobile and laptop viewport heights may produce additional spacing problems.

Your task is to inspect the actual implementation, reproduce every scroll-related problem and fix the underlying layout and animation logic.

Do not hide the problems with arbitrary negative margins.

Do not shorten the page blindly.

Do not remove the website’s identity, 3D scenes or narrative structure unless a specific visual effect is unstable and cannot be repaired safely.

---

# PRIMARY OBJECTIVE

Make the portfolio feel like one continuous, polished experience.

The final section flow must remain:

```text
HOME
→ ABOUT
→ PROJECTS
→ SKILLS
→ PHILOSOPHY
→ CONTACT
```

The user should never encounter:

* Unintentional empty screens
* Excessively long dark gaps
* Content positioned outside the viewport
* Duplicate vertical spacing
* Sticky sections with no active content
* Blank canvas areas
* Sections overlapping each other
* Sudden layout jumps
* Horizontal overflow
* Animations that finish long before the pinned section ends
* Text that fades out while the next section is still far away
* Fixed elements remaining visible over unrelated sections

---

# IMPORTANT RULES

Do not redesign the entire website.

Do not add new decorative features.

Do not add more scroll distance.

Do not increase section heights to make animations easier.

Do not solve visual issues by adding more loading screens.

Do not use large arbitrary values such as:

```css
height: 500vh;
min-height: 600vh;
margin-top: -100vh;
padding-top: 150vh;
```

unless the value is mathematically justified by the active timeline.

Prefer a shorter, stable transition over a long, fragile cinematic sequence.

Do not preserve a complex transition when a controlled crossfade would provide a better result.

---

# FIRST STEP — REPRODUCE THE ISSUES

Before editing code, inspect the complete repository and run the website locally.

Then inspect both:

```text
Local development version
Production build version
```

Use the deployed website as a visual reference when accessible.

Use Playwright or an equivalent browser automation tool to capture full-page and viewport screenshots.

Test at these viewport sizes:

```text
1920 × 1080
1440 × 900
1366 × 768
1280 × 800
1024 × 768
820 × 1180
430 × 932
390 × 844
360 × 800
```

For each viewport, capture screenshots at:

```text
0%
5%
10%
15%
20%
25%
30%
40%
50%
60%
70%
80%
90%
100%
```

Also capture:

* The beginning of every section
* The middle of every pinned sequence
* Every transition boundary
* The end of every section
* Any position where less than 20% meaningful content is visible

Do not inspect only the top of the page.

Scroll through the complete experience slowly and quickly.

Test both forward and reverse scrolling.

---

# CREATE A TEMPORARY VISUAL DEBUG MODE

Add a development-only layout debugging mode.

It may display:

* Section boundaries
* Section IDs
* Current scroll percentage
* ScrollTrigger start and end positions
* Pinned-element boundaries
* Sticky-container boundaries
* Current active scene
* Current section progress
* Viewport height
* Element bounding rectangles

Example temporary debug information:

```text
SECTION: projects
TOP: 8420
HEIGHT: 3890
PROGRESS: 0.47
PIN START: 8610
PIN END: 11690
ACTIVE PANEL: datarace
```

Use visible outlines in development:

```css
[data-debug-section] {
  outline: 1px solid rgba(255, 0, 0, 0.35);
}
```

Remove or disable the debug UI before completing the task.

Do not ship debug labels to production.

---

# AUDIT EVERY SECTION HEIGHT

Inspect the height logic for:

```text
Hero
About
Projects
Skills
Philosophy
Contact
Footer
```

Search for all uses of:

```text
vh
svh
lvh
dvh
min-height
height
padding-block
margin-block
spacer
scrollHeight
pinSpacing
```

Pay particular attention to large values such as:

```text
250vh
300vh
400vh
450vh
500vh
550vh
600vh
650vh
```

These values may have been introduced for cinematic scroll sequences.

For every large section height, determine:

1. Which animation stages use the height?
2. How many actual content stages exist?
3. At what progress does the final animation finish?
4. How much empty scroll remains after the final stage?
5. Is the section height still necessary on mobile?
6. Does the height account for the fixed header?
7. Does it work at 768-pixel laptop height?
8. Does it work with browser zoom?

Replace arbitrary heights with calculated or content-driven values.

Prefer:

```ts
const stageCount = stages.length;
const scrollDistance = stageCount * window.innerHeight * stageFactor;
```

or responsive CSS custom properties when appropriate.

Example:

```css
.story-section {
  --stage-count: 5;
  --stage-height: 72vh;
  min-height: calc(var(--stage-count) * var(--stage-height));
}
```

Do not use the same cinematic height on desktop, tablet and mobile.

---

# AUDIT STICKY AND PINNED SECTIONS

Search for:

```css
position: sticky;
top: 0;
```

and GSAP options such as:

```ts
pin: true
pinSpacing: true
scrub: true
start:
end:
```

For every sticky or pinned section verify:

* The parent has enough height.
* The parent does not have incompatible `overflow`.
* The sticky child does not exceed the viewport.
* The fixed header offset is considered.
* Pin spacing is not duplicated by CSS spacing.
* A nested sticky element is not competing with a GSAP pin.
* The pin ends when the narrative content ends.
* The next section begins immediately after the pin.
* Reverse scrolling restores the correct state.
* Mobile does not inherit an unsuitable desktop pin.

Avoid using both:

```text
CSS sticky
and
GSAP pin
```

for the same visual stage unless there is a clear reason.

Choose one source of truth.

Inspect whether `pinSpacing: true` creates a large generated spacer while the section already has large `min-height`.

This common combination can create major empty gaps.

Fix duplicated spacing rather than masking it.

---

# AUDIT GSAP SCROLLTRIGGER END VALUES

Inspect every ScrollTrigger configuration.

Look for values such as:

```ts
end: "+=5000"
end: "+=600%"
end: "bottom bottom"
end: () => `+=${window.innerHeight * 5}`
```

Verify that each end value matches the real animation duration.

Create a clear progress map.

Example:

```text
0.00–0.12 — Introduction
0.12–0.30 — Stage 1
0.30–0.47 — Stage 2
0.47–0.64 — Stage 3
0.64–0.81 — Stage 4
0.81–0.94 — Final stage
0.94–1.00 — Transition to next section
```

The final meaningful visual state should not finish at progress `0.65` while the user must continue scrolling until `1.00`.

Do not leave more than a small intentional pause between stages.

Use one coordinated master timeline per major scroll section where possible.

Avoid many independent ScrollTriggers that create contradictory opacity and transform states.

---

# AUDIT TEXT VISIBILITY TIMING

Inspect when section content:

* Fades in
* Fades out
* Moves outside the viewport
* Becomes `visibility: hidden`
* Becomes `display: none`
* Has pointer events disabled

Common failure to fix:

1. Current text fades out.
2. The next text waits too long to appear.
3. The user sees only a background or canvas.
4. The section remains pinned.

Ensure every scroll position contains at least one meaningful visual anchor:

* A title
* A content panel
* A 3D object
* A transition statement
* A visible path towards the next section

Transitions may be atmospheric, but they must not look unfinished.

Reduce dead intervals between content panels.

Use overlapping fades where appropriate:

```text
Previous content fades out from 0.36 to 0.42.
Next content begins appearing from 0.39 to 0.45.
```

Avoid:

```text
Previous ends at 0.30.
Next begins at 0.50.
```

---

# AUDIT SECTION BOUNDARIES

At every boundary verify:

```text
Hero → About
About → Projects
Projects → Skills
Skills → Philosophy
Philosophy → Contact
Contact → Footer
```

For each boundary:

* Previous content should not remain pinned over the next section.
* Next content should not begin hundreds of pixels too late.
* Canvas backgrounds should not create a blank black rectangle.
* Both sections should not reserve duplicate transition space.
* Transition components should not have their own excessive min-height.
* The fixed header should not cover the next title.
* The visual handoff should work when scrolling backwards.

Prefer a boundary structure similar to:

```text
Section content
Short transition region
Next section content
```

Avoid:

```text
Section content
Large empty spacer
Large transition wrapper
Another empty spacer
Next section
```

---

# REMOVE DUPLICATE TRANSITION SPACE

Search for components named similarly to:

```text
HeroTransition
AboutTransition
ProjectsTransition
SkillsTransition
PhilosophyTransition
ContactTransition
```

Determine whether both adjacent sections render the same transition.

For example, verify that:

```text
Projects renders ProjectsToSkillsTransition
and
Skills renders ProjectsToSkillsTransition
```

does not happen simultaneously.

Each boundary transition should have one clear owner.

Do not reserve full viewport height for the same transition in both sections.

---

# AUDIT CANVAS CONTAINERS

Inspect every React Three Fiber canvas wrapper.

Verify:

* The wrapper has a deliberate height.
* It does not inherit an unexpectedly huge section height.
* It is not absolutely positioned relative to the wrong ancestor.
* It does not extend into unrelated sections.
* It does not leave a full-screen blank region after being paused.
* It has a fallback while loading.
* The canvas does not collapse to zero height.
* The canvas does not block HTML interactions.
* Off-screen canvases do not remain visually above later sections.

Use explicit stacking contexts.

Example conceptual layering:

```text
Section background
Canvas
Atmospheric overlay
HTML content
Navigation
Dialog
Cursor
```

Do not use arbitrary z-index values such as `99999` throughout the project.

---

# AUDIT ABSOLUTE POSITIONING

Search for:

```css
position: absolute;
inset: 0;
top: 100%;
translateY:
```

Inspect elements positioned with large percentages or viewport transforms.

Common problems:

* An absolutely positioned child does not contribute to parent height.
* The parent collapses.
* A later spacer compensates with excessive padding.
* Responsive changes break the compensation.
* Text remains outside the visible area after an animation interruption.

Prefer normal document flow for semantic content.

Use absolute positioning primarily for decorative canvas and atmospheric elements.

Content panels should have a stable layout fallback.

---

# AUDIT OVERFLOW

Search for:

```css
overflow: hidden;
overflow-y: hidden;
overflow: clip;
```

Verify that these properties do not:

* Break sticky positioning
* Hide content
* Clip focus rings
* Prevent panel scrolling
* Cause blank sticky areas
* Clip section transitions
* Hide mobile text
* Prevent horizontal content controls from working

Use `overflow-x: clip` at the page level only when needed.

Do not use global `overflow: hidden` to hide layout mistakes.

Fix the source of overflow.

---

# MOBILE VIEWPORT FIXES

Use modern viewport units carefully.

Prefer:

```css
min-height: 100svh;
min-height: 100dvh;
```

with an appropriate fallback.

Do not rely only on:

```css
height: 100vh;
```

for mobile cinematic sections.

Audit changes caused by:

* Mobile browser address bar
* Virtual keyboard
* Orientation changes
* Dynamic viewport resizing
* Safari viewport behaviour

Do not recalculate large ScrollTrigger distances continuously while the mobile browser chrome changes.

Use stable responsive logic.

---

# LAPTOP HEIGHT FIXES

The website must work at:

```text
1366 × 768
1280 × 720
```

These viewports often reveal excessive vertical spacing.

At laptop height:

* Main content must fit without clipping.
* Text panels must not extend below the viewport.
* Buttons must remain accessible.
* Pinned visual stages must not leave only empty background.
* Titles must not consume most of the screen.
* Header spacing must be reduced.
* Section progress controls must remain visible.

Use responsive rules based on both width and height.

Example:

```css
@media (max-height: 800px) and (min-width: 900px) {
  /* compact cinematic layout */
}
```

Do not treat every desktop-width screen as a large desktop.

---

# MOBILE SECTION STRATEGY

On mobile, do not keep the same long pinned narrative as desktop.

For the following sections:

```text
About
Projects
Skills
Philosophy
```

prefer:

* Shorter visual introduction
* Static or lightly animated 3D background
* Normal document-flow content
* Vertical cards or panels
* Compact progress navigation
* Minimal pinning
* No large empty scroll distance

The mobile experience should remain visually connected, but content must be the priority.

Remove desktop-only scroll spacers from mobile layouts.

---

# AUDIT INITIAL OPACITY AND TRANSFORMS

Search for content initially styled as:

```css
opacity: 0;
visibility: hidden;
transform: translateY(...);
```

Ensure JavaScript failure or delayed animation does not leave content permanently invisible.

Use progressive enhancement.

Critical content should be visible by default or become visible after a safe mounted state.

For GSAP-managed content:

* Set initial states only after GSAP initialisation succeeds.
* Use `gsap.context`.
* Restore states during cleanup.
* Avoid Strict Mode causing duplicated initial hiding.
* Ensure ScrollTrigger refresh does not leave elements hidden.

---

# AUDIT REACT STRICT MODE

Check whether animation effects run twice in development.

Fix:

* Duplicate timelines
* Duplicate ScrollTriggers
* Duplicate event listeners
* Duplicate intersection observers
* Duplicate portal effects
* Content left transformed after cleanup
* Multiple pin spacers

Use correct cleanup:

```ts
const context = gsap.context(() => {
  // animation setup
}, scope);

return () => {
  context.revert();
};
```

Do not manually kill unrelated global ScrollTriggers.

---

# SCROLLTRIGGER REFRESH STRATEGY

Review all calls to:

```ts
ScrollTrigger.refresh();
```

Do not trigger refresh repeatedly during:

* Every resize event
* Every font load callback
* Every scene state change
* Every panel selection
* Every frame
* Every observer event

Debounce or centralise refresh behaviour.

Refresh after:

* Fonts load
* Major dynamic section mounts
* Responsive layout changes
* Canvas fallback changes

Avoid refresh loops.

---

# AUDIT SCENE ACTIVATION

Inspect the active scene system.

Ensure scenes do not deactivate too early.

A common blank-screen cause is:

1. Previous scene becomes paused.
2. Next scene is not loaded yet.
3. HTML content is still transparent.
4. The user sees an empty section.

For each transition, ensure there is an overlap window:

```text
Previous scene remains visible at reduced quality.
Next scene becomes ready.
HTML content becomes visible.
Previous scene then pauses.
```

Do not require every 3D scene to be fully loaded before showing semantic content.

Use stable CSS fallbacks during scene handoff.

---

# LOADING FALLBACKS

Each heavy section must have a visible local fallback.

Fallbacks should include:

* Section colour and atmosphere
* Title or label
* A subtle geometric placeholder
* No full-screen loading overlay
* No large blank black block

If a canvas is loading, HTML content should remain visible.

Do not use the initial cinematic loader again.

---

# PROJECT DETAIL AND SKILL PANEL SPACING

Inspect selected-project and selected-skill layouts.

Verify:

* Opening a panel does not increase the section height unexpectedly.
* Closing a panel removes reserved space.
* Fixed or absolute panels do not leave hidden layout placeholders.
* Mobile expanded panels remain in normal flow.
* Dialog body scrolling works.
* Long content does not force the entire pinned scene to become excessively tall.
* The next section is not pushed far down by an invisible detail panel.

Use modal, side-panel or in-flow behaviour consistently.

Do not combine all three layout modes simultaneously.

---

# CONTACT AND FOOTER SPACING

Inspect the final page area.

Verify:

* Contact has enough spacing but not multiple viewport heights of emptiness.
* The portal canvas does not extend far below the form.
* Success and error panels preserve stable height.
* Footer begins naturally after Contact.
* Return to Origin does not create a separate empty viewport.
* Bottom padding accounts for mobile safe areas.
* No unexplained dark block appears after the footer.

Use a clear final page ending.

---

# TYPOGRAPHY AND CONTENT WIDTH FIXES

Audit all major titles.

Fix:

* Text clipping
* Excessive width
* Lines breaking awkwardly
* Giant title blocks creating visual emptiness
* Very small descriptive text
* Misaligned labels
* Inconsistent content widths

Use responsive `clamp()` values.

Limit readable text widths.

Suggested ranges:

```css
max-width: 60ch;
```

for paragraphs and narrower values for important statements where appropriate.

Do not allow text panels to become tiny islands inside extremely large empty sections.

---

# SPACING SYSTEM

Create or refine reusable spacing tokens.

Example:

```css
--space-section-mobile: clamp(5rem, 14vw, 8rem);
--space-section-tablet: clamp(7rem, 10vw, 11rem);
--space-section-desktop: clamp(8rem, 9vw, 14rem);

--space-content-sm: clamp(1rem, 2vw, 1.5rem);
--space-content-md: clamp(1.5rem, 3vw, 3rem);
--space-content-lg: clamp(3rem, 6vw, 6rem);
```

Use consistent spacing between:

* Section labels
* Titles
* Descriptions
* Controls
* Visual stages
* Section boundaries

Do not use many unrelated hardcoded margin values.

Do not make every section equally tall; make each section appropriately dense.

---

# SECTION BACKGROUND CONTINUITY

Inspect whether each section creates an isolated rectangular background.

Avoid visible horizontal cuts such as:

```text
Black
then navy rectangle
then black
then another rectangle
```

Use controlled gradients or overlapping atmospheric layers.

Ensure section backgrounds meet cleanly.

Do not create a large empty dark area solely to blend two sections.

Use short gradient transitions instead.

---

# VISUAL HIERARCHY FIXES

At every scroll position, one element should clearly dominate:

* Main title
* 3D object
* Content panel
* Project piece
* Skill domain
* Philosophy statement
* Contact form

Avoid positions where:

* Everything is dimmed
* Everything is partially transparent
* The main object is outside the viewport
* Only decorative particles remain
* Two competing sections are equally visible
* Text and object overlap without hierarchy

Adjust opacity and camera timing accordingly.

---

# ANIMATION SIMPLIFICATION POLICY

When an animation causes unstable layout:

1. Determine whether it communicates essential narrative meaning.
2. Preserve the narrative meaning.
3. Reduce the number of intermediate steps.
4. Shorten the scroll range.
5. Use a crossfade or simple transform where appropriate.
6. Test reverse scrolling.
7. Test reduced motion.
8. Test mobile.

Do not remove the conceptual connection between sections.

Simplify its execution.

---

# PLAYWRIGHT REGRESSION TEST

Create a focused Playwright visual and layout test if Playwright is already installed or can be added without destabilising the project.

The test should:

1. Open the homepage.
2. Wait for the initial loader to complete or skip safely.
3. Scroll through the complete page.
4. Record section bounding boxes.
5. Capture screenshots at section starts and ends.
6. Detect horizontal overflow.
7. Detect large unexplained vertical gaps.
8. Verify that every section contains visible text.
9. Verify that Contact and Footer appear.
10. Repeat on desktop and mobile.

Possible gap check:

* Measure the vertical distance between the bottom of one semantic section and the top of the next.
* Flag unexpected positive gaps above a reasonable threshold.
* Do not flag deliberate internal pinned scroll distance as a DOM gap.
* Also detect large ranges where all semantic content has opacity near zero.

Do not add brittle pixel-perfect assertions for moving particles.

Focus on layout structure.

---

# EMPTY VIEWPORT DETECTION

Add a development test that samples the page while scrolling.

At regular intervals, check whether the viewport contains:

* A visible heading
* A visible paragraph
* A visible button
* A visible major visual stage
* A visible canvas fallback

Flag scroll points where:

* More than approximately 80% of the viewport is empty background
* All semantic content is invisible
* No major visual object is present
* The blank state persists for more than a small transition distance

Use this as an audit tool, not as permanent production code.

---

# SECTION-SPECIFIC REVIEW

## HERO

Verify:

* Hero height is approximately one viewport.
* Scroll indicator disappears at the correct time.
* Hero does not leave a second empty spacer.
* Hero canvas fades naturally into About.
* Hero content does not remain fixed over About.

## ABOUT

Verify:

* The knight narrative height matches the five milestones.
* Each milestone has adequate but not excessive scroll distance.
* No empty gap exists between milestone transitions.
* The final Projects call-to-action appears before the pin ends.
* Mobile uses a shorter normal-flow experience.

## PROJECTS

Verify:

* Board reveal completes near the beginning of the section.
* The board does not remain empty before pieces appear.
* Interactive state begins promptly.
* Project details do not create invisible extra height.
* Closing the detail restores the board correctly.
* Skills transition begins immediately after the Projects conclusion.

## SKILLS

Verify:

* Cube assembly does not require an excessive empty scroll range.
* Domain content appears when the cube becomes interactive.
* Search and directory remain visible.
* Workflow content does not sit far below an oversized cube wrapper.
* Philosophy transition begins after content, not after a blank spacer.

## PHILOSOPHY

Verify:

* Five chapters divide the section height evenly and intentionally.
* Previous and next chapter fades overlap slightly.
* Geometry always provides a visual anchor.
* Final Contact transition appears before the section ends.
* Mobile chapters remain in normal flow.

## CONTACT

Verify:

* Portal and form appear together coherently.
* Portal does not create unused vertical space.
* Form height is content-driven.
* Success and error states preserve layout.
* Footer follows immediately after the conclusion.

---

# RESPONSIVE TIMELINE CONFIGURATION

Use responsive animation configurations.

Example conceptual structure:

```ts
const timelineConfig = {
  desktop: {
    pin: true,
    scrub: 1,
    stageViewportMultiplier: 0.75
  },
  laptop: {
    pin: true,
    scrub: 0.7,
    stageViewportMultiplier: 0.6
  },
  tablet: {
    pin: false,
    scrub: false
  },
  mobile: {
    pin: false,
    scrub: false
  }
};
```

Do not copy these values blindly.

Determine appropriate values from the existing content.

Keep the logic centralised rather than defining unrelated breakpoints in every component.

---

# BUILD AND VALIDATION

After fixing the layout, run:

```bash
npm run lint
npm run typecheck
npm run build
```

Run all existing tests.

Run Playwright tests if configured.

Do not claim success unless commands actually pass.

Inspect the production build, not only development mode.

Development and production animation timing can differ.

---

# REQUIRED FINAL RESULT

The final website must have:

* No unintentional large vertical gaps
* No blank pinned screens
* No duplicated transition spacing
* No content disappearing too early
* No section title appearing too late
* No section overlap
* No horizontal overflow
* No mobile `100vh` issues
* No invisible elements reserving layout space
* No duplicate GSAP pin spacers
* No multiple owners for one transition
* No broken reverse scrolling
* No delayed scene handoff that creates blank screens
* No footer gap
* No oversized mobile scroll narratives

The website should remain cinematic, but scrolling must feel natural and purposeful.

---

# DO NOT CHANGE

Do not change:

* Portfolio owner identity
* Section names
* Main project information
* Skill data
* Philosophy content
* Contact content
* Global narrative
* Core dark, gold and ivory palette
* Main 3D symbols
* Existing real links
* Existing working contact architecture

Do not replace meaningful content with shorter generic text merely to reduce height.

Fix layout and timing around the content.

---

# FINAL RESPONSE FORMAT

After completing the fixes, respond with:

1. A concise summary of the scroll and spacing problems discovered
2. The exact root causes
3. Sections affected
4. Files modified
5. Section-height changes
6. Sticky and ScrollTrigger changes
7. Mobile-specific changes
8. Laptop-height changes
9. Canvas lifecycle fixes
10. Transition simplifications
11. Empty-space fixes
12. Playwright screenshots or test outputs created
13. Lint result
14. Type-check result
15. Production-build result
16. Remaining limitations

Do not only describe recommendations.

Implement the fixes directly in the repository.

Do not perform a full redesign.

The task is complete only when the complete page has been manually and programmatically scrolled from top to bottom on desktop and mobile without unintended empty spaces or broken transitions.
