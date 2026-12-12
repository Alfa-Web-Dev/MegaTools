import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=(e,t,n)=>e.replace(t,n);function u(e){if(!e||!e.trim())return``;let t=e;return t=l(t,/\[b\](.*?)\[\/b\]/gis,(e,t)=>`**${t.trim()}**`),t=l(t,/\[i\](.*?)\[\/i\]/gis,(e,t)=>`*${t.trim()}*`),t=l(t,/\[s\](.*?)\[\/s\]/gis,(e,t)=>`~~${t.trim()}~~`),t=l(t,/\[code\](.*?)\[\/code\]/gis,(e,t)=>`\`${t}\``),t=l(t,/\[pre\](.*?)\[\/pre\]/gis,(e,t)=>`\n\`\`\`\n${t.trim()}\n\`\`\`\n`),t=l(t,/\[url=(.*?)\](.*?)\[\/url\]/gis,(e,t,n)=>`[${n.trim()}](${t.trim()})`),t=l(t,/\[url\](.*?)\[\/url\]/gis,(e,t)=>`[${t.trim()}](${t.trim()})`),t=l(t,/\[img\](.*?)\[\/img\]/gis,(e,t)=>`![](${t.trim()})`),t=l(t,/\[quote=(.*?)\](.*?)\[\/quote\]/gis,(e,t,n)=>`> **${t.trim()}**\n> ${n.trim().replace(/\n/g,`
> `)}\n`),t=l(t,/\[quote\](.*?)\[\/quote\]/gis,(e,t)=>`> ${t.trim().replace(/\n/g,`
> `)}\n`),t=l(t,/\[email=(.*?)\](.*?)\[\/email\]/gis,(e,t,n)=>`[${n.trim()}](mailto:${t.trim()})`),t=l(t,/\[email\](.*?)\[\/email\]/gis,(e,t)=>`[${t.trim()}](mailto:${t.trim()})`),t=l(t,/\[hr\]/gi,`
---
`),t=l(t,/\[br\]/gi,`  
`),t=l(t,/\[list=1\](.*?)\[\/list\]/gis,(e,t)=>t.split(/\[\*\]/).map(e=>e.trim()).filter(Boolean).map((e,t)=>`${t+1}. ${e}`).join(`
`)),t=l(t,/\[list\](.*?)\[\/list\]/gis,(e,t)=>t.split(/\[\*\]/).map(e=>e.trim()).filter(Boolean).map(e=>`- ${e}`).join(`
`)),t.trim()}var d=n(),f=`[b]Release notes[/b]

Here is a [url=https://example.com/docs]link to the docs[/url].

[list]
[*]Bold and emphasis tags
[*]Links and images
[*]Ordered and unordered lists
[/list]

[quote=Moderator]
Remember to search before posting.
[/quote]`;function p(){let[e,t]=(0,c.useState)(f),[n,s]=(0,c.useState)(``);return(0,c.useEffect)(()=>{s(u(e))},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`BBCode input`,language:`text`,value:e,onChange:e=>t(e.target.value),sample:f,rows:16})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`Markdown output`,language:`markdown`,value:n,readOnly:!0,placeholder:`Converted Markdown…`,showClearButton:!1,showCopyButton:!0,downloadFileName:`converted.md`})})]})}s(p);