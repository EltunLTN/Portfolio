You are building the first phase of a premium, cinematic, interactive developer portfolio website.

The portfolio belongs to:

Name: Eltun Jalilli
Alias: PROBABIL
Role: AI Engineer, Machine Learning Developer, Software Engineer
Core themes: probability, chess, Rubik’s Cube, programming, mythology, philosophy, cosmic order, sacred geometry, faith-inspired symbolism, logic, uncertainty, intelligence and creation.

This is not a normal portfolio website. It must feel like entering a mysterious digital universe where mathematics, strategy, philosophy and programming are connected.

The complete website will later include About, Projects, Skills, Philosophy and Contact sections. However, in this first phase, build only the global foundation, design system, loading experience, navigation shell and cinematic hero section.

Do not build the later sections in detail yet. Add clean placeholder anchors or minimal section shells so that future phases can be integrated without rewriting the project structure.

# PHASE 1 OBJECTIVE

Create a production-quality foundation and a highly memorable landing experience featuring:

* A cinematic loading screen
* A cosmic dark environment
* A floating interactive three-dimensional die
* Subtle sacred geometry and mathematical patterns
* An animated hero introduction
* Elegant navigation
* Smooth scroll infrastructure
* Responsive behaviour
* Accessibility support
* Performance-friendly three-dimensional rendering
* A coherent design system for all future sections

The result must feel premium, intelligent, mysterious and artistic rather than like a generic developer template.

# TECHNOLOGY DIRECTION

Build the project using a modern, maintainable web stack suitable for advanced three-dimensional experiences.

Use:

* Next.js with the App Router
* React
* TypeScript
* Tailwind CSS
* Three.js through React Three Fiber
* Drei helpers where useful
* GSAP with ScrollTrigger for cinematic sequences
* Framer Motion for interface transitions where appropriate
* Lucide icons for simple interface icons

Use GSAP mainly for timeline-based cinematic animation.

Use Framer Motion mainly for lightweight UI transitions, menus, buttons and text appearance.

Do not use both libraries for the same animation.

Keep the architecture modular and ready for future expansion.

# PROJECT ARCHITECTURE

Create a clear structure similar to:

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

```
hero/
  HeroSection.tsx
  HeroContent.tsx
  HeroCanvas.tsx
  ProbabilityDie.tsx
  CosmicEnvironment.tsx
  SacredGeometry.tsx
  HeroScrollIndicator.tsx

loading/
  CinematicLoader.tsx

ui/
  MagneticButton.tsx
  SectionLabel.tsx
  SoundToggle.tsx
  CustomCursor.tsx
```

hooks/
useReducedMotion.ts
useDevicePerformance.ts
useMousePosition.ts

lib/
constants.ts
animation.ts
utils.ts

types/
index.ts

public/
textures/
audio/
models/
images/

You may improve this structure when necessary, but keep components focused and reusable.

Avoid creating one huge page component.

# GLOBAL DESIGN DIRECTION

The visual direction should combine:

* Cosmic darkness
* Obsidian surfaces
* Deep navy tones
* Warm gold illumination
* Ivory typography
* Small amounts of muted crimson
* Metallic details
* Ancient geometry
* Futuristic interfaces
* Mathematical precision

The website should feel like a combination of:

* A cosmic observatory
* A mythological temple
* A chess chamber
* An artificial intelligence laboratory
* A philosophical digital archive

Do not copy any existing website.

Do not make the design look like a gaming landing page.

Do not use excessive neon cyberpunk effects.

Do not fill the background with random glowing particles.

The atmosphere must remain controlled, elegant and meaningful.

# COLOUR SYSTEM

Create CSS variables for the core palette.

Suggested direction:

--background-primary: near-black obsidian
--background-secondary: very dark navy
--surface-dark: charcoal black
--surface-glass: translucent dark surface
--text-primary: soft ivory
--text-secondary: muted cool grey
--gold-primary: warm antique gold
--gold-soft: desaturated pale gold
--crimson-accent: dark muted crimson
--border-subtle: low-opacity ivory or gold
--glow-gold: soft transparent gold

Avoid pure black and pure white wherever possible.

All colours must be stored as reusable variables.

# TYPOGRAPHY

Use a sophisticated serif display font for major titles and a clean sans-serif font for body text.

Use a monospace font only for small technical labels, coordinates, code fragments and metadata.

Recommended typography hierarchy:

Display serif:

* Main hero title
* Philosophical statements
* Major section titles

Sans-serif:

