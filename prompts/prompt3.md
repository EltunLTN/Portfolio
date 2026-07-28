Continue developing the existing cinematic portfolio website.

This is **Phase 2** of a multi-phase project.

Phase 1 already established:

* Next.js App Router architecture
* TypeScript
* Tailwind CSS
* Global visual design system
* Cinematic loader
* Responsive site navigation
* Mobile navigation
* Interactive 3D probability die
* Cosmic hero environment
* Sacred geometry
* Custom cursor
* Magnetic buttons
* Sound-system preparation
* Reduced-motion support
* Performance adaptation
* WebGL fallback
* Placeholder sections

Do not recreate Phase 1.

Inspect the existing implementation before making changes.

Preserve all working functionality, visual consistency, accessibility behaviour and performance optimisations from Phase 1.

Do not rewrite stable components unless a change is genuinely necessary.

---

# PHASE 2 OBJECTIVE

Replace the existing About placeholder with a premium interactive section called:

```text
THE HALL OF DECISIONS
```

This section should present Eltun Jalilli’s identity, mindset and professional journey through a cinematic mythic chess environment.

The About section should feel like the visitor has left the cosmic probability chamber from the Hero section and entered an ancient architectural hall where every decision is represented by a chess move.

The primary visual guide is a white or ivory chess knight.

The knight represents:

* Unconventional thinking
* Strategic movement
* Intelligence
* Adaptability
* Progress through indirect paths
* Solving problems from unexpected angles

This section should communicate that the portfolio owner does not simply follow obvious paths. He analyses systems, calculates possibilities and chooses meaningful moves.

The experience should be sophisticated and philosophical, not game-like.

---

# PHASE 2 SCOPE

Build only:

1. Hero-to-About transition
2. About section architecture
3. Mythic chess hall environment
4. Interactive chess knight journey
5. Professional identity content
6. Mindset and philosophy content
7. Scroll-controlled milestone sequence
8. Chaos and Logic visual contrast
9. Personal traits and working principles
10. Responsive mobile adaptation
11. Accessible HTML alternative
12. Performance optimisation
13. Reduced-motion version
14. WebGL fallback
15. Smooth transition towards the Projects placeholder

Do not build the detailed Projects section yet.

Do not build the complete Rubik’s Cube Skills section yet.

Do not build the full Philosophy section yet.

Do not build the Contact portal yet.

---

# CORE NARRATIVE

The About section should tell this story:

1. The Hero section represents possibility.
2. The die represents uncertainty.
3. As the visitor scrolls, the die moves deeper into darkness.
4. A thin line of gold light appears.
5. The light becomes the edge of a chessboard tile.
6. Additional tiles appear.
7. The cosmic environment slowly transforms into an architectural chess hall.
8. A white knight becomes visible.
9. The knight begins travelling through the hall.
10. Every knight move reveals part of Eltun’s identity and journey.
11. The visitor moves from chaos toward structure.
12. The final knight move points towards the Projects section.

The experience should communicate:

```text
Chance creates the position.
Choice determines the move.
```

This sentence may appear during the transition, but it should not be overused elsewhere.

---

# SECTION IDENTITY

Use this section ID:

```text
about
```

Small section label:

```text
01 // ABOUT
```

Main title:

```text
THE HALL OF DECISIONS
```

Introductory statement:

```text
EVERY PATH BEGINS WITH UNCERTAINTY.
EVERY DIRECTION IS DEFINED BY A CHOICE.
```

Supporting paragraph:

```text
I build intelligent systems by combining analytical thinking, creative problem-solving and a deep curiosity about how complex ideas become useful technology.
```

Identity paragraph:

```text
I am Eltun Jalilli, an AI-focused software developer exploring machine learning, intelligent applications and the systems that connect data, logic and human decisions.
```

Use only this professional information.

Do not invent:

* Employers
* Clients
* Years of professional experience
* University names
* Company names
* Awards
* Revenue
* User counts
* Project metrics
* Job titles that were not provided

