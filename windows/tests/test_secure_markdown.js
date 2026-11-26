"use strict";
const assert = require("node:assert/strict");
const secure = require("../ui/secure_markdown.js");

assert.equal(secure.escapeHtml('<script "x"> &'), '&lt;script &quot;x&quot;&gt; &amp;');
assert.equal(secure.safeUrl("https://example.com/path"), "https://example.com/path");
assert.equal(secure.safeUrl("http://127.0.0.1:8080/"), "http://127.0.0.1:8080/");
assert.equal(secure.safeUrl("javascript:alert(1)"), null);
assert.equal(secure.safeUrl("data:text/html,<script>alert(1)</script>"), null);
assert.equal(secure.safeUrl("https://user:pass@example.com/"), null);
assert.equal(secure.safeUrl("https://example.com/a b"), null);
assert.equal(secure.safeUrl("https://example.com/" + "x".repeat(2050)), null);

const attack = secure.renderInline('[click](javascript:alert(1)) <img src=x onerror="alert(1)">');
assert.equal(attack.includes("<img"), false);
assert.equal(attack.includes('href="javascript:'), false);
assert.ok(attack.includes("click"));
assert.ok(attack.includes("&lt;img"));
assert.ok(attack.includes("onerror=&quot;alert(1)&quot;"));

const good = secure.renderInline('**safe** [Stagepulse](https://stagepulse.com.tr)');
assert.ok(good.includes("<strong>safe</strong>"));
assert.ok(good.includes('href="https://stagepulse.com.tr/"'));
assert.ok(good.includes('rel="noopener noreferrer"'));

console.log("SECURE_MARKDOWN_TESTS_OK");