* Navigation
* Paragraphs
* Buttons
* Descriptions

Monospace:

* “SYSTEM INITIALISED”
* “PROBABILITY ENGINE”
* Coordinates
* Small status labels

Ensure the fonts are loaded efficiently.

Do not use more than three font families.

# GLOBAL BACKGROUND

Create a layered background with:

1. A dark radial gradient
2. A very subtle film grain texture
3. A faint star field
4. Slow cosmic fog or nebula movement
5. Nearly invisible mathematical lines
6. A soft vignette around screen edges

The star field must remain subtle.

The background should not distract from the central die.

Use CSS backgrounds when possible instead of rendering everything inside WebGL.

# CINEMATIC LOADING SCREEN

Create an initial loading experience lasting only as long as the three-dimensional assets genuinely require.

Do not artificially force a long delay.

The loading screen should contain:

* A black or near-black background
* A thin circular sacred geometry symbol
* A central percentage indicator
* A small system label
* A subtle rotating line
* Minimal sound-design readiness
* A smooth transition into the hero scene

Suggested loading text:

INITIALISING PROBABILITY ENGINE

Below it:

ORDER EMERGES FROM UNCERTAINTY

The percentage should update based on actual loading progress when possible.

When loading finishes:

1. The sacred geometry symbol contracts.
2. The central point becomes a small light.
3. The light expands into the hero universe.
4. The loading interface fades away.
5. The three-dimensional die becomes visible.

The transition should feel continuous rather than like two separate screens.

Add a session-based mechanism so that the full loading intro does not repeat unnecessarily during internal navigation.

Respect reduced-motion preferences.

# HERO SECTION CONCEPT

The hero must occupy the full initial viewport.

It should present a mysterious cosmic scene containing a floating three-dimensional die.

The die is the primary symbol of the portfolio.

It represents:

* Probability
* Uncertainty
* Decision-making
* Risk
* Fate
* Mathematical systems
* The unknown

The die must not look playful, colourful or like a casino object.

It should look like an ancient mathematical artefact created from dark stone, obsidian, metal or ivory with subtle gold details.

# THREE-DIMENSIONAL DIE

Create a polished three-dimensional die using either:

* Procedural geometry and materials
* A lightweight optimised model
* A combination of rounded cube geometry and inset pip details

Important visual properties:

* Slightly rounded edges
* Realistic material response
* Soft scratches and surface imperfections
* Dark ivory, obsidian or aged stone material
* Gold or black recessed pips
* Controlled reflections
* Strong silhouette
* High visual quality without excessive polygon count

The die should slowly rotate while idle.

Its movement must not feel perfectly mechanical.

Add extremely subtle irregularity so that it feels suspended in an unknown gravitational field.

Mouse interaction:

* The die should respond gently to pointer movement.
* It should slightly rotate toward the pointer.
* The camera may shift by a very small amount.
* Do not create aggressive parallax.
* Do not allow the object to leave the intended composition.

Click or tap interaction:

When the user clicks or taps the die, trigger a controlled “probability event”:

1. The die rotates more rapidly.
2. A brief gold light pulse travels through its edges.
3. The die settles on a random orientation.
4. A small philosophical phrase appears temporarily.
5. The phrase fades without changing the page layout.

Use a predefined phrase list instead of generating content dynamically.

Possible phrases:

* CHANCE CREATES THE POSITION.
* CHOICE DETERMINES THE MOVE.
* UNCERTAINTY IS NOT DISORDER.
* EVERY SYSTEM BEGINS AS A QUESTION.
* LOGIC IS THE ARCHITECTURE OF CHAOS.
* POSSIBILITY PRECEDES CREATION.

The random interaction must not resemble gambling.

Do not show scores, winnings, casino sounds or betting language.

# HERO ENVIRONMENT

The three-dimensional scene should contain:

* The floating die
* Faint dust particles
* Soft volumetric-style light
* Subtle curved orbit lines
* A distant geometric structure
* Minimal sacred geometry
* Very faint space-time grid distortion
* Controlled shadow and depth

Avoid placing literal religious icons directly inside the three-dimensional scene.

Use abstract symbolism:

* Circles
* Repeating geometry
* Symmetry
* Light
* Infinite lines
* Architectural arches
* Mathematical proportions

The religious and faith-inspired direction must be respectful, abstract and philosophical.

Do not mix sacred scripture, holy names or explicit religious symbols with the die.

# SACRED GEOMETRY LAYER

Create a separate subtle geometry layer behind the die.

It may contain:

* Intersecting circles
* A rotating ring
* Radial lines
* Golden ratio-inspired proportions
* An abstract geometric halo
* Constellation-like connecting points

It should be barely visible when idle.

It may become slightly brighter when the die is clicked.

The layer must never resemble a cheap magic spell effect.

Keep it precise, minimal and architectural.

# HERO CONTENT

Place the main text so it does not compete with the die.

Desktop composition:

* Text aligned left
* Die positioned slightly right of centre
* Strong negative space
* Large cinematic typography
* Small system metadata around the composition

Mobile composition:

* Text centred or left-aligned depending on readability
* Die positioned above or behind the title
* Simplified three-dimensional effects
* No overlapping that reduces readability

Use this exact English content:

Small label:

PROBABILITY // INTELLIGENCE // CREATION

Primary name:

ELTUN JALILLI

Alias:

PROBABIL

Main statement:

I TURN UNCERTAINTY INTO SYSTEMS.

Supporting text:

AI engineer and software developer exploring the space between probability, logic, strategy and creation.

Primary button:

EXPLORE THE UNIVERSE

Secondary button:

VIEW MY WORK

Small philosophical quote:

“God does not play dice.”

Then add a smaller response beneath it:

Perhaps. But every creation begins with possibility.

Treat the Einstein quote respectfully and visually separate it from the response.

Do not imply that the second sentence is part of Einstein’s quote.

# HERO TEXT ANIMATION

Create a deliberate entry sequence:

1. The small system label fades in.
2. “ELTUN JALILLI” appears with restrained character reveal.
3. “PROBABIL” emerges as the stronger visual identity.
4. The main statement appears line by line.
5. Supporting text fades upward.
6. Buttons become interactive.
7. Metadata appears last.
8. The scroll indicator begins moving.

The animation should feel confident and controlled.

Do not animate every individual character with excessive delay.

The full sequence should complete quickly enough that the user is not forced to wait.

# NAVIGATION

Create a fixed transparent navigation bar.

Desktop navigation items:

* HOME
* ABOUT
* PROJECTS
* SKILLS
* PHILOSOPHY
* CONTACT

Brand area:

PROBABIL

Optional small brand symbol:

A minimal geometric mark inspired by a die face, cube or chess coordinate.

Navigation styling:

* Transparent at the top
* Soft blurred dark background after scrolling
* Thin subtle bottom border
* Smooth hover underline or coordinate animation
* Active section indication
* High contrast and readable text

Add section IDs for all future navigation destinations even though the later sections are placeholders in this phase.

Mobile navigation:

* Elegant full-screen overlay
* Large menu typography
* Smooth staggered entrance
* Close button
* Keyboard support
* Body scroll lock
* Escape-key closing
* Focus management

Do not use a generic hamburger menu animation copied from templates.

# RUBIK CUBE NAVIGATION PREPARATION

The final website will later include an interactive Rubik’s Cube navigation object.

Do not build the complete Rubik’s Cube navigation in this phase.

However:

* Keep the navigation architecture modular.
* Create a reserved component interface for a future CubeNavigation component.
* Add a feature flag or clear placeholder.
* Ensure the site header can later switch between standard navigation and cube navigation.
* Do not display an unfinished cube in the current interface.

# CUSTOM CURSOR

Add an optional custom cursor for desktop pointer devices.

The cursor should contain:

* A small central point
* A thin outer ring
* A subtle response when hovering interactive elements
* A special state when hovering the die
* A reduced scale when clicking

The cursor must automatically disable on touch devices.

It must also disable when reduced motion is enabled.

Do not make the cursor lag heavily behind the user.

Ensure native cursor usability remains acceptable.

# BUTTON INTERACTIONS

Create a reusable MagneticButton component.

Behaviour:

* Very small magnetic movement on desktop
* Gold border or soft glow
* Smooth text movement
* Clear focus state
* No effect on touch devices
* No excessive distortion

Primary button interaction:

Clicking “EXPLORE THE UNIVERSE” should smoothly scroll to the next section placeholder.

Secondary button interaction:

Clicking “VIEW MY WORK” should scroll to the Projects placeholder.

# SCROLL INDICATOR

At the bottom of the hero, add a minimal scroll indicator.

Suggested content:

SCROLL TO ENTER

Include:

* A thin vertical line
* A moving light point
* A subtle downward motion
* Automatic fade once the user scrolls

Do not use a large mouse icon.

# SOUND SYSTEM PREPARATION

Prepare an optional sound system but keep sound disabled by default.

Create a sound toggle button with:

* SOUND OFF
* SOUND ON

Potential sound layers:

* Very subtle cosmic ambience
* A soft die rotation sound
* A restrained click or stone contact sound
* A low transition tone

Do not autoplay audio.

Only start audio after explicit user interaction.

Do not include loud, dramatic or repetitive sounds.

If audio files are not available, implement the structure and leave documented placeholders.

The absence of audio files must not cause runtime errors.

# SMOOTH SCROLLING

Implement smooth scrolling carefully.

It should:

* Work with internal anchor navigation
* Respect keyboard navigation
* Respect reduced-motion preferences
* Avoid breaking browser history
* Avoid excessive scroll delay
* Work correctly on mobile devices

Do not create scroll hijacking.

# FUTURE SECTION PLACEHOLDERS

After the hero, create minimal placeholders for:

* About
* Projects
* Skills
* Philosophy
* Contact

Each placeholder should:

* Have the correct section ID
* Occupy enough height to test navigation and scrolling
* Use a small section label
* Display “COMING IN THE NEXT PHASE”
* Match the global visual language
* Avoid detailed content

These placeholders will be replaced in future prompts.

# RESPONSIVE DESIGN

The site must work well on:

* Large desktop screens
* Standard laptops
* Tablets
* Modern mobile devices
* Small mobile screens

Desktop:

* Full three-dimensional quality
* Pointer parallax
* Custom cursor
* Full navigation

Tablet:

* Reduced particle count
* Simplified geometry where necessary
* Touch-friendly interaction

Mobile:

* Reduced WebGL complexity
* Lower device pixel ratio
* No custom cursor
* No pointer parallax
* Simplified shadows
* Clear typography
* Stable viewport height
* Touch interaction for the die

Use a device-performance utility to select an appropriate visual quality level.

Do not identify low-performance devices only by screen width.

Consider hardware capability, device pixel ratio and reduced-motion settings.

# PERFORMANCE REQUIREMENTS

Performance is a major priority.

Implement:

* Dynamic imports for heavy three-dimensional components
* Suspense boundaries
* Asset preloading only when useful
* Optimised textures
* Limited particle counts
* Adaptive device pixel ratio
* Geometry reuse
* Material reuse
* Minimal unnecessary React re-renders
* Cleanup of GSAP timelines
* Cleanup of event listeners
* WebGL fallback support
* Lazy loading where appropriate

Avoid:

* Extremely large texture files
* Multiple full-screen canvases
* Excessive post-processing
* Constant React state updates from animation frames
* Heavy bloom
* Expensive real-time reflections
* Unnecessary physics engines

The hero should use a single primary canvas.

# WEBGL FALLBACK

Create a fallback for devices where WebGL is unavailable or disabled.

The fallback should show:

* A high-quality static or CSS-rendered die composition
* The complete hero text
* Working navigation
* Working buttons
* No broken empty canvas

The website must remain visually strong without WebGL.

# ACCESSIBILITY

Implement:

* Semantic HTML
* Keyboard navigation
* Visible focus states
* Accessible buttons
* ARIA labels where necessary
* Escape-key support for menus
* Reduced-motion support
* Sufficient colour contrast
* Decorative canvas marked appropriately
* Screen-reader-friendly hero content
* No critical content existing only inside canvas

The three-dimensional die interaction must have an accessible button alternative or accessible description.

Users should be able to trigger the probability phrase interaction using the keyboard.

# REDUCED MOTION MODE

When prefers-reduced-motion is enabled:

* Skip the complex loading transition
* Stop continuous die rotation
* Disable pointer parallax
* Disable the custom cursor
* Simplify text reveals to fades
* Disable magnetic button movement
* Keep all content and functionality available

Do not simply hide the three-dimensional content.

Use a calm static composition.

# SEO AND METADATA

Add suitable metadata for the website.

Suggested title:

Eltun Jalilli — AI Engineer and Creative Developer

Suggested description:

Portfolio of Eltun Jalilli, also known as PROBABIL — an AI engineer and software developer building intelligent systems at the intersection of probability, logic and creation.

Add:

* Open Graph metadata structure
* Twitter card structure
* Favicon placeholder
* Theme colour
* Semantic page title
* Basic structured metadata where appropriate

Do not add fake social profile links.

Store future profile links in a central constants file with clear placeholders.

# CODE QUALITY

Requirements:

* Use TypeScript properly.
* Avoid the use of any unless absolutely necessary.
* Keep components small and focused.
* Add useful comments only for complex logic.
* Do not comment obvious JSX.
* Avoid duplicated constants.
* Centralise navigation data.
* Centralise text content.
* Centralise animation timing constants.
* Use descriptive names.
* Handle missing assets gracefully.
* Ensure there are no console errors.
* Ensure there are no hydration errors.
* Ensure the page works after a production build.

# CONTENT RULES

All visible website content must be written in English.

Do not add Azerbaijani text anywhere in the interface.

Do not use generic placeholder text such as Lorem Ipsum.

Do not invent work experience, education, metrics, clients or achievements.

Use only the identity and hero content specified in this prompt.

Later phases will provide real project and biography data.

# VISUAL RESTRAINT RULES

Do not:

* Add multiple rotating three-dimensional objects
* Add literal angels, gods or religious characters
* Use casino imagery
* Use playing cards
* Add slot-machine effects
* Use bright rainbow Rubik colours in this phase
* Add skulls or horror imagery
* Add excessive lightning
* Add random Greek statues without narrative purpose
* Cover the screen with code rain
* Copy the visual style of The Matrix
* Add excessive glitch effects
* Make every element glow
* Use meaningless decorative animations

Every visible effect must support the themes of probability, intelligence, order or creation.

# INTERACTION DETAILS

Hero idle state:

* Die rotates slowly.
* Geometry ring moves almost imperceptibly.
* Dust moves gently.
* Text remains stable and readable.
* Background light subtly breathes.

Pointer movement:

* Very small camera response.
* Die rotates slightly toward the pointer.
* Background layers move at different low intensities.

Die hover:

* Cursor state changes.
* Gold edge light increases slightly.
* A small label appears:

ROLL POSSIBILITY

Die activation:

* Controlled rotation sequence
* Gold energy pulse
* Random predefined phrase
* Soft vibration only when supported and appropriate
* No layout shift
* Interaction cooldown to prevent spam

Scroll start:

* Hero text slowly decreases in opacity.
* Die moves slightly deeper into the scene.
* Sacred geometry expands subtly.
* Navigation background becomes visible.

Do not create the complete hero-to-About transformation yet. That will be added in the next phase.

# ERROR HANDLING

Handle:

* Failed model loading
* Failed texture loading
* Missing audio
* WebGL unavailability
* Canvas errors
* Browser resize
* Orientation change
* Development Strict Mode
* Route navigation cleanup

Display graceful fallbacks rather than technical error messages.

# DELIVERABLES

Complete the following:

1. Create the project structure.
2. Install and configure the necessary dependencies.
3. Build the global design system.
4. Build the responsive header.
5. Build the mobile navigation overlay.
6. Build the cinematic loader.
7. Build the hero three-dimensional scene.
8. Build the interactive die.
9. Build the sacred geometry background layer.
10. Build the hero content and animations.
11. Build the custom cursor.
12. Build magnetic buttons.
13. Build the optional sound toggle structure.
14. Build reduced-motion support.
15. Build performance adaptation.
16. Build WebGL fallback.
17. Add future section placeholders.
18. Add metadata and SEO basics.
19. Test responsive layouts.
20. Test the production build.

# FINAL VALIDATION CHECKLIST

Before considering Phase 1 complete, verify:

* The page loads without runtime errors.
* The production build succeeds.
* The hero works on desktop and mobile.
* Navigation links scroll to the correct sections.
* The mobile menu works with touch and keyboard.
* The die responds to pointer and click interaction.
* Keyboard users can trigger the die interaction.
* The philosophical phrase appears correctly.
* The loader does not remain stuck.
* Missing audio does not break the app.
* Reduced-motion mode works.
* The custom cursor is disabled on touch devices.
* WebGL fallback works.
* Text remains readable at every screen size.
* No content is hidden behind the navigation.
* No horizontal overflow exists.
* The canvas does not block interface interactions.
* Three-dimensional effects do not cause severe performance problems.
* All visible content is in English.
* Future section placeholders are clearly separated.
* The code structure is ready for the next development phase.

# OUTPUT EXPECTATION

Do not only describe the solution.

Implement the complete Phase 1 directly in the repository.

Create or update all required files.

After implementation, provide:

* A concise summary of what was built
* The main files created or changed
* Commands required to run the project
* Any optional assets that can improve the scene
* Any limitations or fallback behaviour
* Confirmation that the production build was tested

Do not proceed to the detailed About, Projects, Skills, Philosophy or Contact experiences yet.

Finish Phase 1 as a stable, polished foundation that future prompts can extend without major refactoring.