---

# DESIGN DIRECTION

The About section should resemble a combination of:

* A dark mythological temple
* A monumental chess hall
* A cosmic archive
* A mathematical observatory
* A silent strategic chamber
* An ancient structure rebuilt through technology

The environment must feel original.

Do not copy a scene from a film, game or existing website.

Avoid a medieval fantasy game appearance.

Avoid bright fantasy magic.

Avoid excessive stone textures.

Avoid making the section look like a chess application.

The scene should remain connected to the modern AI portfolio identity.

---

# VISUAL PALETTE

Continue using the Phase 1 colour system.

Primary colours:

* Obsidian black
* Deep navy
* Charcoal
* Soft ivory
* Antique gold
* Muted steel
* Very small amounts of dark crimson

The knight should use:

* Ivory stone
* Pale marble
* Brushed silver
* Or a controlled combination

The knight must clearly separate from the dark environment.

Do not make it pure white.

Use warm highlights and subtle age marks.

---

# ABOUT SECTION STRUCTURE

Create the section using modular components.

Suggested structure:

```text
src/
  components/
    about/
      AboutSection.tsx
      AboutCanvas.tsx
      AboutContent.tsx
      HallEnvironment.tsx
      ChessKnight.tsx
      KnightJourney.tsx
      JourneyMilestone.tsx
      DecisionPaths.tsx
      MindsetPanel.tsx
      PrinciplesGrid.tsx
      AboutProgress.tsx
      AboutFallback.tsx
      AboutTransition.tsx

  data/
    about.ts

  hooks/
    useAboutProgress.ts
    useKnightJourney.ts
```

Improve the structure if required.

Do not place all section logic in one component.

Keep rendering, content, animation and state management separated.

---

# HERO-TO-ABOUT TRANSITION

Connect the existing Hero section to the new About section.

When the user begins leaving the Hero:

1. Hero text slowly fades.
2. The die moves away from the camera.
3. The die rotation slows.
4. The cosmic fog becomes darker.
5. The sacred geometry expands and becomes less visible.
6. A thin horizontal golden line emerges.
7. The line becomes the edge of a chess tile.
8. Additional chess tiles appear from darkness.
9. The camera moves towards the new environment.
10. The About title becomes visible.

This transition should be smooth and continuous.

Do not abruptly hide the Hero canvas and display a new unrelated scene.

A practical implementation may use:

* Shared visual overlays
* Coordinated GSAP timelines
* One transition layer between canvases
* A CSS perspective transition
* Or a controlled handoff between separate scenes

Choose the most stable and performance-friendly method.

Do not force both full 3D scenes to render at maximum quality simultaneously for a long period.

Unload, pause or reduce the Hero scene when it is no longer visible.

---

# SCROLL ARCHITECTURE

The About section should have a controlled scroll narrative.

Suggested desktop height:

```text
400vh to 550vh
```

Use a sticky visual stage with changing content panels.

Do not create artificial scroll hijacking.

The browser’s normal scroll behaviour must remain intact.

Suggested structure:

* A tall outer section controls progress.
* A sticky inner viewport contains the chess environment.
* GSAP ScrollTrigger maps scroll progress to the sequence.
* HTML content panels become active at defined progress ranges.
* The knight movement is synchronised with those ranges.

The sequence should remain smooth when scrolling both forwards and backwards.

Do not assume the visitor only scrolls downward.

Animations must reverse cleanly.

---

# MYTHIC CHESS HALL

Create a restrained 3D hall.

Possible architectural elements:

* Tall abstract arches
* Repeating columns
* Large dark chess tiles
* Geometric openings
* Thin golden seams
* Floating dust
* Distant blue-black fog
* Symmetrical vanishing point
* Subtle ceiling geometry
* Faint mathematical inscriptions without readable scripture
* Controlled light beams

The architecture should imply sacred proportion and mathematical order.

