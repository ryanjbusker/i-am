import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import test, { after, before } from "node:test";

const serverPath = fileURLToPath(new URL("../dist/standalone/server.js", import.meta.url));
const port = 3200 + (process.pid % 200);
const baseUrl = `http://127.0.0.1:${port}`;
let server;

before(async () => {
  server = spawn(process.execPath, [serverPath], {
    // No DATABASE_URL: these tests must pass without touching a database.
    env: { ...process.env, PORT: String(port), HOST: "127.0.0.1", DATABASE_URL: "" },
    stdio: "ignore",
  });

  const deadline = Date.now() + 30_000;
  for (;;) {
    try {
      await fetch(baseUrl, { signal: AbortSignal.timeout(1_000) });
      return;
    } catch {
      if (Date.now() > deadline) throw new Error("standalone server did not start");
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
});

after(() => {
  server?.kill();
});

test("server-renders the wedding landing page", async () => {
  const response = await fetch(baseUrl, { headers: { accept: "text/html" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Ryan &(?:amp;|#x27;)? ?Eleanor[^<]*<\/title>/i);
  assert.match(html, /Corpus Christi Cathedral/);
  assert.match(html, /March 6th, 2027/);
});

test("server-renders the photos page", async () => {
  const response = await fetch(`${baseUrl}/photos`, { headers: { accept: "text/html" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Ryan &(?:amp;|#x27;)? ?Eleanor[^<]*<\/title>/i);
  // Photos is a client-hydrated page: the heading and gallery live in the escaped RSC payload.
  const rsc = html.replace(/\\"/g, '"');
  assert.match(rsc, /"className":"gallery-header"/);
  assert.match(rsc, /"children":"Photos"/);
  assert.doesNotMatch(html, /Our Engagement/);
  assert.doesNotMatch(html, /A few favorite moments from our engagement session/);
  assert.doesNotMatch(html, /Tap any photo to view it larger/);
  const photos = rsc.match(/\{"name":"[^"]+","w":\d+,"h":\d+\}/g) || [];
  assert.equal(photos.length, 20, `expected 20 gallery photos, got ${photos.length}`);
});

test("server-renders the FAQ page", async () => {
  const response = await fetch(`${baseUrl}/faq`, { headers: { accept: "text/html" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Ryan &(?:amp;|#x27;)? ?Eleanor[^<]*<\/title>/i);
});

test("server-renders the registry page", async () => {
  const response = await fetch(`${baseUrl}/registry`, { headers: { accept: "text/html" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Ryan &(?:amp;|#x27;)? ?Eleanor[^<]*<\/title>/i);
  const rsc = html.replace(/\\"/g, '"').replace(/\\u0026/g, '&');
  const hay = `${html}\n${rsc}`;
  assert.match(hay, /Park Seven Registry/);
  assert.match(hay, /Crate &(?:amp;)? Barrel Registry/);
  assert.match(hay, /Amazon Registry/);
  assert.match(hay, /https:\/\/www\.theparkseven\.com\/registry\.cfm\/61489\/Ehrman_Busker\/March-06-2027/);
  assert.match(hay, /https:\/\/www\.crateandbarrel\.com\/gift-registry\/eleanor-ehrman-and-ryan-busker\/r7674177/);
  assert.match(hay, /https:\/\/www\.amazon\.com\/wedding\/guest-view\/1OXIGTXCJKBK5/);
  assert.equal([...rsc.matchAll(/"target":"_blank"/g)].length, 3, "expected three target=_blank links");
  assert.equal([...rsc.matchAll(/"rel":"noopener noreferrer"/g)].length, 3, "expected three rel=noopener noreferrer links");
  assert.match(hay, /\/images\/registry\/park-seven\.png/);
  assert.match(hay, /\/images\/registry\/crate-and-barrel\.svg/);
  assert.match(hay, /\/images\/registry\/amazon\.svg/);
  assert.doesNotMatch(html, /Coming soon/);
});

test("returns 404 for the removed schedule page", async () => {
  const response = await fetch(`${baseUrl}/schedule`, { headers: { accept: "text/html" } });
  assert.equal(response.status, 404);
});

test("server-renders the travel page with navigation, hotel links, and dining cards", async () => {
  const response = await fetch(baseUrl + "/travel", { headers: { accept: "text/html" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Ryan &(?:amp;|#x27;)? ?Eleanor[^<]*<\/title>/i);
  const rsc = html.replace(/\\"/g, '"').replace(/\\u0026/g, "&");

  // The shared desktop and mobile menu renders only after the hamburger is opened.
  const navigation = await readFile(new URL("../app/components/Navigation.tsx", import.meta.url), "utf8");
  assert.match(navigation, /\{\s*name:\s*"Travel",\s*href:\s*"\/travel"\s*\}/);
  assert.match(rsc, /"Navigation"/);
  assert.match(rsc, /"className":"travel-header"/);

  const expectedLinks = [
  "https://bookings.omnihotels.com/event/corpus-christi/eleanor-and-ryan-wedding",
  "https://www.marriott.com/event-reservations/reservation-link.mi?id=1798667720020&key=GRP&app=resvlink&_branch_match_id=1571223524282192124&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXTywo0MtNLCrKzC8p0UvOz9UvSi0uy0wtN7LPTLE1NLe0MDMzNzcyMDAyUMtOrbR1DwpQSywosAWpysnMy1arK0pNSy0qysxLj08qyi8vTi2ydc4oys9NBQA%2BYs8TYQAAAA%3D%3D",
  "https://lindasrestaurant.us/",
  "https://centralkitchencc.com/",
  "https://www.lucyssnackbar.com/",
  "https://hesterscafe.com/",
  "https://www.executivesurfclub.com/",
  "https://waterstreetoysterbar.com/",
  "https://harrisonslanding.net/",
  "https://www.lucianositalian.com/",
  "https://bandjspizza.com/",
  "https://www.gallery41cc.com/"
];
  const links = [...rsc.matchAll(/"href":"(https?:[^"]+)","target":"_blank","rel":"noopener noreferrer"/g)].map((m) => m[1]);
  // Streamed sections can arrive out of order.
  assert.deepEqual([...new Set(links)].sort(), [...expectedLinks].sort());
  assert.equal([...rsc.matchAll(/"target":"_blank"/g)].length, [...rsc.matchAll(/"rel":"noopener noreferrer"/g)].length);
  assert.ok((rsc.match(/"Book in our block"/g) || []).length >= 2);

  const expectedTexts = [
  "Hotel blocks",
  "Taste of Our Home",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Omni Corpus Christi Hotel",
  "Residence Inn by Marriott Corpus Christi Downtown",
  "Linda's Restaurant",
  "Hi-Ho Restaurant",
  "Central Kitchen",
  "Lucy's Snackbar",
  "Hester's Cafe",
  "Executive Surf Club",
  "Water Street Oyster Bar",
  "Harrison's Landing",
  "Luciano's",
  "B&J's Pizza",
  "Gallery 41 Water's Edge Grill",
  "Busker's Favorite Dive Breakfast!",
  "Ehrman's Favorite Dive Breakfast!",
  "Eleanor's: Two sausage, egg, and cheese tacos.",
  "Ryan's: Bacon, egg, and potato.",
  "Corpus Classic!",
  "Anything on the menu!",
  "Eleanor's: Lasagna or Chicken alfredo.",
  "Ryan's: Pork Chops.",
  "Ryan: Eat a whole large pizza of your choosing.",
  "309 N Water St,",
  "(361) 881-9448"
];
  for (const text of expectedTexts) {
    assert.ok(rsc.includes(text), "expected travel page to include " + text);
  }

  const cards = [...rsc.matchAll(/\["\$","li","([^"]+)",\{"className":"travel-item"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(cards)], [
  "Omni Corpus Christi Hotel",
  "Residence Inn by Marriott Corpus Christi Downtown",
  "Linda's Restaurant",
  "Hi-Ho Restaurant",
  "Central Kitchen",
  "Lucy's Snackbar",
  "Hester's Cafe",
  "Executive Surf Club",
  "Water Street Oyster Bar",
  "Harrison's Landing",
  "Luciano's",
  "B&J's Pizza",
  "Gallery 41 Water's Edge Grill"
]);
  assert.ok(rsc.indexOf('"Hotel blocks"') < rsc.indexOf('"Taste of Our Home"'));
  assert.doesNotMatch(html, /save-the-date/i);
});
