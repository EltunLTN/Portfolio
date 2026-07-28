Build **Phase 1** of a cinematic, interactive 3D portfolio website for an AI engineer and software developer.

Do not attempt to build the entire portfolio in this phase. The full project will be developed through multiple sequential prompts. This phase must establish a clean, stable and extensible foundation that later phases can build upon without major refactoring.

---

# PROJECT IDENTITY

Portfolio owner:

* Name: Eltun Jalilli
* Alias: PROBABIL
* Professional identity: AI Engineer, Machine Learning Developer and Software Engineer
* Main interests: artificial intelligence, machine learning, programming, probability, chess, Rubik’s Cube, philosophy, mythology, faith-inspired symbolism and intelligent systems

The portfolio should not look like a normal developer template.

It should feel like entering a mysterious digital universe where probability, logic, strategy, creation and intelligence are connected.

The design must be:

* Cinematic
* Premium
* Philosophical
* Dark
* Intelligent
* Minimal but visually powerful
* Highly polished
* Interactive
* Responsive
* Performance-conscious

All visible website content must be written in English.

---

# PHASE 1 SCOPE

In this phase, build only:

1. Project foundation
2. Global architecture
3. Global design system
4. Cinematic loading screen
5. Responsive navigation
6. Hero section
7. Interactive 3D probability die
8. Cosmic environment
9. Sacred geometry layer
10. Hero animations
11. Custom cursor
12. Reusable interactive buttons
13. Sound-system preparation
14. Reduced-motion support
15. Performance adaptation
16. WebGL fallback
17. Empty placeholder sections for future phases
18. SEO and metadata foundation

Do not build the detailed About, Projects, Skills, Philosophy or Contact sections yet.

Create only minimal placeholders for those future sections.

---

# REQUIRED TECHNOLOGIES

Use:

* Next.js
* App Router
* React
* TypeScript
* Tailwind CSS
* Three.js
* React Three Fiber
* Drei
* GSAP
* GSAP ScrollTrigger
* Framer Motion
* Lucide React

Use GSAP for:

* Cinematic timelines
* Hero entrance animation
* Scroll-based animation
* Loading-screen transitions
* Complex sequential animations

Use Framer Motion for:

* Navigation transitions
* Mobile-menu transitions
* Button micro-interactions
* Lightweight interface animation

Do not use GSAP and Framer Motion to control the same element.

Use the latest stable package versions that are compatible with the project.

---

# PROJECT CREATION

If the repository is empty, initialise a new Next.js project using:

* TypeScript
* App Router
* Tailwind CSS
* ESLint
* src directory
* Import aliases

If a Next.js project already exists, inspect the current structure before modifying it.

Do not delete useful existing files unnecessarily.

Ensure that all dependencies are installed correctly.

The final project must run with:

```bash
npm install
npm run dev
```

The production build must succeed with:

```bash
npm run build
```

---

# ARCHITECTURE

Create a modular structure similar to:

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css

  components/
    layout/
      SiteHeader.tsx
      MobileMenu.tsx
      SmoothScrollProvider.tsx
      PageTransition.tsx

    loading/
      CinematicLoader.tsx
      LoadingGeometry.tsx

    hero/
      HeroSection.tsx
      HeroContent.tsx
      HeroCanvas.tsx
      ProbabilityDie.tsx
      CosmicEnvironment.tsx
      SacredGeometry.tsx
      HeroScrollIndicator.tsx
      ProbabilityPhrase.tsx

    navigation/
      StandardNavigation.tsx
      CubeNavigationPlaceholder.tsx

    effects/
      CustomCursor.tsx
      BackgroundNoise.tsx
      GlobalAtmosphere.tsx

    audio/
      SoundToggle.tsx
      AudioProvider.tsx

    ui/
      MagneticButton.tsx
      SectionLabel.tsx
      GlassPanel.tsx
      StatusLabel.tsx

    sections/
      FutureSectionPlaceholder.tsx

  hooks/
    useReducedMotion.ts
    useDevicePerformance.ts
    usePointerDevice.ts
    useMousePosition.ts
    useWebGLSupport.ts

  lib/
    constants.ts
    navigation.ts
    animations.ts
    performance.ts
    utils.ts

  types/
    index.ts