Do not use literal religious buildings.

Do not copy a mosque, church, synagogue, temple or other real sacred building.

Do not use explicit religious symbols.

Use abstraction:

* Symmetry
* Arches
* Circular geometry
* Vertical light
* Repetition
* Proportion
* Silence
* Infinite perspective

The spiritual influence should be respectful and conceptual.

---

# CHESSBOARD DESIGN

The chessboard should not look like a standard wooden board.

Use:

* Large dark stone tiles
* Slight height variation
* Fine gold seams
* Soft reflections
* Minimal surface imperfections
* Controlled depth
* Subtle mist between distant tiles

The board may extend into the hall rather than existing as a small table.

Only the path used by the knight needs full visual detail.

Use lower-detail geometry in distant areas.

Do not create an entire expensive infinite board.

Use instancing or repeated geometry when appropriate.

---

# THE CHESS KNIGHT

The central 3D object is a chess knight.

Visual direction:

* Elegant
* Sculptural
* Intelligent
* Slightly ancient
* Highly recognisable
* Ivory or marble-like
* Small gold details
* Subtle cracks or age
* Soft metallic reflection
* No cartoon proportions

The knight should be visually strong but not enormous.

Use a lightweight optimised model or a carefully constructed geometry.

If an external model is used:

* Optimise it
* Compress it
* Document its source
* Ensure licensing permits use
* Add a fallback
* Avoid excessive polygon count

If a suitable model is unavailable, build a simplified stylised knight.

Do not block implementation while waiting for a perfect external asset.

---

# KNIGHT MOVEMENT

The knight must move according to legal chess knight movement.

A knight moves:

* Two squares in one direction
* One square perpendicular to that direction

Create a predefined route across the board.

Do not calculate a random route during normal scrolling.

Use a carefully designed deterministic path aligned with the milestone sequence.

Example conceptual route:

```text
b1 → c3 → e4 → f6 → h5
```

You may use a different legal route if it works better with the composition.

Every transition between coordinates must be a legal knight move.

The knight animation should contain:

1. Small anticipation movement
2. Controlled lift
3. Curved travel path
4. Slight body rotation
5. Soft landing
6. Small dust or light response
7. Camera adjustment
8. Milestone reveal

Do not make the knight jump like a cartoon character.

The movement should feel sculptural and ceremonial.

Use easing that suggests weight.

Do not add unrealistic bounces.

---

# KNIGHT PATH VISUALISATION

Show the route subtly.

Possible visual elements:

* Thin golden trail
* Temporary illuminated tile edges
* Coordinate labels
* A fading geometric arc
* Small light points marking previous moves

The path should not remain permanently bright.

Previous moves may stay visible as faint traces.

Do not create a bright game-board overlay.

Use chess coordinates carefully and consistently.

---

# CAMERA MOVEMENT

The camera should guide attention but remain comfortable.

Suggested progression:

1. Wide view of the hall
2. Slow approach towards the knight
3. Slight side tracking during the first move
4. Controlled overhead angle during the second stage
5. Lower cinematic angle during the mindset section
6. Wider final composition before Projects

Avoid:

* Rapid rotation
* Camera shaking
* Extreme zoom
* Sudden perspective changes
* First-person movement
* Motion that causes nausea

Camera movement must be subtle on mobile.

Reduced-motion mode should use a stable camera.

---

# ABOUT JOURNEY STAGES

Create five narrative stages.

Store them in a central typed data file.

Use this content.

## STAGE 1 — CURIOSITY

Coordinate label:

```text
B1
```

Small label:

```text
ORIGIN // CURIOSITY
```

Title:

```text
QUESTION THE OBVIOUS
```

Description:

```text
My journey begins with curiosity: understanding how systems work, why patterns appear and how difficult problems can be approached from a different angle.
```

Symbolic meaning:

* The starting square
* Curiosity before expertise
* The first question

Visual response:

* The first tile becomes visible
* The knight emerges from darkness
* A faint circular geometry forms behind it

---

## STAGE 2 — LOGIC

Coordinate label:

```text
C3
```

Small label:

```text
FOUNDATION // LOGIC
```

Title:

```text
BUILD THE STRUCTURE
```

Description:

```text
Programming taught me to transform abstract ideas into precise instructions, repeatable processes and working systems.
```

Symbolic meaning:

* Moving beyond the obvious
* Building technical foundations
* Converting thought into structure

Visual response:

* Nearby tiles align
* Thin code-like lines appear briefly
* Architectural columns become clearer

Do not use Matrix-style code rain.

---

## STAGE 3 — INTELLIGENCE

Coordinate label:

```text
E4
```

Small label:

```text
EVOLUTION // INTELLIGENCE
```

Title:

```text
LEARN FROM PATTERNS
```

Description:

```text
Machine learning expanded that perspective by showing how systems can discover patterns, estimate possibilities and improve decisions through data.
```

Symbolic meaning:

* Learning
* Pattern recognition
* Probability
* Moving from fixed rules to adaptive systems

Visual response:

* A soft network of points appears
* Several possible paths become briefly visible
* One path is selected and the others fade

Avoid generic glowing AI brain imagery.

---

## STAGE 4 — CREATION

Coordinate label:

```text
F6
```

Small label:

```text
PRACTICE // CREATION
```

Title:

```text
TURN IDEAS INTO PRODUCTS
```

Description:

```text
I am most engaged when an idea becomes something functional: an intelligent application, an experimental model or a useful interface that solves a real problem.
```

Symbolic meaning:

* Building
* Experimentation
* Connection between models and users
* Transforming theory into working products

Visual response:

* Floating fragments connect into a clean interface frame
* The knight’s tile receives a stronger gold outline
* The hall becomes more structured

Do not show fake application screenshots.

---

## STAGE 5 — DIRECTION

Coordinate label:

```text
H5
```

Small label:

```text
DIRECTION // AI ENGINEERING
```

Title:

```text
DESIGN THE NEXT MOVE
```

Description:

```text
My current direction is AI engineering: combining machine learning, software architecture and product thinking to create reliable intelligent systems.
```

Symbolic meaning:

* Current focus
* Forward direction
* Strategy
* Preparation for future projects

Visual response:

* The final path illuminates
* A distant doorway appears
* The doorway points towards the Projects section
* The knight faces forward

---

# ABOUT MAIN CONTENT PANEL

Create a readable HTML content layer that works alongside the 3D scene.

The main identity panel should include:

Small label:

```text
THE PLAYER BEHIND THE SYSTEM
```

Heading:

```text
I DO NOT FOLLOW STRAIGHT LINES.
```

Body:

```text
The most interesting solutions are rarely found through the most obvious route. Like a knight on a chessboard, I approach problems by changing perspective, connecting distant ideas and looking for paths that are not immediately visible.
```

Second paragraph:

```text
My work sits between analytical reasoning and creative experimentation. I care about how a system performs, but also why it should exist, who it helps and how clearly people can interact with it.
```

Keep paragraphs concise and readable.

Do not cover the scene with large amounts of text.

---

# CHAOS AND LOGIC SEQUENCE

Add one visual contrast moment between the second and third milestones.

This is not a user choice that changes the website.

It is a visual philosophical sequence.

Display two abstract directions:

```text
CHAOS
```

and:

```text
LOGIC
```

Chaos side:

* Misaligned lines
* Fragmented tiles
* Irregular movement
* Muted crimson detail
* Unresolved connections

Logic side:

* Symmetry
* Aligned geometry
* Structured paths
* Gold detail
* Stable composition

The knight should not simply choose one and reject the other.

Instead, communicate that intelligence transforms chaos into structure.

Use this statement:

```text
CHAOS IS NOT THE OPPOSITE OF ORDER.
IT IS THE MATERIAL FROM WHICH ORDER IS BUILT.
```

