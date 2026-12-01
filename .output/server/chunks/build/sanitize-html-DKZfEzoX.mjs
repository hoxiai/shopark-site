const DROPPED_TAGS = ["script", "iframe", "object", "embed", "style", "link", "meta", "base", "form", "svg", "math", "template", "noscript"];
const decodeHtmlEntitiesForSchemeCheck = (value) => value.replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
  const code = Number.parseInt(hex, 16);
  return Number.isFinite(code) ? String.fromCodePoint(code) : "";
}).replace(/&#([0-9]+);?/g, (_, dec) => {
  const code = Number.parseInt(dec, 10);
  return Number.isFinite(code) ? String.fromCodePoint(code) : "";
}).replace(/[\u0000-\u001f\u007f\s]+/g, "");
const unsafeUrl = (value) => {
  const normalized = decodeHtmlEntitiesForSchemeCheck(value);
  return /^(?:\/|\\)*(?:javascript|vbscript|data):/i.test(normalized);
};
function sanitizeRichHtml(value) {
  let html = String(value || "");
  for (let pass = 0; pass < 3; pass += 1) {
    const prev = html;
    html = html.replace(/<!--[\s\S]*?-->/g, "");
    for (const tag of DROPPED_TAGS) {
      const paired = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, "gi");
      const single = new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi");
      html = html.replace(paired, "").replace(single, "");
    }
    html = html.replace(/\s+(?:on[a-z0-9:-]+|style|srcdoc)\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi, "");
    if (html === prev) break;
  }
  const quotedUrl = /\s+(href|src|xlink:href|action|formaction)\s*=\s*(['"])\s*([^'"]*)\2/gi;
  const bareUrl = /\s+(href|src|xlink:href|action|formaction)\s*=\s*([^\s"'=<>`]+)/gi;
  return html.replace(quotedUrl, (match, _attr, _quote, url) => unsafeUrl(String(url)) ? "" : match).replace(bareUrl, (match, _attr, url) => unsafeUrl(String(url)) ? "" : match);
}

export { sanitizeRichHtml as s };
//# sourceMappingURL=sanitize-html-DKZfEzoX.mjs.map