public/
  audio/
  images/
  models/
  textures/
```

This structure may be improved when necessary.

Do not place the complete application inside one large component.

Keep each component focused and reusable.

---

# DESIGN CONCEPT

The website should combine the atmosphere of:

* A cosmic observatory
* A mythological temple
* A chess chamber
* An artificial intelligence laboratory
* A philosophical archive
* A mathematical universe

The primary visual symbol is a floating 3D die.

The die represents:

* Probability
* Uncertainty
* Fate
* Decision-making
* Mathematical systems
* Risk
* Possibility
* Creation

The die must not look like a casino object.

It must feel like an ancient mathematical artefact.

---

# DESIGN SYSTEM

Create reusable CSS variables.

Use a visual palette based on:

```css
--background-primary: #07080a;
--background-secondary: #0b1018;
--surface-primary: #11151c;
--surface-glass: rgba(15, 19, 26, 0.62);

--text-primary: #f0eee8;
--text-secondary: #969ba5;
--text-muted: #666c76;

--gold-primary: #c5a66a;
--gold-light: #e0ca96;
--gold-dark: #78603a;

--crimson-accent: #6b2834;

--border-subtle: rgba(240, 238, 232, 0.1);
--border-gold: rgba(197, 166, 106, 0.3);

--glow-gold: rgba(197, 166, 106, 0.25);
--shadow-dark: rgba(0, 0, 0, 0.65);
```

These exact values may be adjusted slightly if required for visual quality.

Do not use pure black as the only background.

Do not use pure white for large areas of text.

Use gold carefully as an accent rather than filling the page with gold.

Use muted crimson only in very small details.

---

# TYPOGRAPHY

Use no more than three font families.

Use:

1. A sophisticated serif font for cinematic titles
2. A clean sans-serif font for body text and navigation
3. A monospace font for technical labels

Suggested typography roles:

Serif:

* ELTUN JALILLI
* PROBABIL
* Major statements
* Philosophical quotes
* Future section titles

Sans-serif:

* Body text
* Navigation
* Buttons
* Descriptions

Monospace:

* System labels
* Coordinates
* Status text
* Small metadata
* Loading text

Load fonts through an optimised Next.js font solution.

Avoid layout shifts caused by font loading.

---

# GLOBAL PAGE BACKGROUND

Create a layered background using a combination of CSS and the hero canvas.

The global background should contain:

1. Near-black radial gradient
2. Deep navy secondary gradient
3. Very subtle film grain
4. Soft vignette
5. Faint stars
6. Barely visible mathematical lines
7. Slow fog or cosmic haze

Do not cover the entire screen with bright particles.

Do not create a distracting star field.

The background should remain subtle enough for text readability.

Prefer CSS effects for static atmosphere.

Use WebGL only where it provides meaningful visual value.

---

# CINEMATIC LOADER

Create a full-screen cinematic loading screen.

The loading screen must contain:

* Near-black background
* Thin sacred geometry symbol
* Central loading percentage
* Small system label
* Subtle rotating ring
* Fine gold lines
* Soft glow
* Minimal atmosphere

Use this exact visible text:

```text
INITIALISING PROBABILITY ENGINE
```

Secondary text:

```text
ORDER EMERGES FROM UNCERTAINTY
```

Use British spelling: “INITIALISING”.

The loader must connect to actual loading progress where reasonably possible.

Do not force a long artificial delay.

When loading completes, animate this sequence:

1. Loading percentage reaches 100.
2. Outer geometry slows down.
3. Geometry lines contract towards the centre.
4. The centre becomes a small golden point.
5. The golden point expands.
6. The hero environment appears behind it.
7. The loader fades out.
8. The 3D die becomes visible.
9. Hero text begins its entrance sequence.

The transition should feel continuous.

It should not look like one screen suddenly disappearing before another appears.

Use session storage so that the complete loading sequence does not repeat unnecessarily during the same browser session.

If the user has reduced motion enabled:

* Skip complex geometry movement
* Use a simple short fade transition
* Do not force the user to watch the full intro

Ensure that the loader can never remain stuck permanently.

Provide a safe fallback timeout only as protection against failed assets.

---

# HERO SECTION

Create a full-screen hero section.

Use a stable viewport-height implementation that works correctly on mobile browsers.

The hero composition should include:

* Text content on the left
* 3D die slightly right of centre
* Strong negative space
* Cosmic background
* Sacred geometry behind the die
* Minimal system metadata
* Scroll indicator at the bottom
* Sound toggle
* Navigation at the top

The hero must remain readable on every device.

---

# HERO CONTENT

Use this exact English content.

Small top label:

```text
PROBABILITY // INTELLIGENCE // CREATION
```

Main name:

```text
ELTUN JALILLI
```

Alias:

```text
PROBABIL
```

Main statement:

```text
I TURN UNCERTAINTY
INTO SYSTEMS.
```

Supporting paragraph:

```text
AI engineer and software developer exploring the space between probability, logic, strategy and creation.
```

Primary button:

```text
EXPLORE THE UNIVERSE
```

Secondary button:

```text
VIEW MY WORK
```

Quote:

```text
“God does not play dice.”
```

Response below the quote:

```text
Perhaps. But every creation begins with possibility.
```

The second sentence must be visually separated from the Einstein quote.

Do not imply that Einstein said the second sentence.

Add a small source label near the quote:

```text
— ALBERT EINSTEIN
```

Do not add additional biography information in this phase.

---

# HERO TYPOGRAPHY LAYOUT

Desktop layout:

* Left-align the main content
* Keep the name large but controlled
* Make PROBABIL the strongest identity element
* Place the supporting paragraph below the main statement
* Place buttons side by side
* Keep the quote in a separate lower content area
* Position the die on the right without covering the text

Mobile layout:

* Move the die higher or behind the text
* Reduce die size
* Keep text highly readable
* Stack buttons vertically or wrap them cleanly
* Keep sufficient spacing below the navigation
* Do not allow the quote to become too small

Use responsive typography with `clamp()` where appropriate.

Avoid oversized text that creates horizontal overflow.

---

# HERO ENTRANCE ANIMATION

Build one controlled GSAP timeline.

Animate in this order:

1. The small system label fades in.
2. ELTUN JALILLI appears.
3. PROBABIL becomes visible with stronger emphasis.
4. The main statement appears line by line.
5. Supporting text fades upwards.
6. Primary and secondary buttons appear.
7. The quote appears.
8. Small metadata becomes visible.
9. Scroll indicator begins animating.

The animation should be elegant and restrained.

Do not animate every letter with a long delay.

The user should be able to read and interact with the page quickly.

Avoid excessive blur animation because it can be expensive.

---

# THREE-DIMENSIONAL DIE

Create a custom 3D probability die.

The die should look like:

* Dark obsidian
* Aged stone
* Dark ivory
* Ancient metal
* Or a controlled combination of these materials

Preferred direction:

* Dark obsidian body
* Slightly rounded edges
* Recessed gold or aged ivory pips
* Soft scratches
* Fine surface imperfections
* Controlled reflections
* Thin gold edge illumination
* Strong silhouette

Do not use a bright white casino die.

Do not use red casino pips.

Do not use casino or gambling imagery.

The die should resemble an intelligent artefact discovered inside an ancient cosmic machine.

---

# DIE GEOMETRY

Build the die using either:

* Rounded box geometry with custom pips
* An optimised GLTF model
* Procedural geometry
* A reusable custom shader only if necessary

Prefer a lightweight solution.

Ensure that:

* The corners are rounded
* The die has all six correct faces
* Pip arrangements are mathematically correct
* Opposite faces follow the standard rule and sum to seven
* Pips are visibly recessed or embedded
* Materials are shared where possible
* Geometry is not excessively complex

Do not load a huge unoptimised model.

If using a model, include a procedural fallback.

---

# DIE IDLE ANIMATION

The die should float in space.

Idle behaviour:

* Slow rotation
* Very small vertical floating motion
* Subtle orientation variation
* Slightly irregular timing
* No perfect robotic loop
* No rapid motion
* No physics engine required

The movement should feel like the die exists in a weak gravitational field.

Do not update React state on every animation frame.

Use React Three Fiber animation loops and refs.

---

# POINTER INTERACTION

On desktop pointer devices:

* The die gently responds to cursor position
* The camera shifts slightly
* The sacred geometry layer moves with lower intensity
* Background depth layers respond subtly
* The die rotates slightly towards the pointer

Keep all movement restrained.

Do not create aggressive parallax.

Do not allow the die to leave the intended composition.

On touch devices:

* Disable cursor-based parallax
* Keep touch interaction enabled
* Preserve stable performance

---

# DIE HOVER STATE

When the pointer is over the die:

* Increase the gold edge light slightly
* Change the custom cursor state
* Reveal a small interface label
* Slightly reduce idle rotation speed

Use this exact label:

```text
ROLL POSSIBILITY
```

Do not use casino-related language.

---

# DIE ACTIVATION

The user must be able to activate the die by:

* Clicking
* Tapping
* Pressing Enter
* Pressing Space when focused

When activated:

1. Temporarily disable repeated activation.
2. Increase rotation speed.
3. Rotate the die through a controlled cinematic sequence.
4. Trigger a soft golden pulse.
5. Slightly brighten the sacred geometry.
6. Settle the die into a random predefined orientation.
7. Reveal one philosophical phrase.
8. Keep the phrase visible briefly.
9. Fade the phrase out.
10. Return the die to idle motion.

Use only this predefined phrase list:

```text
CHANCE CREATES THE POSITION.
CHOICE DETERMINES THE MOVE.
UNCERTAINTY IS NOT DISORDER.
EVERY SYSTEM BEGINS AS A QUESTION.
LOGIC IS THE ARCHITECTURE OF CHAOS.
POSSIBILITY PRECEDES CREATION.
THE UNKNOWN IS A SPACE FOR DESIGN.
ORDER IS BUILT, NOT DISCOVERED.
```

Do not use an API to generate phrases.

Select randomly from the local list.

Prevent the same phrase from appearing twice consecutively when possible.

Add an interaction cooldown to prevent users from triggering the animation repeatedly.

Do not create scoring, winnings, levels or gambling mechanics.

---

# ACCESSIBLE DIE INTERACTION

The die must not exist only as an inaccessible canvas object.

Add an accessible HTML control connected to the die interaction.

Requirements:

* Keyboard-focusable
* Clear ARIA label
* Enter and Space support
* Visible focus state
* Screen-reader description
* Announce the selected phrase using an ARIA live region

Suggested ARIA label:

```text
Roll the probability die to reveal a philosophical statement
```

The decorative canvas should not duplicate screen-reader content.

---

# COSMIC ENVIRONMENT

Build a restrained cosmic environment.

Include:

* Faint dust particles
* Distant stars
* Subtle orbit paths
* Slow-moving cosmic haze
* Soft light source
* Minimal geometric structures
* Very faint distorted space-time grid
* Controlled depth

Do not add:

* Bright galaxies covering the screen
* Large planets
* Spaceships
* Asteroids
* Excessive particle storms
* Lightning
* Explosions

The environment should support the die rather than compete with it.

---

# SACRED GEOMETRY

Create a subtle abstract sacred-geometry layer behind the die.

The geometry may contain:

* Intersecting circles
* Concentric rings
* Radial lines
* Golden-ratio-inspired proportions
* Geometric halo
* Constellation points
* Symmetrical architectural arcs
* Fine connecting lines

The geometry should:

* Be barely visible in the idle state
* Rotate extremely slowly
* React subtly to pointer movement
* Brighten slightly during die activation
* Remain precise and minimal

Do not make it resemble a fantasy magic spell.

Do not use literal religious icons.

Do not display holy names, scripture or sacred text alongside the die.

The religious and spiritual inspiration must remain respectful, abstract and philosophical.

---

# LIGHTING

Use controlled cinematic lighting.

Suggested setup:

* Soft key light
* Warm gold rim light
* Cool blue ambient light
* Very subtle fill light
* Soft shadowing
* Controlled environment reflections

Avoid:

* Strong bloom
* Overexposure
* Bright neon lighting
* Constant flashing
* Multiple competing lights
* Expensive real-time reflection systems

The die must remain visible against the dark background.

---

# CAMERA

Use a restrained perspective camera.

Desktop:

* Die positioned slightly to the right
* Enough distance for a strong silhouette
* Very small pointer response

Mobile:

* Adjust position and field of view
* Reduce parallax
* Avoid overlapping important text
* Keep the die large enough to remain meaningful

Handle resize and orientation changes correctly.

Do not reset the scene incorrectly after resizing.

---

# POST-PROCESSING

Use post-processing only if it adds significant visual value.

Allowed:

* Very subtle vignette
* Minimal bloom
* Light noise
* Controlled colour adjustment

Avoid:

* Strong chromatic aberration
* Heavy depth of field
* Large bloom radius
* Motion blur
* Glitch filters
* Expensive effects on mobile

Disable or simplify post-processing on low-performance devices.

---

# PERFORMANCE ADAPTATION

Create a `useDevicePerformance` hook or equivalent utility.

Determine a reasonable quality level using signals such as:

* Device pixel ratio
* Hardware concurrency
* Pointer type
* Screen size
* Reduced-motion preference
* Basic rendering capability

Use three quality levels:

```text
high
medium
low
```

High quality:

* Full particle count
* Higher DPR limit
* Full geometry layer
* Soft post-processing
* Pointer parallax

Medium quality:

* Reduced particles
* Moderate DPR
* Simplified geometry
* Reduced post-processing

Low quality:

* Minimal particles
* DPR capped near 1
* No expensive post-processing
* Simplified sacred geometry
* No camera parallax
* Simplified shadows

Do not classify devices by screen width alone.

Use dynamic imports for heavy client-only components.

The page should render useful content before the 3D scene fully loads.

---

# WEBGL FALLBACK

Detect whether WebGL is supported.

If WebGL is unavailable:

* Do not show an empty canvas
* Render a polished static hero composition
* Use a CSS or image-based die
* Keep all hero text
* Keep navigation
* Keep both buttons
* Keep the philosophical phrase interaction in a simplified form
* Keep the page visually coherent

The website must remain usable without WebGL.

Do not display technical error messages to normal users.

---

# CUSTOM CURSOR

Create a custom cursor for desktop pointer devices.

The cursor should contain:

* Small central dot
* Thin outer ring
* Smooth but responsive movement
* Hover state
* Die-interaction state
* Click state

Behaviour:

* Expand slightly over buttons
* Display a unique state over the die
* Contract slightly when clicking
* Remain subtle

Disable the custom cursor when:

* The device uses touch
* Reduced motion is enabled
* Pointer precision is low
* The custom cursor would harm usability

Do not make the cursor move with heavy delay.

Preserve usable native interactions.

---

# MAGNETIC BUTTONS

Create a reusable `MagneticButton` component.

Desktop behaviour:

* Very small magnetic movement
* Inner text moves less than the outer button
* Smooth return animation
* Soft gold border response
* Slight background illumination

Touch behaviour:

* Disable magnetic movement
* Keep a normal press interaction

Accessibility:

* Visible focus state
* Correct semantic element
* Keyboard activation
* No interaction based only on hover

Primary button:

```text
EXPLORE THE UNIVERSE
```

On click, smoothly scroll to the About placeholder.

Secondary button:

```text
VIEW MY WORK
```

On click, smoothly scroll to the Projects placeholder.

---

# SITE HEADER

Create a fixed responsive header.

Brand text:

```text
PROBABIL
```

Desktop navigation:

```text
HOME
ABOUT
PROJECTS
SKILLS
PHILOSOPHY
CONTACT
```

Header behaviour:

At the top:

* Transparent background
* Minimal styling
* High readability

After scrolling:

* Dark translucent background
* Soft backdrop blur
* Thin bottom border
* Slightly reduced vertical padding

Navigation hover:

* Small gold underline
* Coordinate-like movement
* Restrained transition

Active section:

* Indicate the current section subtly
* Do not use a large bright background

Centralise all navigation data inside one constants file.

---

# MOBILE MENU

Create a custom full-screen mobile-menu overlay.

Requirements:

* Opens from a clear menu button
* Large menu typography
* Staggered item entrance
* Dark cosmic background
* Subtle geometry
* Close button
* Escape-key support
* Body-scroll lock
* Focus trapping
* Focus returns to the menu button after closing
* Menu closes after selecting a destination

Do not use a generic copied hamburger animation.

Keep the menu elegant and consistent with the main design.

---

# FUTURE RUBIK CUBE NAVIGATION

A later phase will introduce an interactive Rubik’s Cube navigation system.

Do not build the full Rubik’s Cube now.

However:

* Create a modular navigation architecture
* Add a future `CubeNavigation` interface or placeholder
* Add a feature flag such as:

```ts
enableCubeNavigation: false
```

* Make it possible to switch from standard navigation later
* Do not render an unfinished Rubik’s Cube in the current interface

---

# SOUND SYSTEM

Prepare an optional audio architecture.

Sound must be disabled by default.

Create a visible sound toggle with:

```text
SOUND OFF
```

and:

```text
SOUND ON
```

Possible future audio layers:

* Quiet cosmic ambience
* Soft stone movement
* Low transition tone
* Subtle die rotation sound
* Restrained interaction sound

Do not autoplay audio.

Audio may begin only after explicit user interaction.

If audio files do not exist:

* Do not throw errors
* Keep the toggle functional or clearly disabled
* Add documented placeholders
* Keep the architecture ready for future files

Store sound preference for the current session.

---

# SCROLL INDICATOR

Place a minimal scroll indicator near the bottom of the hero.

Use this text:

```text
SCROLL TO ENTER
```

Visual elements:

* Thin vertical line
* Small moving light point
* Gentle downward motion

Behaviour:

* Begin after the hero entrance animation
* Fade away when the user starts scrolling
* Respect reduced motion

Do not use a large mouse icon.

---

# SCROLL BEHAVIOUR

Implement smooth scrolling carefully.

Requirements:

* Internal anchor links must work
* Keyboard navigation must remain functional
* Browser history must not break
* Reduced motion must be respected
* Mobile scrolling must remain natural
* The page must not feel delayed

Do not use aggressive scroll hijacking.

Do not prevent users from scrolling normally.

---

# HERO SCROLL TRANSITION

Create only a subtle beginning of the hero scroll transition.

When the user starts scrolling:

* Hero text decreases in opacity slightly
* Die moves slightly deeper into the scene
* Sacred geometry expands subtly
* Scroll indicator disappears
* Header background becomes visible

Do not build the complete transition into the About section yet.

That will be implemented in Phase 2.

---

# FUTURE SECTION PLACEHOLDERS

Create minimal placeholder sections with these IDs:

```text
about
projects
skills
philosophy
contact
```

Each placeholder must include:

* Section ID
* Small section label
* Minimal title
* Text: COMING IN THE NEXT PHASE
* Enough height to test scrolling
* Consistent dark visual language
* Clear separation between sections

Example:

```text
01 // ABOUT
COMING IN THE NEXT PHASE
```

Do not add detailed content.

Do not add project cards.

Do not add skill lists.

Do not add biography details.

Do not add contact forms.

---

# RESPONSIVE REQUIREMENTS

Support:

* Large desktop
* Standard desktop
* Laptop
* Tablet
* Large mobile
* Small mobile

Large desktop:

* Full cinematic composition
* High-quality 3D rendering
* Full pointer interaction

Laptop:

* Preserve composition
* Prevent text and die overlap
* Moderate rendering quality

Tablet:

* Reduce particle count
* Reduce geometry complexity
* Use touch-friendly controls

Mobile:

* Simplify 3D effects
* Disable custom cursor
* Disable pointer parallax
* Lower DPR
* Simplify shadows
* Reduce die size
* Preserve text readability
* Ensure buttons are easy to tap
* Prevent horizontal overflow
* Use stable mobile viewport units

Test at approximately:

```text
1920 × 1080
1440 × 900
1366 × 768
1024 × 768
768 × 1024
430 × 932
390 × 844
360 × 800
```

---

# ACCESSIBILITY

Implement:

* Semantic HTML
* Proper heading hierarchy
* Keyboard navigation
* Visible focus styles
* ARIA labels
* Accessible menu
* Accessible sound toggle
* Accessible die control
* Reduced-motion support
* Sufficient colour contrast
* Screen-reader-friendly hero content
* ARIA live region for probability phrases

Do not place critical text only inside WebGL.

Mark decorative canvas content appropriately.

Do not remove focus outlines without providing a better replacement.

---

# REDUCED MOTION

When `prefers-reduced-motion` is enabled:

* Skip the complex loader animation
* Use simple opacity transitions
* Stop continuous die rotation
* Disable pointer parallax
* Disable magnetic movement
* Disable custom cursor
* Stop continuous sacred-geometry rotation
* Simplify scroll animation
* Keep the die in a stable static orientation
* Preserve all functionality and content

Do not remove the 3D scene completely unless necessary.

---

# SEO

Configure metadata.

Title:

```text
Eltun Jalilli — AI Engineer and Creative Developer
```

Description:

```text
Portfolio of Eltun Jalilli, also known as PROBABIL — an AI engineer and software developer building intelligent systems at the intersection of probability, logic and creation.
```

Add:

* Open Graph metadata
* Twitter card metadata
* Theme colour
* Favicon placeholder
* Robots metadata
* Canonical URL placeholder
* Metadata base placeholder

Do not invent a production domain.

Keep external links inside a central configuration file.

Use empty strings or documented placeholders for unknown links.

---

# CONTENT CONFIGURATION

Store static content in central files.

Create configuration for:

* Navigation items
* Hero text
* Probability phrases
* Social-link placeholders
* Feature flags
* Animation timings
* Quality settings

Do not scatter repeated strings throughout components.

Do not invent:

* Employers
* Clients
* Years of experience
* Testimonials
* Awards
* Project statistics
* Social-profile URLs
* Educational institutions

---

# CODE QUALITY

Use TypeScript strictly.

Requirements:

* Avoid `any`
* Use descriptive interfaces
* Use reusable hooks
* Keep components focused
* Avoid duplicated logic
* Avoid unnecessary state
* Avoid state updates inside animation frames
* Clean up event listeners
* Clean up GSAP contexts and timelines
* Handle React Strict Mode
* Avoid hydration errors
* Avoid direct browser API access during server rendering
* Use `"use client"` only where necessary
* Add error boundaries where appropriate
* Handle failed asset loading
* Handle resize events safely
* Handle route changes safely

Add comments only where logic is genuinely complex.

Do not comment obvious JSX.

---

# PERFORMANCE RULES

Implement:

* Dynamic import for the hero canvas
* Suspense fallback
* Lazy loading
* Adaptive DPR
* Shared materials
* Shared geometry
* Limited particle count
* Asset compression
* Render-loop control
* GSAP cleanup
* Efficient pointer tracking
* Passive event listeners where appropriate
* No unnecessary state updates
* No multiple full-screen canvases

Avoid:

* Huge textures
* Huge GLTF models
* Physics engines
* Real-time ray tracing
* Expensive reflections
* Heavy bloom
* Constant layout measurements
* Multiple animation libraries controlling one element
* Excessive blur filters
* Large client bundles without code splitting

---

# ERROR HANDLING

Gracefully handle:

* WebGL failure
* Model-loading failure
* Texture-loading failure
* Audio-loading failure
* Canvas initialisation failure
* Device orientation changes
* Browser resizing
* Strict Mode remounting
* Loader progress failure

Normal users must not see technical stack traces.

Keep usable HTML content visible if visual effects fail.

---

# VISUAL RESTRICTIONS

Do not add:

* Casino imagery
* Playing cards
* Poker chips
* Slot machines
* Gambling terminology
* Rainbow neon effects
* Excessive cyberpunk visuals
* Matrix-style code rain
* Literal angels
* Literal gods
* Religious figures
* Holy scripture
* Skulls
* Horror imagery
* Lightning storms
* Large random planets
* Spaceships
* Meaningless Greek statues
* Multiple rotating 3D objects
* Bright Rubik’s Cube colours
* Detailed chess scenes
* Project cards
* Skill cards
* Contact forms

Those elements either do not fit the concept or belong to later phases.

Every effect must support:

* Probability
* Intelligence
* Order
* Strategy
* Creation
* Uncertainty

---

# IMPLEMENTATION ORDER

Follow this order:

1. Inspect or initialise the project.
2. Install dependencies.
3. Configure fonts.
4. Create design tokens.
5. Build the global background.
6. Create shared constants and types.
7. Build reduced-motion hooks.
8. Build device-performance detection.
9. Build WebGL detection.
10. Build the loader.
11. Build the navigation.
12. Build the mobile menu.
13. Build reusable buttons.
14. Build the custom cursor.
15. Build the hero HTML content.
16. Build the hero canvas.
17. Build the die.
18. Build the cosmic environment.
19. Build sacred geometry.
20. Connect pointer interactions.
21. Connect die activation.
22. Add accessible controls.
23. Add sound preparation.
24. Add scroll behaviour.
25. Add future section placeholders.
26. Add SEO metadata.
27. Test responsiveness.
28. Test reduced-motion mode.
29. Test WebGL fallback.
30. Run linting.
31. Run the production build.
32. Fix all errors.

---

# FINAL VALIDATION

Before finishing, verify all of the following:

* `npm run dev` works.
* `npm run build` succeeds.
* There are no TypeScript errors.
* There are no ESLint errors that block the build.
* There are no hydration errors.
* There are no major console errors.
* The loader completes correctly.
* The loader cannot become permanently stuck.
* The hero is readable on desktop.
* The hero is readable on mobile.
* The die renders correctly.
* The die has valid pip arrangements.
* The die responds to pointer movement.
* The die responds to touch.
* Keyboard users can activate the die.
* Probability phrases display correctly.
* The same phrase is not repeatedly selected when avoidable.
* The mobile menu works.
* Escape closes the mobile menu.
* Focus management works.
* Navigation scrolls to the correct placeholders.
* The header changes after scrolling.
* The custom cursor disables on touch devices.
* Reduced-motion mode works.
* WebGL fallback works.
* Missing audio does not break the site.
* No horizontal scrolling exists.
* No text is hidden behind the navigation.
* Buttons have clear focus states.
* The canvas does not block button interaction.
* Performance is acceptable on medium devices.
* All visible content is in English.
* No invented personal information appears.
* Future sections remain placeholders only.
* The code is ready for Phase 2.

---

# FINAL RESPONSE FORMAT

After implementing the project, respond with:

1. A concise summary of what was completed
2. A list of major files created or changed
3. Commands required to run the project
4. Confirmation of whether the production build succeeded
5. A list of optional visual or audio assets that may improve the experience
6. Any known limitations or fallback behaviour

Do not only provide code snippets or an implementation plan.

Work directly inside the repository.

Create and modify all necessary files.

Do not proceed to Phase 2.

Phase 1 must end with a stable, polished and extensible cinematic foundation.
