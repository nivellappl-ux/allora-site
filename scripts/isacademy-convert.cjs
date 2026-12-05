// Converts the crawled Webflow HTML into Next.js components + CSS.
// usage: node convert.cjs <projectRoot>
const fs = require("fs");
const path = require("path");
const p5 = require("parse5");

const R = process.argv[2];
const D = path.join(R, "docs/research/isacademy");
const COMP = path.join(R, "src/components/sites/isacademy");
const APP = path.join(R, "src/app");
const PUB = path.join(R, "public/sites/isacademy");
const ORIGIN = "https://www.isacademy.com.ua";

const assetMap = JSON.parse(fs.readFileSync(path.join(D, "asset-map.json"), "utf8"));
const usedNames = new Set(fs.readdirSync(PUB).map((n) => n.toLowerCase()));
const missing = new Map(); // url -> local path (to download)

function localName(u) {
  let b = decodeURIComponent(u.split("?")[0].split("/").pop())
    .replace(/[^\w.\-]+/g, "-")
    .replace(/-+/g, "-");
  if (b.length > 90) b = b.slice(0, 80) + path.extname(b);
  let n = b, i = 1;
  while (usedNames.has(n.toLowerCase())) n = b.replace(/(\.[^.]*)$/, "-" + i++ + "$1");
  usedNames.add(n.toLowerCase());
  return n;
}
function asset(u) {
  u = u.replace(/&amp;/g, "&");
  if (assetMap[u]) return assetMap[u];
  if (missing.has(u)) return missing.get(u);
  const local = "/sites/isacademy/" + localName(u);
  missing.set(u, local);
  return local;
}

function rewriteUrls(v) {
  // srcset-aware: split on ", " followed by http
  if (!/website-files\.com|webflow\.com/.test(v)) return v;
  return v.replace(/https:\/\/(?:cdn\.prod\.website-files\.com|uploads-ssl\.webflow\.com)\/[^\s"'<>]+/g, (m) => {
    // trailing comma (srcset separator) or ')' belonging to css url()
    let tail = "";
    while (/[,]$/.test(m)) { tail = m.slice(-1) + tail; m = m.slice(0, -1); }
    if (/\)$/.test(m) && (m.match(/\(/g) || []).length < (m.match(/\)/g) || []).length) {
      tail = ")" + tail; m = m.slice(0, -1);
    }
    if (/\.(js|css)(\?|$)/.test(m)) return m + tail;
    return asset(m) + tail;
  });
}
function rewriteHref(v) {
  if (v.startsWith(ORIGIN)) v = v.slice(ORIGIN.length) || "/";
  else if (v.startsWith("https://isacademy.com.ua")) v = v.slice(24) || "/";
  return rewriteUrls(v);
}

// ---------- attribute mapping ----------
const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", srcset: "srcSet", readonly: "readOnly",
  maxlength: "maxLength", minlength: "minLength", autocomplete: "autoComplete", autofocus: "autoFocus",
  crossorigin: "crossOrigin", frameborder: "frameBorder", allowfullscreen: "allowFullScreen",
  colspan: "colSpan", rowspan: "rowSpan", datetime: "dateTime", enctype: "encType", autoplay: "autoPlay",
  playsinline: "playsInline", novalidate: "noValidate", accesskey: "accessKey", contenteditable: "contentEditable",
  referrerpolicy: "referrerPolicy", "accept-charset": "acceptCharset", "http-equiv": "httpEquiv",
  spellcheck: "spellCheck", inputmode: "inputMode", fetchpriority: "fetchPriority",
  "xlink:href": "xlinkHref", "xml:space": "xmlSpace", "xmlns:xlink": "xmlnsXlink", "xlink:title": "xlinkTitle",
};
const BOOL = new Set(["checked", "disabled", "required", "multiple", "autoplay", "muted", "loop", "playsinline",
  "hidden", "readonly", "novalidate", "allowfullscreen", "autofocus", "controls", "open", "default", "async", "defer"]);
const DROP_ATTR = new Set(["data-wf-page-id", "data-wf-element-id", "data-turnstile-sitekey"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function styleObj(s) {
  const out = [];
  // split on ; not inside parentheses
  let depth = 0, cur = "";
  for (const ch of s) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur);
  const props = [];
  for (const decl of out) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    let k = decl.slice(0, i).trim();
    const v = rewriteUrls(decl.slice(i + 1).trim());
    if (!k) continue;
    if (!k.startsWith("--")) {
      k = k.toLowerCase();
      if (k.startsWith("-ms-")) k = "ms" + camel(k.slice(3)).replace(/^./, (c) => c.toUpperCase());
      else if (k.startsWith("-")) k = camel(k.slice(1)).replace(/^./, (c) => c.toUpperCase());
      else k = camel(k);
    }
    props.push(`${/^[a-zA-Z]+$/.test(k) ? k : JSON.stringify(k)}: ${JSON.stringify(v)}`);
  }
  return `{{ ${props.join(", ")} }}`;
}

const cls = (n) => (n.attrs || []).find((a) => a.name === "class")?.value || "";
const attr = (n, k) => (n.attrs || []).find((a) => a.name === k)?.value;