During the sequence:

1. Fragmented geometry appears.
2. The knight enters the centre.
3. The fragments begin aligning.
4. The distinction between chaos and logic becomes a transformation.
5. The environment resolves into the next milestone.

Do not create a red-pill or blue-pill reference.

Do not link to The Matrix.

Do not use pills as visual objects.

---

# WORKING PRINCIPLES

After the knight journey, show four concise principles.

Section label:

```text
OPERATING PRINCIPLES
```

Principle 1:

```text
THINK IN SYSTEMS
```

Description:

```text
Understand the relationships, constraints and consequences behind every component.
```

Principle 2:

```text
BUILD WITH PURPOSE
```

Description:

```text
Technology should solve a meaningful problem rather than exist only as a demonstration.
```

Principle 3:

```text
TEST ASSUMPTIONS
```

Description:

```text
Good ideas become reliable only when they are questioned, measured and improved.
```

Principle 4:

```text
KEEP LEARNING
```

Description:

```text
Every project is both a result and a new source of questions.
```

Display them using elegant architectural panels or coordinate cards.

Do not use generic bright feature cards.

Possible visual style:

* Thin borders
* Dark translucent surfaces
* Small coordinate numbers
* Minimal icons
* Large negative space
* Subtle hover depth

Use Lucide icons only if they add clarity.

Do not use decorative icons for every line.

---

# PERSONAL TRAITS

Add a small supporting visual group.

Label:

```text
CORE TRAITS
```

Use these traits:

```text
ANALYTICAL
CURIOUS
STRATEGIC
ADAPTIVE
PERSISTENT
CREATIVE
```

Display them as:

* Chess coordinates
* Engraved labels
* Small orbiting words
* Or restrained typographic markers

Do not use animated percentage skill bars.

Do not assign fake numerical scores.

---

# SECTION PROGRESS INDICATOR

Create a subtle journey progress indicator.

Possible format:

```text
B1 — C3 — E4 — F6 — H5
```

Behaviour:

* Current coordinate becomes brighter
* Completed coordinates remain faintly visible
* Upcoming coordinates remain muted
* Clicking a coordinate may scroll to its stage
* Keyboard navigation must work

Keep it compact.

Do not make it look like a slideshow pagination control.

On mobile, the progress indicator may become a horizontal scrollable row or compact vertical marker.

---

# CONTENT ACTIVATION

Each journey stage should activate based on scroll progress.

When active:

* Label becomes visible
* Title reveals
* Description appears
* Coordinate is highlighted
* Knight arrives at the corresponding tile
* Environment reacts
* Previous panel fades or moves away

Avoid abrupt switching.

Use opacity, restrained translation and controlled depth.

Do not animate large blocks of text letter by letter.

When scrolling backwards:

* Previous stage returns correctly
* Knight reverses its route
* Coordinate indicators update
* Environment state reverses without visual glitches

---

# HTML AND CANVAS RESPONSIBILITIES

Critical content must remain in HTML.

HTML should contain:

* Section labels
* Titles
* Paragraphs
* Milestones
* Principles
* Progress controls
* Accessible coordinate navigation

Canvas may contain:

* Hall
* Knight
* Board
* Fog
* Dust
* Geometry
* Light
* Visual path
* Camera movement

Do not render important readable text only inside WebGL.

---

# MOBILE EXPERIENCE

Do not attempt to reproduce the full desktop experience unchanged on mobile.

Create a carefully adapted mobile version.

Mobile structure:

1. Short Hero-to-About transition
2. Simplified hall background
3. Smaller stable knight
4. Vertical milestone cards
5. Knight moves only at major stage changes
6. Minimal camera movement
7. Reduced fog and particles
8. Lower DPR
9. No pointer parallax
10. Touch-friendly coordinate navigation

Possible mobile layout:

