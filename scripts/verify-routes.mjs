import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const PORT = 3105;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const ROUTES = [
  '/',
  '/about',
  '/about/leadership',
  '/about/vision-mission',
  '/academics',
  '/academics/cbse',
  '/academics/cambridge',
  '/academics/results',
  '/boarding-life',
  '/boarding-life/pastoral-care',
  '/boarding-life/safety-wellbeing',
  '/campus',
  '/campus/facilities',
  '/sports',
  '/student-life',
  '/internationalism',
  '/admissions',
  '/admissions/process',
  '/admissions/fee-structure',
  '/admissions/enquiry',
  '/gallery',
  '/achievements',
  '/alumni',
  '/blog',
  '/blog/how-to-choose-a-boarding-school-in-dehradun',
  '/blog/benefits-of-girls-boarding-school-education',
  '/blog/cbse-vs-cambridge-choosing-the-right-curriculum',
  '/blog/what-parents-should-know-about-boarding-school-life',
  '/blog/how-boarding-schools-develop-leadership-skills',
  '/blog/a-parents-guide-to-boarding-school-admissions',
  '/blog/the-importance-of-sports-in-holistic-education',
  '/blog/understanding-safety-and-pastoral-care-in-boarding-schools',
  '/boarding-schools-in-dehradun',
  '/faq',
  '/contact',
  '/privacy-policy',
];

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(BASE_URL + '/');
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error('Server did not start in time');
}

const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT), '-H', '127.0.0.1'], {
  stdio: 'ignore',
});

let failures = 0;

try {
  await waitForServer();

  const titles = new Map();
  const descriptions = new Map();
  const routeSet = new Set(ROUTES);

  for (const route of ROUTES) {
    const res = await fetch(BASE_URL + route);
    const html = await res.text();
    if (res.status !== 200) {
      console.error(`FAIL ${route}: status ${res.status}`);
      failures++;
      continue;
    }

    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1] || '';
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1] || '';
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1] || '';
    const h1Count = [...html.matchAll(/<h1[\s>]/gi)].length;
    const ldScripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

    if (!title || !desc || !canonical || h1Count !== 1 || ldScripts.length === 0) {
      console.error(`SEO ISSUE ${route}: title=${Boolean(title)} desc=${Boolean(desc)} canon=${Boolean(canonical)} h1=${h1Count} jsonld=${ldScripts.length}`);
      failures++;
    }

    if (titles.has(title)) {
      console.error(`DUPLICATE TITLE on ${route} and ${titles.get(title)}: ${title}`);
      failures++;
    }
    titles.set(title, route);

    if (descriptions.has(desc)) {
      console.error(`DUPLICATE DESC on ${route} and ${descriptions.get(desc)}`);
      failures++;
    }
    descriptions.set(desc, route);

    for (const m of ldScripts) {
      try {
        JSON.parse(m[1]);
      } catch (err) {
        console.error(`INVALID JSON-LD on ${route}: ${err.message}`);
        failures++;
      }
    }

    // Check internal hrefs
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (href.startsWith('/_next') || href.startsWith('/images')) continue;
      if (!routeSet.has(href)) {
        console.error(`BROKEN INTERNAL LINK on ${route} -> ${href}`);
        failures++;
      }
    }

    // Check local image src references exist in public/
    const imgSrcs = [...html.matchAll(/src="(\/images\/[^"?]+)"/g)].map((m) => m[1]);
    for (const imgPath of imgSrcs) {
      const fullPath = path.join(process.cwd(), 'public', imgPath);
      if (!fs.existsSync(fullPath)) {
        console.error(`MISSING IMAGE on ${route}: ${imgPath}`);
        failures++;
      }
    }
  }

  // Check 404 status
  const notFoundRes = await fetch(BASE_URL + '/this-page-does-not-exist-404');
  if (notFoundRes.status !== 404) {
    console.error(`404 CHECK FAILED: expected 404, got ${notFoundRes.status}`);
    failures++;
  }

  // Check sitemap.xml and robots.txt
  const sitemapRes = await fetch(BASE_URL + '/sitemap.xml');
  const sitemapText = await sitemapRes.text();
  if (sitemapRes.status !== 200 || !sitemapText.includes('<urlset')) {
    console.error(`SITEMAP FAILED: status ${sitemapRes.status}`);
    failures++;
  }

  const robotsRes = await fetch(BASE_URL + '/robots.txt');
  const robotsText = await robotsRes.text();
  if (robotsRes.status !== 200 || !robotsText.includes('User-Agent')) {
    console.error(`ROBOTS FAILED: status ${robotsRes.status}`);
    failures++;
  }

  console.log(`VERIFIED ${ROUTES.length} routes + 404 + sitemap.xml + robots.txt. Failures: ${failures}`);
  if (failures > 0) process.exitCode = 1;
} finally {
  server.kill('SIGTERM');
}
