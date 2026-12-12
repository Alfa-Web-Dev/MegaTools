import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n(),u=`<!DOCTYPE html>
<html>
  <body>
    <h2>Forum Update</h2>
    <p><strong>Welcome</strong> to our <em>community board</em>.</p>
    <p>Visit <a href="https://example.com">our website</a> for updates.</p>
    <ul>
      <li>New features released</li>
      <li>Bug fixes applied</li>
    </ul>
    <blockquote>Thanks for being part of the community.</blockquote>
  </body>
</html>`,d=new Set(`address.article.aside.blockquote.div.dl.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hr.main.nav.ol.p.pre.section.table.ul`.split(`.`)),f=e=>e.replace(/\u00a0/g,` `).replace(/[ \t]+\n/g,`
`).replace(/\n[ \t]+/g,`
`).replace(/\n{3,}/g,`

`).trim();function p(){let[e,t]=(0,c.useState)(``),n=(0,c.useMemo)(()=>{if(!e.trim())return``;let t=new DOMParser().parseFromString(e,`text/html`),n=e=>{if(e.nodeType===Node.TEXT_NODE)return e.textContent||``;if(e.nodeType!==Node.ELEMENT_NODE)return``;let t=e.tagName.toLowerCase(),r=f(Array.from(e.childNodes).map(n).join(``));switch(t){case`br`:return`
`;case`b`:case`strong`:return r?`[b]${r}[/b]`:``;case`i`:case`em`:return r?`[i]${r}[/i]`:``;case`u`:return r?`[u]${r}[/u]`:``;case`s`:case`strike`:case`del`:return r?`[s]${r}[/s]`:``;case`code`:return r?`[code]${r}[/code]`:``;case`pre`:return r?`[code]${e.textContent||``}[/code]\n`:``;case`blockquote`:return r?`[quote]${r}[/quote]\n`:``;case`a`:{let t=e.getAttribute(`href`);return t?r?`[url=${t}]${r}[/url]`:`[url]${t}[/url]`:r}case`img`:{let t=e.getAttribute(`src`);return t?`[img]${t}[/img]`:``}case`h1`:case`h2`:case`h3`:case`h4`:case`h5`:case`h6`:return r?`[b]${r}[/b]\n`:``;case`ul`:{let t=Array.from(e.children).filter(e=>e.tagName.toLowerCase()===`li`).map(e=>`[ * ]${f(n(e)).replace(/^\[\s\*\s\]/,``)}`.replace(`[ * ]`,`[*]`)).join(`
`);return t?`[list]\n${t}\n[/list]\n`:``}case`ol`:{let t=Array.from(e.children).filter(e=>e.tagName.toLowerCase()===`li`).map(e=>`[ * ]${f(n(e)).replace(/^\[\s\*\s\]/,``)}`.replace(`[ * ]`,`[*]`)).join(`
`);return t?`[list=1]\n${t}\n[/list]\n`:``}case`li`:return r?`[*]${r}`:``;case`table`:{let t=Array.from(e.querySelectorAll(`:scope > tbody > tr, :scope > tr`)).map(e=>{let t=Array.from(e.querySelectorAll(`:scope > th, :scope > td`)).map(e=>`[td]${f(n(e))}[/td]`).join(``);return t?`[tr]${t}[/tr]`:``}).join(``);return t?`[table]${t}[/table]\n`:``}case`p`:case`div`:case`section`:case`article`:return r?`${r}\n`:``;case`hr`:return`[hr]
`;default:return d.has(t)?r?`${r}\n`:``:r}};return f([(t.querySelector(`title`)?.textContent||``).trim(),Array.from(t.body.childNodes).map(n).join(``)].filter(Boolean).join(`
`)).replace(/\n{2,}/g,`
`)},[e]);return(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`HTML Input`,placeholder:`Paste your HTML here...`,value:e,onChange:e=>t(e.target.value),rows:20,language:`html`,showFileUploadButton:!0,sample:u})}),(0,l.jsx)(o,{children:(0,l.jsx)(r,{label:`BBCode Output`,placeholder:`Converted BBCode will appear here...`,value:n,readOnly:!0,rows:20,language:`text`,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`converted.bbcode.txt`,showClearButton:!1})})]})}s(p);