* Sticky small 3D stage at the top
* Scrollable HTML milestone content below
* Or alternating visual and content blocks

Choose the option that gives the best performance and readability.

Do not make users scroll through an excessively long empty cinematic area on mobile.

Target mobile section length:

```text
250vh to 350vh
```

Adjust based on implementation quality.

---

# TABLET EXPERIENCE

Tablet should preserve more of the cinematic hall than mobile.

Use:

* Reduced particle count
* Simpler shadows
* Moderate camera movement
* Touch interactions
* Responsive text width
* Simplified architecture
* Lower detail in distant geometry

Test both portrait and landscape orientations.

---

# REDUCED-MOTION MODE

When reduced motion is enabled:

* Skip complex Hero-to-About camera travel
* Use a crossfade between environments
* Keep the knight static or move it only through short fades
* Disable continuous dust animation where appropriate
* Disable long camera tracking
* Display all milestones as readable content blocks
* Keep coordinate navigation functional
* Use simple opacity transitions
* Preserve the complete story

Do not hide the chess concept.

Do not remove important content.

---

# PERFORMANCE

Performance remains a priority.

Implement:

* Dynamic import for AboutCanvas
* Lazy activation when the section approaches the viewport
* Pausing or reducing the Hero canvas after it leaves view
* Adaptive particle counts
* Instanced board tiles where useful
* Shared geometry
* Shared materials
* Limited real-time shadows
* DPR limits
* Frustum culling
* Minimal post-processing
* Efficient GSAP timelines
* ScrollTrigger cleanup
* No React state updates on every animation frame

Do not render the Hero and About scenes at maximum quality indefinitely.

Use visibility or intersection state to manage rendering.

Possible states:

```text
inactive
preparing
active
leaving
paused
```

Keep state transitions predictable.

---

# LIGHTING PERFORMANCE

Use a limited lighting setup.

Suggested:

* One primary directional or spot light
* One soft ambient or hemisphere light
* One subtle gold accent light
* Baked or simulated contact shadow where possible

Avoid many shadow-casting lights.

On lower quality levels:

* Disable real-time shadows
* Use material shading and fake contact shadows
* Reduce environment-map quality

---

# FOG AND PARTICLES

Use fog to create depth.

Keep it subtle.

Particles should resemble:

* Dust
* Fine stone particles
* Tiny distant light fragments

Do not create snow, fireflies or magical sparks.

Particle count must depend on the quality level.

Use buffers or instancing.

Do not create each particle as a React component.

---

# WEBGL FALLBACK

If WebGL is unavailable or the About canvas fails:

Display:

* A layered static chess hall background
* A CSS-rendered chess path
* A knight silhouette or optimised static image
* All milestone content
* Coordinate progress
* Chaos-to-order sequence using CSS
* Working navigation

Do not display an empty section.

Do not expose technical error messages.

The fallback should still feel designed.

---

# ASSET HANDLING

Create folders if required:

```text
public/
  models/
    chess/
  textures/
    chess/
    architecture/
  images/
    fallbacks/
```

If you use temporary procedural assets:

* Document where higher-quality assets could be inserted
* Ensure the procedural implementation is polished
* Do not leave broken paths
* Do not depend on unavailable external URLs

All assets should be local or safely imported.

Optimise textures.

Prefer:

* WebP
* AVIF
* Compressed GLTF or GLB
* Reasonable resolutions

Do not add very large files unnecessarily.

---

# SOUND PREPARATION

The sound system from Phase 1 may be extended.

Possible optional About sounds:

* Soft stone movement
* Restrained knight landing
* Low room ambience
* Quiet architectural resonance

Sound must remain disabled by default.

Do not autoplay.

Do not create sound on every tiny scroll movement.

Trigger sounds only at meaningful milestone transitions and only after the user has enabled sound.

Prevent rapid repeated playback while scrolling back and forth.

If files are missing, fail silently.

---

# CUSTOM CURSOR STATES

Extend the existing custom cursor.