// ---------- JSX emitter ----------
function emit(node, opts, depth = 0) {
  const ind = "  ".repeat(depth);
  if (node.nodeName === "#comment") return "";
  if (node.nodeName === "#text") {
    const parentTag = node.parentNode?.tagName;
    let t = node.value;
    if (parentTag === "pre" || parentTag === "textarea") return ind + `{${JSON.stringify(t)}}\n`;
    if (/^\s*$/.test(t)) {
      if (["ul", "ol", "table", "tbody", "thead", "tr", "select", "svg", "g", "defs", "html", "head"].includes(parentTag)) return "";
      if (!t.length) return "";
      return ind + `{" "}\n`;
    }
    t = t.replace(/\s+/g, " ");
    if (/^[^{}<>&"'`\s](?:[^{}<>&"'`]*[^{}<>&"'`\s])?$/.test(t)) return ind + t + "\n";
    return ind + `{${JSON.stringify(t)}}\n`;
  }
  const tag = node.tagName;
  if (!tag) return "";
  if (["script", "noscript", "style", "link", "meta", "template"].includes(tag)) return "";

  const isSvg = node.namespaceURI === "http://www.w3.org/2000/svg";
  const props = [];
  let selectDefault;
  if (tag === "select") {
    const opt = findAll(node, (n) => n.tagName === "option" && attr(n, "selected") !== undefined)[0];
    if (opt) selectDefault = attr(opt, "value") ?? textOf(opt);
  }
  const inputType = (attr(node, "type") || "text").toLowerCase();
  for (const { name, value } of node.attrs || []) {
    if (DROP_ATTR.has(name)) continue;
    if (opts.stripCurrent && name === "aria-current") continue;
    if (tag === "option" && name === "selected") continue;
    if (name === "style") { if (value.trim()) props.push(`style=${styleObj(value)}`); continue; }
    let v = value;
    if (name === "class") {
      v = v.split(/\s+/).filter((c) => c && !(opts.stripCurrent && c === "w--current")).join(" ");
      if (!v) continue;
    }
    if (name === "href") v = rewriteHref(v);
    else v = rewriteUrls(v);
    if (name === 'for' && tag !== 'label' && tag !== 'output') continue;
    let k = ATTR[name] || name;
    if (['maxLength','minLength','tabIndex','colSpan','rowSpan','rows','cols','size','span','start'].includes(k) && /^-?\d+$/.test(v)) { props.push(`${k}={${v}}`); continue; }
    if (isSvg && !ATTR[name] && name.includes("-") && !name.startsWith("data-") && !name.startsWith("aria-")) k = camel(name);
    if (name === "checked") { props.push("defaultChecked"); continue; }
    if (name === "value" && (tag === "textarea" || (tag === "input" && !["submit", "button", "reset", "hidden", "radio", "checkbox"].includes(inputType)))) k = "defaultValue";
    if (BOOL.has(name) && !isSvg) { props.push(k); continue; }
    props.push(`${k}=${JSON.stringify(v)}`);
  }
  if (selectDefault !== undefined) props.push(`defaultValue=${JSON.stringify(selectDefault)}`);
  if (tag === "textarea") {
    const tv = textOf(node);
    if (tv) props.push(`defaultValue=${JSON.stringify(tv)}`);
  }
  const hrefV = tag === "a" ? rewriteHref(attr(node, "href") || "") : "";
  const jsxTag = tag === "a" && hrefV.startsWith("/") && !hrefV.startsWith("//") ? ((opts.usesLink = true), "Link") : tag;
  const open = `<${jsxTag}${props.length ? " " + props.join(" ") : ""}`;
  const kids = tag === "textarea" ? [] : (node.tagName === "template" ? [] : node.childNodes || []);
  if (VOID.has(tag) || !kids.length) return ind + open + " />\n";
  const inner = kids.map((c) => emit(c, opts, depth + 1)).join("");
  if (!inner.trim()) return ind + open + " />\n";
  return ind + open + ">\n" + inner + ind + `</${jsxTag}>\n`;
}
function componentFile(comment, name, node, strip) {
  const o = { stripCurrent: strip };
  const body = emit(node, o, 2);
  const imp = o.usesLink ? 'import Link from "next/link";\n\n' : "";
  return `// ${comment}\n${imp}export function ${name}() {\n  return (\n${body}  );\n}\n`;
}
function findAll(n, pred, acc = []) {
  if (pred(n)) acc.push(n);
  for (const c of n.childNodes || []) findAll(c, pred, acc);
  return acc;
}
const find = (n, pred) => findAll(n, pred)[0];
function textOf(n) {
  return (n.childNodes || []).map((c) => (c.nodeName === "#text" ? c.value : textOf(c))).join("");
}

// ---------- page list ----------
const pages = JSON.parse(fs.readFileSync(path.join(D, "pages.json"), "utf8")).filter((p) => p.file);
const cssEmbeds = new Map();
const routeIndex = [];

function pascal(s) {
  return s.split(/[^a-zA-Z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("") || "Home";
}
function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

let shared = null;
for (const pg of pages) {
  const html = fs.readFileSync(path.join(D, "html", pg.file), "utf8");
  const doc = p5.parse(html);
  for (const st of findAll(doc, (n) => n.tagName === "style")) {
    const css = textOf(st).trim();
    if (!cssEmbeds.has(css)) cssEmbeds.set(css, []);
    cssEmbeds.get(css).push(pg.p);
  }
  const head = find(doc, (n) => n.tagName === "head");
  const meta = (sel) => attr(find(head, sel) || {}, "content");
  const title = textOf(find(head, (n) => n.tagName === "title") || { childNodes: [] }).trim();
  const description = meta((n) => n.tagName === "meta" && attr(n, "name") === "description");
  const ogImage = meta((n) => n.tagName === "meta" && attr(n, "property") === "og:image");

  if (!shared) {
    const nav = find(doc, (n) => cls(n).split(" ").includes("navbar"));
    const footer = find(doc, (n) => n.tagName === "footer");
    write(path.join(COMP, "Navbar.tsx"),
      componentFile(`Generated from ${ORIGIN} (shared navbar, identical on every page).`, "Navbar", nav, true));
    write(path.join(COMP, "Footer.tsx"),
      componentFile(`Generated from ${ORIGIN} (shared footer, identical on every page).`, "Footer", footer, true));
    shared = true;
  }

  const main = find(doc, (n) => cls(n).split(" ").includes("main-wrapper"));
  if (pg.p === "/materials") {
    // Finsweet "pagination" load mode fetches ?page=2 at runtime; inline those items so the local list is complete.
    const extra = p5.parse(fs.readFileSync(path.join(D, "html-extra-materials-page2.html"), "utf8"));
    const isList = (n) => attr(n, "fs-list-element") === "list";
    const target = find(main, isList);
    for (const item of (find(extra, isList)?.childNodes || []).filter((c) => c.tagName)) {
      item.parentNode = target;
      target.childNodes.push(item);
    }
  }
  const segs = pg.p === "/" ? [] : pg.p.slice(1).split("/");
  const compName = pascal(segs.length ? segs.join("-") : "home") + "Page";
  const compRel = segs.length ? segs.join("/") : "home";
  const compFile = path.join(COMP, "pages", compRel + ".tsx");
  write(compFile, componentFile(`Generated from ${ORIGIN}${pg.p}`, compName, main, false));

  const routeDir = path.join(APP, ...segs);
  const importPath = "@/components/sites/isacademy/pages/" + compRel;
  const md = { title };
  if (description) md.description = description;
  const og = { title };
  if (description) og.description = description;
  if (ogImage) og.images = [rewriteUrls(ogImage)];
  md.openGraph = og;
  write(path.join(routeDir, "page.tsx"),
    `import type { Metadata } from "next";\nimport { ${compName} } from "${importPath}";\n\n` +
    `export const metadata: Metadata = ${JSON.stringify(md, null, 2)};\n\n` +
    `export default function Page() {\n  return <${compName} />;\n}\n`);
  routeIndex.push({ source: ORIGIN + pg.p, route: pg.p, component: path.relative(R, compFile).replace(/\\/g, "/") });
}

// ---------- CSS ----------
let wf = fs.readFileSync(path.join(D, "src/isa-devstage.webflow.shared.d18479f15.css"), "utf8");
wf = wf.replace(/url\((["']?)(https:[^"')]+)\1\)/g, (m, q, u) => `url("${asset(u)}")`);
write(path.join(R, "src/styles/isacademy/webflow.css"),
  `/* Webflow shared stylesheet from ${ORIGIN}, asset URLs rewritten to /public/sites/isacademy */\n` + wf);
let emb = `/* Custom code embeds collected from every page of ${ORIGIN} (deduplicated, original order). */\n\n`;
// Browsers silently drop unmatched "}" in the source embeds; PostCSS rejects them.
const balance = (css) => {
  let depth = 0, out = "";
  for (const ch of css) {
    if (ch === "{") depth++;
    if (ch === "}") { if (depth === 0) continue; depth--; }
    out += ch;
  }
  return out + "}".repeat(depth);
};
for (const [css, where] of cssEmbeds) emb +=`/* used on: ${where.length > 4 ? where.length + " pages" : where.join(", ")} */\n${balance(rewriteUrls(css))}\n\n`;
write(path.join(R, "src/styles/isacademy/embeds.css"), emb);

fs.writeFileSync(path.join(D, "route-map.json"), JSON.stringify(routeIndex, null, 1));

// ---------- download missing assets ----------
(async () => {
  const fails = [];
  for (const [u, local] of missing) {
    try {
      const r = await fetch(u);
      if (!r.ok) throw new Error(String(r.status));
      fs.writeFileSync(path.join(R, "public", local), Buffer.from(await r.arrayBuffer()));
      assetMap[u] = local;
    } catch (e) { fails.push(u + " " + e.message); }
  }
  fs.writeFileSync(path.join(D, "asset-map.json"), JSON.stringify(assetMap, null, 1));
  console.log("pages", pages.length, "embeds", cssEmbeds.size, "new assets", missing.size, "failed", fails);
})();
