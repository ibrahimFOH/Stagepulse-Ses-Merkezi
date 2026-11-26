(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.StagepulseSecureMarkdown = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function() {
  "use strict";

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function safeUrl(value) {
    const candidate = String(value ?? "").trim();
    if (!candidate || candidate.length > 2048 || /[\u0000-\u0020\\]/.test(candidate)) return null;
    try {
      const parsed = new URL(candidate);
      if (!["http:", "https:"].includes(parsed.protocol)) return null;
      if (parsed.username || parsed.password) return null;
      return parsed.href;
    } catch (_) {
      return null;
    }
  }

  function formatPlain(text) {
    return escapeHtml(text)
      .replace(/`([^`\n]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  }

  function renderInline(value) {
    const source = String(value ?? "");
    const linkPattern = /\[([^\]\n]{1,500})\]\(([^)\s]{1,2048})\)/g;
    let html = "";
    let cursor = 0;
    for (const match of source.matchAll(linkPattern)) {
      const index = match.index ?? 0;
      html += formatPlain(source.slice(cursor, index));
      const url = safeUrl(match[2]);
      if (url) {
        html += '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">'
          + formatPlain(match[1]) + "</a>";
      } else {
        html += formatPlain(match[1]);
      }
      cursor = index + match[0].length;
    }
    html += formatPlain(source.slice(cursor));
    return html;
  }

  return Object.freeze({ escapeHtml, safeUrl, renderInline });
});