Possible About states:

Over the knight:

```text
FOLLOW THE MOVE
```

Over coordinate navigation:

```text
GO TO POSITION
```

Over the final transition:

```text
ENTER PROJECTS
```

Keep cursor labels concise.

Disable these labels on touch devices.

Do not overload the cursor with long text.

---

# NAVIGATION INTEGRATION

The header’s About link must correctly activate during the About section.

Update active-section detection if required.

Ensure:

* Direct navigation to `#about` works
* Browser refresh with the hash works
* The fixed header does not cover the title
* Keyboard navigation remains functional
* Mobile menu closes correctly
* Smooth scrolling respects reduced motion

Do not break other placeholder links.

---

# PROJECTS TRANSITION PREPARATION

At the end of the About section, prepare a transition towards Projects.

Final text:

Small label:

```text
THE NEXT POSITION
```

Main statement:

```text
IDEAS BECOME MEANINGFUL WHEN THEY BECOME REAL.
```

Supporting text:

```text
The next chamber contains the systems, experiments and products built from these principles.
```

Button:

```text
ENTER THE PROJECT BOARD
```

Click behaviour:

* Scroll to the Projects placeholder
* Trigger a subtle forward light movement
* Do not build the full Projects chessboard yet

Visual preparation:

* The distant doorway opens slightly
* Dark silhouettes of chess pieces may appear
* Keep them abstract
* Do not reveal detailed project content

---

# DATA CONFIGURATION

Create a typed data file such as:

```text
src/data/about.ts
```

Store:

* Intro content
* Journey stages
* Coordinates
* Principles
* Traits
* Final transition content

Suggested type:

```ts
type JourneyStage = {
  id: string;
  coordinate: string;
  label: string;
  title: string;
  description: string;
  position: [number, number, number];
  cameraPosition?: [number, number, number];
  progressRange: [number, number];
};
```

Improve the types if required.

Do not hardcode the same content in multiple components.

---

# SCROLLTRIGGER MANAGEMENT

Use GSAP ScrollTrigger carefully.

Requirements:

* Register plugins only on the client
* Scope animations using GSAP context
* Clean up triggers on unmount
* Refresh after layout changes
* Avoid duplicate triggers in React Strict Mode
* Recalculate when responsive layout changes
* Use `matchMedia()` or equivalent responsive logic
* Avoid excessive trigger count
* Avoid pinning conflicts
* Ensure hash navigation still works

Do not create one ScrollTrigger for every small decorative element.

Use a small number of coordinated timelines.

---

# LOADING STRATEGY

Do not block the full page loader again for About assets.

Instead:

* Preload essential About assets after the Hero becomes interactive
* Lazy-load heavy assets when the user approaches the About section
* Show a subtle local fallback during preparation
* Keep HTML content available immediately
* Avoid visible layout shifts

The user should not see a second full-screen loading screen.

---

# ACCESSIBILITY

Implement:

* Semantic section structure
* Correct heading hierarchy
* Keyboard-accessible coordinate progress
* Clear focus indicators
* Screen-reader labels
* Reduced-motion support
* Accessible descriptions of the visual journey
* HTML alternatives for canvas content
* No critical information communicated by colour alone

Add a visually hidden description similar to:

```text
A symbolic chess knight moves through five positions representing curiosity, logic, intelligence, creation and direction.
```

The progress navigation should indicate the active step using appropriate ARIA attributes.

Do not cause screen readers to announce decorative movement repeatedly.

---

# CONTENT READABILITY

Ensure:

* Text does not become unreadable over the canvas
* Content width remains controlled
* Line lengths are comfortable
* Background contrast is sufficient
* Active and inactive content are visually distinct
* Text remains selectable
* Content does not move while the user is reading it
* Motion does not obscure paragraphs

Use dark gradient overlays behind text where necessary.

Do not rely only on text shadows.

---

# VISUAL RESTRICTIONS

