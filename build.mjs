// Keeps the menu and footer the same on every page. Edit src/menu.json or src/partials/*, then run: node build.mjs
// No dependencies. It rewrites the <header class="site"> and <footer class="site"> blocks in each root .html file.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
const menu = JSON.parse(readFileSync('src/menu.json', 'utf8')).items;
const header = readFileSync('src/partials/header.html', 'utf8').trim();
const footer = readFileSync('src/partials/footer.html', 'utf8').trim();
// Versions live in src/version.json only. The site version shows in every footer; a product's version shows in the
// footer of that product's pages. Rules for changing the numbers are in CHANGELOG.md.
const ver = JSON.parse(readFileSync('src/version.json', 'utf8'));
const versionLine = file => {
  const p = Object.values(ver.products || {}).find(x => (x.pages || []).includes(file));
  return (p ? `${p.name} version ${p.version} · ` : '') + `Website version ${ver.site}`;
};
const appLine = (file, html) => {
  for (const p of Object.values(ver.products)) {
    const pre = p.preview && p.preview.pages.includes(file);
    if (!pre && !(p.pages || []).includes(file) && !(p.allWith && html.includes(p.allWith))) continue;
    const name = p.name + (pre ? ' (preview)' : ''), id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return `<p class="ys-version" style="text-align:center;font-size:.85rem;margin:24px 0 8px">${p.name} version ${pre ? p.preview.version + ' preview' : p.version} &middot; <a href="${pre ? 'whats-new-previews.html' : 'whats-new.html'}#${id}">What's new in ${p.name}</a>` +
      (html.includes('<footer class="site">') ? '' : ` &middot; Website version ${ver.site}`) + '</p>';
  }
  throw new Error(`${file} has a version line but no app in src/version.json`);
};
// "What's new" page: built from CHANGELOG.md, with version numbers and no dates. Lines that mention people, AI agents,
// and the AI team are trimmed; every entry is shown.
{
  const full = readFileSync('CHANGELOG.md', 'utf8');
  // Every app keeps the same two things: a version in src/version.json and its own section in CHANGELOG.md. The build stops if they disagree.
  const parts = full.slice(full.indexOf('\n## ')).split(/\n(?=## )/).filter(p => p.startsWith('## '));
  const newest = name => { const p = parts.find(x => x.split('\n')[0] === '## ' + name); return p && (p.match(/^- \*\*([0-9.x]+)\*\*/m) || [])[1]; };
  for (const [name, v] of [['Website', ver.site], ...Object.values(ver.products).flatMap(p => [p.version && [p.name, p.version], p.preview && [p.name + ' (preview)', p.preview.version]].filter(Boolean))])
    if (newest(name) !== v) throw new Error(`${name}: version.json says ${v}, but the newest CHANGELOG.md entry is ${newest(name)}`);
  for (const hidden of [false, true]) {
  const log = '\n' + parts.filter(p => /^## .*\(preview\)/.test(p) === hidden).join('\n');
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/`([^`]*)`/g, '$1');
  let body = '', left = 0, shown = 0, open = false; const sections = [];
  for (const line of log.slice(log.indexOf('\n## ')).split('\n')) {
    const h = line.match(/^## (.+)$/);
    if (h) { if (open) body += '</ul>\n'; { const id = h[1].toLowerCase().replace(/[^a-z0-9]+/g, '-'); sections.push([id, h[1]]); body += `<h2 id="${id}">${esc(h[1])}</h2>\n<ul class="log">\n`; } open = true; continue; }
    const m = line.match(/^- \*\*([0-9.x]+)\*\*(?: \([^)]*\))?: (.+)$/);
    if (!m) continue;
    const text = m[2].replace(/ \((?:name chosen|design [^)]*approved) by Manish\)/g, '').replace(/ \(design ([^,)]*), ("[^"]*"), approved by Manish\)/g, '')
      .replace(/, as Manish chose/g, '').replace(/, approved by Manish/g, '');
    // Every entry is shown. Only internal wording is trimmed: who decided, and sentences about the AI team, which the site keeps hidden.
    const clean = text.replace(/ \((?:decided|chosen) by Manish\)/g, '').replace(/ \(name chosen by Manish\)/g, '').replace(/;\s*the AI agent [^.;]*/g, '')
      .split(/(?<=\.)\s+/).filter(x => !/AI agent|AI team|AI notes/.test(x)).join(' ');
    if (!clean.trim()) { left++; continue; }
    body += `<li><strong>Version ${m[1]}</strong> ${esc(clean)}</li>\n`; shown++;
  }
  if (open) body += '</ul>\n';
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>What's new${hidden ? ' in the previews' : ''} | Yaanstep</title>${hidden ? '\n<meta name="robots" content="noindex">' : ''}
<meta name="description" content="Versions and improvements to the Yaanstep website and apps.">
<link rel="icon" href="assets/logo-mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/style.css">
<link rel="stylesheet" href="assets/themes.css">
<script src="assets/theme.js"></script>
<script src="assets/analytics-config.js" defer></script><script src="assets/analytics.js" defer></script>
<style>.jump{display:flex;flex-wrap:wrap;gap:.4rem .9rem;font-weight:700}.log{padding-left:1.1rem}.log li{margin:.5rem 0}.log strong{display:block}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site"></header>
<main id="main" class="wrap">
<h1>What's new${hidden ? ' in the previews' : ''}</h1>
<p>Every change to the website and to each app, newest first, by version number.</p>
<p class="jump">${sections.map(([id, n]) => `<a href="#${id}">${esc(n)}</a>`).join(' · ')}</p>
${body}</main>
<footer class="site"></footer>
</body>
</html>
`;
  writeFileSync(hidden ? 'whats-new-previews.html' : 'whats-new.html', page);
  console.log(`${hidden ? 'whats-new-previews.html' : 'whats-new.html'}: ${shown} entries shown, ${left} internal entries left off`);
  }
}
// Home page count for Yaanstep Diya: counted from the published story files and rounded down, so it is never ahead of the truth.
{
  const w = {}; const ctx = vm.createContext({ window: w, document: {}, navigator: { userAgent: '' } });
  vm.runInContext(readFileSync('assets/diya-stories.js', 'utf8'), ctx);
  const d = readFileSync('diya.html', 'utf8');
  for (const m of d.matchAll(/assets\/(diya-story-[a-z0-9-]+\.js)/g)) vm.runInContext(readFileSync('assets/' + m[1], 'utf8'), ctx);
  const all = Object.values(w.YD_STORIES || {}).filter(s => s.chapters && s.chapters.length);
  const stories = all.length, books = all.reduce((n, s) => n + s.chapters.length, 0);
  const down = (n, step) => Math.floor(n / step) * step;
  const text = `${down(stories, 10)}+ stories told in ${down(books, books >= 100 ? 50 : 10)}+ short picture books, and more.`;
  const f = 'index.html', h = readFileSync(f, 'utf8');
  const out = h.replace(/<!--DIYA_COUNT-->[\s\S]*?<!--\/DIYA_COUNT-->/, `<!--DIYA_COUNT-->${text}<!--/DIYA_COUNT-->`);
  if (out !== h) writeFileSync(f, out);
  console.log(`Yaanstep Diya: ${stories} stories, ${books} chapters; home page says "${text}"`);
}
let changed = 0;
for (const file of readdirSync('.').filter(f => f.endsWith('.html'))) {
  const nav = menu.map(m => {
    const current = file === m.href || (m.also || []).includes(file);
    return `<a href="${m.href}"${m.cta ? ' class="nav-cta"' : ''}${current ? ' aria-current="page"' : ''}>${m.label}</a>`;
  }).join('');
  let html = readFileSync(file, 'utf8');
  const before = html;
  html = html.replace(/<header class="site">[\s\S]*?<\/header>/, header.replace('{{NAV}}', nav));
  html = html.replace(/<footer class="site">[\s\S]*?<\/footer>/, footer.replace('{{VERSION}}', versionLine(file)));
  // The same version line in every app: its version, its own change log, and the website version.
  if (html.includes('<!--APPVER-->')) html = html.replace(/<!--APPVER-->[\s\S]*?<!--\/APPVER-->/, '<!--APPVER-->' + appLine(file, html) + '<!--/APPVER-->');
  if (html !== before) { writeFileSync(file, html); changed++; }
}
// The version written inside an app's code always follows version.json.
for (const p of Object.values(ver.products)) for (const x of [p, p.preview]) for (const [f, start] of Object.entries((x && x.code) || {})) {
  const s = readFileSync(f, 'utf8'), i = s.indexOf(start); if (i < 0) throw new Error(`no version found in ${f}`);
  const j = i + start.length, out = s.slice(0, j) + x.version + s.slice(s.indexOf("'", j)); if (out !== s) writeFileSync(f, out);
}
console.log(`menu and footer synced in ${changed} page(s)`);
