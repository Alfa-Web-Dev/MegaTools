import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./marked.esm-CNpgnoMz.js";var u=e(t(),1),d=n(),f=`# Quarterly Product Update

Our **spring release** focuses on *speed* and reliability. Read the [release notes](https://example.com/releases/spring) for the full list.

## Highlights

- Rewritten import pipeline
- New dashboard widgets
- [x] Migrated billing
- [ ] Scheduled exports

## Migration Steps

1. Back up your workspace
2. Run the importer
3. Verify dashboards

> Keep the previous version around for a week before deleting it.

\`\`\`javascript
const client = new NotionClient({ token: process.env.NOTION_TOKEN });

await client.blocks.children.append({
    block_id: pageId,
    children: blocks,
});
\`\`\`

## Feature Comparison

| Feature | Free | Pro |
| ------- | ---- | --- |
| Projects | 3 | Unlimited |
| History | 7 days | 1 year |

---

Questions? Contact support@example.com.`,p=[{value:`blocks`,label:`Block array`},{value:`children`,label:`children payload`}],m=[`bold`,`italic`,`strikethrough`,`underline`,`code`],h={js:`javascript`,jsx:`javascript`,ts:`typescript`,tsx:`typescript`,py:`python`,rb:`ruby`,sh:`shell`,bash:`bash`,zsh:`shell`,yml:`yaml`,md:`markdown`,csharp:`c#`,cs:`c#`,"c++":`c++`,cpp:`c++`,plaintext:`plain text`,text:`plain text`},g=new Set(`abap,arduino,bash,basic,c,c#,c++,clojure,coffeescript,css,dart,diff,docker,elixir,elm,erlang,flow,fortran,f#,gherkin,git,glsl,go,graphql,groovy,haskell,html,java,javascript,json,julia,kotlin,latex,less,lisp,livescript,lua,makefile,markdown,markup,matlab,mermaid,nix,objective-c,ocaml,pascal,perl,php,plain text,powershell,prolog,protobuf,python,r,reason,ruby,rust,sass,scala,scheme,scss,shell,sql,swift,typescript,vb.net,verilog,vhdl,visual basic,webassembly,xml,yaml`.split(`,`));function _(e){if(!e)return`plain text`;let t=e.trim().toLowerCase(),n=h[t]||t;return g.has(n)?n:`plain text`}function v(e,t,n,r){t!=null&&t!==``&&String(t).split(`
`).forEach((t,i)=>{if(i>0&&e.push({type:`text`,text:{content:`
`}}),t===``)return;let a={type:`text`,text:{content:t}},o={};m.forEach(e=>{n[e]&&(o[e]=!0)}),Object.keys(o).length>0&&(a.annotations=o);let s=r??n.href;s&&(a.href=s),e.push(a)})}function y(e,t={}){let n=[],r=(e,t)=>{(e||[]).forEach(e=>{switch(e.type){case`text`:e.tokens&&e.tokens.length>0?r(e.tokens,t):v(n,e.text,t);break;case`strong`:r(e.tokens,{...t,bold:!0});break;case`em`:r(e.tokens,{...t,italic:!0});break;case`del`:r(e.tokens,{...t,strikethrough:!0});break;case`codespan`:v(n,e.text,{...t,code:!0});break;case`link`:r(e.tokens,{...t,href:e.href});break;case`image`:v(n,e.text||e.href||`image`,t);break;case`br`:n.push({type:`text`,text:{content:`
`}});break;case`escape`:case`html`:v(n,e.text,t);break;default:e.tokens&&e.tokens.length>0?r(e.tokens,t):e.text&&v(n,e.text,t)}})};return r(e,t),n.length===0&&n.push({type:`text`,text:{content:``}}),n}function b(e){let t=[];return(e.tokens||[]).forEach(e=>{if(e.type===`text`||e.type===`paragraph`)t.push(...e.tokens||[]);else if(e.type===`list`)return;else e.type!==`space`&&t.push(e)}),t}function x(e){return(e.tokens||[]).filter(e=>e.type===`list`)}function S(e,t){let n=y(b(e)),r=[];if(x(e).forEach(e=>{r.push(...C(e))}),e.task){let t={object:`block`,type:`to_do`,to_do:{rich_text:n,checked:!!e.checked}};return r.length>0&&(t.to_do.children=r),t}let i=t?`numbered_list_item`:`bulleted_list_item`,a={object:`block`,type:i,[i]:{rich_text:n}};return r.length>0&&(a[i].children=r),a}function C(e){return(e.items||[]).map(t=>S(t,e.ordered))}function w(e){let t=e.tokens||[];return t.length===1&&t[0].type===`image`&&t[0].href?{object:`block`,type:`image`,image:{type:`external`,external:{url:t[0].href}}}:{object:`block`,type:`paragraph`,paragraph:{rich_text:y(t)}}}function T(e){let t=[];return e.forEach(e=>{switch(e.type){case`space`:break;case`heading`:{let n=`heading_${Math.min(Math.max(e.depth||1,1),3)}`;t.push({object:`block`,type:n,[n]:{rich_text:y(e.tokens)}});break}case`paragraph`:t.push(w(e));break;case`code`:t.push({object:`block`,type:`code`,code:{rich_text:[{type:`text`,text:{content:e.text||``}}],language:_(e.lang)}});break;case`blockquote`:{let n=[];(e.tokens||[]).forEach(e=>{e.type===`paragraph`||e.type===`text`?n.push(...y(e.tokens||[e])):e.type===`list`&&e.items.forEach(e=>{n.push(...y(b(e)))})}),t.push({object:`block`,type:`quote`,quote:{rich_text:n.length>0?n:[{type:`text`,text:{content:``}}]}});break}case`list`:t.push(...C(e));break;case`hr`:t.push({object:`block`,type:`divider`,divider:{}});break;case`table`:{let n=(e.header||[]).map(e=>({type:`text`,text:{content:e.text||``}})),r=(e.rows||[]).map(e=>({object:`block`,type:`table_row`,table_row:{cells:e.map(e=>[{type:`text`,text:{content:e.text||``}}])}}));t.push({object:`block`,type:`table`,table:{table_width:e.header?e.header.length:1,has_column_header:!0,has_row_header:!1,children:[{object:`block`,type:`table_row`,table_row:{cells:n.map(e=>[e])}},...r]}});break}case`html`:t.push({object:`block`,type:`paragraph`,paragraph:{rich_text:[{type:`text`,text:{content:e.text||``}}]}});break;default:e.tokens&&e.tokens.length>0&&t.push(...T(e.tokens))}}),t}function E(){let[e,t]=(0,u.useState)(``),[n,c]=(0,u.useState)(`blocks`),m=(0,u.useMemo)(()=>{if(!e.trim())return[];try{return T(l.lexer(e))}catch{return[]}},[e]),h=(0,u.useMemo)(()=>m.length===0?``:JSON.stringify(n===`children`?{children:m}:m,null,2),[m,n]);return(0,d.jsxs)(o,{children:[(0,d.jsx)(a,{children:(0,d.jsx)(r,{name:`markdown-to-notion-input`,label:`Markdown Input`,value:e,onChange:e=>t(e.target.value),language:`markdown`,placeholder:`# Paste or type Markdown here...`,sample:f,rows:22})}),(0,d.jsxs)(s,{children:[(0,d.jsx)(i,{id:`markdown-to-notion-format`,label:`JSON Output Format`,value:n,onChange:e=>c(e.target.value),options:p}),(0,d.jsxs)(`div`,{className:`mt-3 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-4 py-3`,children:[(0,d.jsx)(`span`,{className:`text-sm text-gray-600`,children:`Notion blocks generated`}),(0,d.jsx)(`span`,{className:`text-2xl font-bold text-primary-600`,"data-testid":`block-count`,children:m.length})]}),(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(r,{name:`markdown-to-notion-output`,label:`Notion Blocks (JSON)`,value:h,readOnly:!0,language:`json`,placeholder:`Notion block JSON appears here as you type...`,rows:18,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`notion-blocks.json`})}),(0,d.jsxs)(`p`,{className:`mt-2 text-xs text-gray-500`,children:[`Output is compatible with the Notion API. Paste it into the append block children endpoint, or wrap it in the`,` `,(0,d.jsx)(`code`,{className:`rounded bg-gray-100 px-1`,children:`children`}),` `,`payload using the format selector above.`]})]})]})}c(E);