Do not add:

* Full chess matches
* Chess clocks
* Opponent characters
* Kings fighting
* Battle scenes
* Weapons
* Blood
* Fantasy creatures
* Dragons
* Angels
* Demons
* Explicit religious imagery
* Scripture
* Tarot imagery
* Casino elements
* Playing cards
* Matrix references
* Red pill or blue pill objects
* Excessive glowing runes
* Bright spell effects
* Random statues
* Large AI brains
* Robot heads
* Generic holographic dashboards
* Skill percentages
* Fake timeline dates
* Fake career achievements

Every visual element must support the narrative of decisions, systems and growth.

---

# IMPLEMENTATION ORDER

Follow this order:

1. Inspect the existing Phase 1 code.
2. Confirm that the production build currently succeeds.
3. Review existing animation and performance architecture.
4. Create typed About data.
5. Create About section HTML structure.
6. Add sticky scroll architecture.
7. Build the Hero-to-About transition.
8. Build the procedural chessboard.
9. Build or integrate the chess knight.
10. Create the hall architecture.
11. Add lighting and fog.
12. Create the deterministic legal knight path.
13. Connect knight movement to scroll progress.
14. Create journey milestone panels.
15. Add coordinate progress navigation.
16. Add Chaos-to-Logic transformation.
17. Add the identity content panel.
18. Add operating principles.
19. Add core traits.
20. Add the Projects transition panel.
21. Implement mobile adaptation.
22. Implement tablet adaptation.
23. Implement reduced-motion behaviour.
24. Implement WebGL fallback.
25. Extend custom cursor states.
26. Extend optional sound architecture.
27. Optimise rendering visibility.
28. Test reverse scrolling.
29. Test navigation hashes.
30. Test accessibility.
31. Run linting.
32. Run the production build.
33. Fix all errors.

---

# FINAL VALIDATION CHECKLIST

Before considering Phase 2 complete, verify:

* Phase 1 still works.
* The loader still works.
* The Hero die still works.
* Navigation still works.
* The About placeholder has been replaced.
* Other placeholders remain intact.
* The Hero-to-About transition is smooth.
* The About title is readable.
* The chess hall loads correctly.
* The knight is clearly recognisable.
* All knight moves are legal chess moves.
* The knight path follows the milestone order.
* Scroll-forward behaviour works.
* Scroll-backward behaviour works.
* Content panels activate correctly.
* Coordinates update correctly.
* The Chaos-to-Logic sequence is understandable.
* The principles section is readable.
* The final Projects transition works.
* Mobile scrolling does not feel excessively long.
* Mobile text does not overlap the knight.
* Tablet layouts work in both orientations.
* Reduced-motion mode works.
* WebGL fallback works.
* No second full-screen loader appears.
* The Hero canvas is paused or reduced when appropriate.
* The About canvas does not render unnecessarily.
* Particle counts adapt to performance.
* No major frame-rate problems occur.
* No horizontal overflow exists.
* There are no hydration errors.
* There are no uncaught runtime errors.
* ScrollTrigger instances are cleaned up.
* Hash navigation works.
* Keyboard navigation works.
* Focus styles are visible.
* Active milestone state is accessible.
* All visible text is in English.
* No invented personal information appears.
* The Projects section remains a placeholder.
* `npm run build` succeeds.

---

# FINAL RESPONSE FORMAT

After implementation, provide:

1. A concise summary of the completed Phase 2 work
2. The major files created
3. The major files modified
4. A description of the chess-knight path
5. A description of mobile and reduced-motion behaviour
6. Any assets used and their sources
7. Any procedural fallbacks used
8. Confirmation that the production build succeeded
9. Any known limitations

Do not only provide an implementation plan.

Implement the complete Phase 2 directly in the repository.

Do not proceed to Phase 3.

Phase 2 should end with a polished, stable and cinematic About experience that connects naturally to the existing Hero and prepares the website for the future Projects section.
