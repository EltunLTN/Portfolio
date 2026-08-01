import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
let workerPromise;

async function getWorker() {
  workerPromise ??= import(
    new URL(`../dist/server/index.js?test=${process.pid}`, import.meta.url).href
  ).then((module) => module.default);
  return workerPromise;
}

async function render(pathname = "/") {
  const worker = await getWorker();
  return worker.fetch(
    new Request(new URL(pathname, "http://localhost"), {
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

async function source(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

async function collectSourceFiles(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await collectSourceFiles(absolute)));
    } else if (/\.(?:ts|tsx)$/.test(entry.name)) {
      result.push(absolute);
    }
  }
  return result;
}

test("server-renders the redesigned home as a focused overview", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>PROBABIL — Intelligence, Structured<\/title>/i,
  );
  assert.match(html, /Building order/);
  assert.match(html, /from uncertainty\./);
  assert.match(html, /Intelligence is not an effect\./);
  assert.match(html, /No isolated tools\./);
  assert.match(html, /Sherlock AI/);
  assert.match(html, /Car Price Predictor/);
  assert.match(html, /Car Rental Management System/);
  assert.doesNotMatch(html, /BilikBot/);
  assert.doesNotMatch(html, /The Cube of Capabilities/);
  assert.doesNotMatch(html, /COMING IN THE NEXT PHASE/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("all primary routes and a project case study return meaningful HTML", async () => {
  const expectations = [
    ["/about", /Three ways of paying attention\./],
    ["/about/library", /Books, ideas and unfinished questions\./],
    ["/about/cinema", /Films, visual ideas and stories that remained\./],
    ["/about/chess", /Games, decisions, mistakes and decisive moves\./],
    ["/projects", /Ideas made testable\./],
    ["/projects/codeproof-v2", /What needed to change/],
    ["/skills", /Machine learning, mapped honestly\./],
    ["/philosophy", /Technology explains how\. Purpose asks why\./],
    ["/contact", /Let’s build something useful\./],
  ];

  for (const [pathname, pattern] of expectations) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(await response.text(), pattern, pathname);
  }
});

test("about is a focused three-archive gateway with no biography", async () => {
  const response = await render("/about");
  assert.equal(response.status, 200);
  const html = await response.text();

  for (const label of ["Books", "Films", "Chess"]) {
    assert.match(html, new RegExp(`>${label}<`));
  }
  for (const route of [
    "/about/library",
    "/about/cinema",
    "/about/chess",
  ]) {
    assert.match(html, new RegExp(`href="${route}"`));
  }
  assert.doesNotMatch(
    html,
    /Professional timeline|Experience|Education|Certificates|Curiosity shaped by systems/i,
  );
});

test("project routes are data-backed and omit unconfigured links", async () => {
  const projectData = await source("data/projects.ts");
  const projectPage = await source("app/projects/[slug]/page.tsx");
  const projectDetail = await source("components/projects/ProjectDetail.tsx");

  assert.equal((projectData.match(/slug:"/g) ?? []).length, 9);
  assert.equal((projectData.match(/featured:true/g) ?? []).length, 4);
  assert.match(projectPage, /generateStaticParams/);
  assert.match(projectPage, /getProjectBySlug/);
  assert.match(projectPage, /notFound\(\)/);
  assert.match(projectDetail, /liveUrlStatus === "live"/);
  assert.match(projectDetail, /DEPLOYMENT PENDING/);
  assert.match(projectDetail, /Architecture/);
  assert.match(projectDetail, /Challenges/);
  assert.match(projectDetail, /Lessons/);

  const missing = await render("/projects/not-a-real-project");
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /This path does not resolve\./);
});

test("skills remain complete, searchable, honest, and HTML-first", async () => {
  const skillData = await source("data/skills.ts");
  const explorer = await source("components/skills/SkillsExplorer.tsx");
  const skillPage = await source("app/skills/page.tsx");

  assert.equal(
    (skillData.match(/s\("/g) ?? []).length,
    35,
  );
  for (const face of ["01", "02", "03", "04", "05", "06", "07", "08"]) {
    assert.match(skillData, new RegExp(`faceCode:"${face}"`));
  }
  assert.match(skillData, /export const SKILLS=/);
  assert.match(skillData, /CURRENTLY DEVELOPING/);
  assert.doesNotMatch(
    skillData,
    /\b(?:expert|master|10\/10|95%|years? of experience)\b/i,
  );
  assert.match(explorer, /type="search"/);
  assert.match(explorer, /aria-live="polite"/);
  assert.match(explorer, /relatedProjects\.map/);
  assert.match(explorer, /getProjectByTitle/);
  assert.doesNotMatch(skillPage, /Canvas|WebGL|three/i);
});

test("theme, contact, and motion preferences have explicit contracts", async () => {
  const [layout, theme, form, action, styles] = await Promise.all([
    source("app/layout.tsx"),
    source("components/layout/ThemeProvider.tsx"),
    source("components/contact/ContactForm.tsx"),
    source("app/api/contact/route.ts"),
    source("app/globals.css"),
  ]);

  assert.match(layout, /probabil-theme/);
  assert.match(layout, /prefers-color-scheme: dark/);
  assert.match(layout, /suppressHydrationWarning/);
  assert.match(theme, /localStorage/);
  assert.match(theme, /matchMedia/);
  assert.match(form, /disabled=\{!configured\|\|status==="sending"\}/);
  assert.match(action, /RESEND_API_KEY/);
  assert.match(action, /contact_rate_limits/);
  assert.match(action, /idempotency-key/);
  assert.match(action, /AbortSignal\.timeout/);
  assert.match(action, /response\.ok/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);

  const contact = await render("/contact");
  const html = await contact.text();
  assert.match(html, /Secure delivery is not configured yet/);
  assert.match(html, /disabled=""/);
});

test("legacy scroll scenes are gone and only one supporting canvas remains", async () => {
  const styles = await source("app/globals.css");
  assert.doesNotMatch(
    styles,
    /about-scroll-distance|projects-scroll-distance|2720px|4960px|2240px/,
  );
  assert.doesNotMatch(styles, /height:\s*(?:300|500|650)vh/i);

  const files = [
    ...(await collectSourceFiles(path.join(root, "app"))),
    ...(await collectSourceFiles(path.join(root, "components"))),
  ];
  const sources = await Promise.all(files.map((file) => readFile(file, "utf8")));
  assert.equal(
    sources.filter((text) => /from ["']@react-three\/fiber["']/.test(text))
      .length,
    1,
  );
  assert.equal(
    sources.filter((text) => /<Canvas\b/.test(text)).length,
    1,
  );

  for (const removed of [
    "components/layout/SiteExperience.tsx",
    "components/about/AboutCanvas.tsx",
    "components/projects/ProjectsCanvas.tsx",
    "components/skills/SkillsCanvas.tsx",
    "hooks/useAboutProgress.ts",
    "hooks/useProjectsProgress.ts",
  ]) {
    await assert.rejects(access(path.join(root, removed)));
  }
});
