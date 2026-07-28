import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the PROBABIL portfolio foundation", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Eltun Jalilli — AI Engineer and Creative Developer<\/title>/i,
  );
  assert.match(html, /PROBABIL/);
  assert.match(html, /I TURN UNCERTAINTY/);
  assert.match(html, /INTO SYSTEMS\./);
  assert.match(html, /INITIALISING PROBABILITY ENGINE/);
  assert.match(html, /THE HALL OF DECISIONS/);
  assert.match(html, /QUESTION THE OBVIOUS/);
  assert.match(html, /DESIGN THE NEXT MOVE/);
  assert.match(html, /CHAOS IS NOT THE OPPOSITE OF ORDER/);
  assert.match(html, /OPERATING PRINCIPLES/);
  assert.match(html, /ENTER THE PROJECT BOARD/);
  assert.match(html, /THE PROJECT BOARD/);
  assert.match(html, /CODEPROOF AI/);
  assert.match(html, /DATARACE FEEDBACK CLASSIFIER/);
  assert.match(html, /AUTOHUB AI/);
  assert.match(html, /BILIKBOT/);
  assert.match(html, /AI ASSISTANT INTEGRATION/);
  assert.match(html, /LAB EXPERIMENTS/);
  assert.match(html, /DECODE THE SYSTEM/);
  assert.match(html, /id="projects"/);
  assert.match(html, /COMING IN THE NEXT PHASE/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("keeps the Project Board content and selection contracts explicit", async () => {
  const [projectData, projectSection, selectionHook, detailPanel] =
    await Promise.all([
      readFile(new URL("../data/projects.ts", import.meta.url), "utf8"),
      readFile(
        new URL("../components/projects/ProjectsSection.tsx", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL("../hooks/useProjectSelection.ts", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL(
          "../components/projects/ProjectDetailPanel.tsx",
          import.meta.url,
        ),
        "utf8",
      ),
    ]);

  for (const contract of [
    'piece: "king"',
    'coordinate: "E1"',
    'piece: "queen"',
    'coordinate: "D1"',
    'piece: "rook"',
    'coordinate: "A1"',
    'piece: "bishop"',
    'coordinate: "C1"',
    'piece: "knight"',
    'coordinate: "G1"',
  ]) {
    assert.match(projectData, new RegExp(contract));
  }
  assert.match(projectData, /githubUrl: ""/);
  assert.match(projectData, /liveUrl: ""/);
  assert.match(projectSection, /ProjectsCanvas/);
  assert.match(projectSection, /ProjectsFallback/);
  assert.match(selectionHook, /pushState/);
  assert.match(selectionHook, /popstate/);
  assert.match(detailPanel, /RETURN TO BOARD/);
  assert.match(detailPanel, /INTELLIGENCE LAYER/);
});

test("keeps the Hall of Decisions route deterministic and legal", async () => {
  const [aboutData, aboutSection, aboutCanvas, audio] = await Promise.all([
    readFile(new URL("../data/about.ts", import.meta.url), "utf8"),
    readFile(
      new URL("../components/about/AboutSection.tsx", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../components/about/AboutCanvas.tsx", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../components/audio/AudioProvider.tsx", import.meta.url),
      "utf8",
    ),
  ]);

  for (const coordinate of ["B1", "C3", "E4", "F6", "H5"]) {
    assert.match(aboutData, new RegExp(`coordinate: "${coordinate}"`));
  }
  assert.match(aboutData, /isLegalKnightMove/);
  assert.match(aboutSection, /useSectionActivation/);
  assert.match(aboutSection, /A symbolic chess knight moves/);
  assert.match(aboutCanvas, /frameloop=/);
  assert.match(audio, /playCue/);
});

test("keeps probability, loading, and audio contracts explicit", async () => {
  const [constants, die, loader, audio] = await Promise.all([
    readFile(new URL("../lib/constants.ts", import.meta.url), "utf8"),
    readFile(
      new URL("../components/hero/ProbabilityDie.tsx", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../components/loading/CinematicLoader.tsx", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../components/audio/AudioProvider.tsx", import.meta.url),
      "utf8",
    ),
  ]);

  assert.match(constants, /THE UNKNOWN IS A SPACE FOR DESIGN\./);
  assert.match(constants, /ORDER IS BUILT, NOT DISCOVERED\./);
  assert.match(die, /front:\s*1/);
  assert.match(die, /back:\s*6/);
  assert.match(die, /left:\s*3/);
  assert.match(die, /right:\s*4/);
  assert.match(die, /top:\s*2/);
  assert.match(die, /bottom:\s*5/);
  assert.match(loader, /loaderSafetyTimeout/);
  assert.match(audio, /sessionStorage/);
});

test("keeps starter preview code out of the finished site", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /SiteExperience/);
  assert.match(layout, /PROBABIL/);
  assert.match(layout, /og-board\.jpg/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(
    access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)),
  );
});

test("keeps sticky narratives attached to visible, responsive stages", async () => {
  const [styles, aboutProgress, projectsProgress] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(
      new URL("../hooks/useAboutProgress.ts", import.meta.url),
      "utf8",
    ),
    readFile(
      new URL("../hooks/useProjectsProgress.ts", import.meta.url),
      "utf8",
    ),
  ]);

  assert.match(
    styles,
    /height:\s*calc\(100svh \+ var\(--about-scroll-distance\)\)/,
  );
  assert.match(
    styles,
    /height:\s*calc\(100svh \+ var\(--projects-scroll-distance\)\)/,
  );
  assert.doesNotMatch(
    styles,
    /\.about-section\s*\{[^}]*overflow:\s*clip/s,
  );
  assert.doesNotMatch(
    styles,
    /\.projects-section\s*\{[^}]*overflow:\s*clip/s,
  );
  assert.match(
    styles,
    /@media \(max-height: 800px\) and \(min-width: 901px\)/,
  );
  assert.match(aboutProgress, /\(min-width: 901px\)/);
  assert.match(projectsProgress, /\(max-width: 900px\)/);
});
