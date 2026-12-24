var c=Object.defineProperty;var s=(r,e)=>c(r,"name",{value:e,configurable:!0});import{marked as a}from"marked";a.setOptions({gfm:!0,breaks:!0});function p(r){if(!r||!r.trim())return"";try{return a.parse(r,{async:!1}).trim()}catch(e){return console.error("Failed to parse markdown to html:",e),r}}s(p,"markdownToHtml");function o(r){return!r||typeof r!="string"?!1:[/^#{1,6}\s+/m,/^\s*[-*+]\s+/m,/^\s*\d+\.\s+/m,/^\s*>\s+/m,/```[\s\S]*?```/,/`[^`\n]+`/,/\[[^\]]+\]\([^)]+\)/,/!\[[^\]]*\]\([^)]+\)/,/\*\*[^*]+\*\*/,/~~[^~]+~~/,/\|.+\|.+\|\n\|[-:\s|]+\|/m,/^---$/m].some(n=>n.test(r))}s(o,"isMarkdownContent");function g(r){let e=r;return e=e.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,""),e=e.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi,""),e=e.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi,`# $1

`),e=e.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi,`## $1

`),e=e.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi,`### $1

`),e=e.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi,`#### $1

`),e=e.replace(/<h5[^>]*>([\s\S]*?)<\/h5>/gi,`##### $1

`),e=e.replace(/<h6[^>]*>([\s\S]*?)<\/h6>/gi,`###### $1

`),e=e.replace(/<pre[^>]*><code(?: class="language-([a-zA-Z0-9_-]+)")?[^>]*>([\s\S]*?)<\/code><\/pre>/gi,(n,t,i)=>`\`\`\`${t||""}
${i.trim()}
\`\`\`

`),e=e.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi,(n,t)=>t.replace(/<[^>]+>/g,"").trim().split(`
`).map(l=>`> ${l.trim()}`).join(`
`)+`

`),e=e.replace(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi,"**$1**"),e=e.replace(/<(?:em|i)[^>]*>([\s\S]*?)<\/(?:em|i)>/gi,"*$1*"),e=e.replace(/<(?:s|del|strike)[^>]*>([\s\S]*?)<\/(?:s|del|strike)>/gi,"~~$1~~"),e=e.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi,"`$1`"),e=e.replace(/<a\s+[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,"[$2]($1)"),e=e.replace(/<img\s+[^>]*src="([^"]*)"(?:\s+alt="([^"]*)")?[^>]*>/gi,"![$2]($1)"),e=e.replace(/<hr\s*\/?>/gi,`---

`),e=e.replace(/<br\s*\/?>/gi,`
`),e=e.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi,`- $1
`),e=e.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi,`$1

`),e=e.replace(/<[^>]+>/g,""),e.trim()}s(g,"regexHtmlToMarkdown");function m(r){return!r||!r.trim()?"":g(r).replace(/\n{3,}/g,`

`).trim()}s(m,"htmlToMarkdown");export{m as h,o as i,p as m};
//# sourceMappingURL=markdown-CTbgD6Gu.mjs.map
