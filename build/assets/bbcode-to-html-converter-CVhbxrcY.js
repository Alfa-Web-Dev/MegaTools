import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import"./react-toastify.esm-DkPqw72L.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./js-Wgffvl_b.js";var l=e(t(),1),u=e(c(),1),d=n();s(()=>{let[e,t]=(0,l.useState)(``),[n,s]=(0,l.useState)(``),c=(0,l.useCallback)(e=>{if(!e||!e.trim())return``;let t=e;t=t.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),t=t.replace(/\[b\](.*?)\[\/b\]/gi,`<strong>$1</strong>`),t=t.replace(/\[i\](.*?)\[\/i\]/gi,`<em>$1</em>`),t=t.replace(/\[u\](.*?)\[\/u\]/gi,`<u>$1</u>`),t=t.replace(/\[s\](.*?)\[\/s\]/gi,`<s>$1</s>`),t=t.replace(/\[code\](.*?)\[\/code\]/gi,`<code>$1</code>`),t=t.replace(/\[pre\](.*?)\[\/pre\]/gi,`<pre>$1</pre>`),t=t.replace(/\[url=(.*?)\](.*?)\[\/url\]/gi,`<a href="$1" target="_blank" rel="noopener noreferrer">$2</a>`),t=t.replace(/\[url\](.*?)\[\/url\]/gi,`<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>`),t=t.replace(/\[img\](.*?)\[\/img\]/gi,`<img src="$1" alt="" style="max-width: 100%; height: auto;" />`),t=t.replace(/\[img=(.*?)\](.*?)\[\/img\]/gi,`<img src="$2" alt="$1" style="max-width: 100%; height: auto;" />`),t=t.replace(/\[quote\](.*?)\[\/quote\]/gi,`<blockquote>$1</blockquote>`),t=t.replace(/\[quote=(.*?)\](.*?)\[\/quote\]/gi,`<blockquote><cite>$1</cite>$2</blockquote>`),t=t.replace(/\[color=(.*?)\](.*?)\[\/color\]/gi,`<span style="color:$1">$2</span>`),t=t.replace(/\[size=(\d+)\](.*?)\[\/size\]/gi,`<span style="font-size:$1px">$2</span>`),t=t.replace(/\[font=(.*?)\](.*?)\[\/font\]/gi,`<span style="font-family:$1">$2</span>`),t=t.replace(/\[center\](.*?)\[\/center\]/gi,`<div style="text-align:center">$1</div>`),t=t.replace(/\[left\](.*?)\[\/left\]/gi,`<div style="text-align:left">$1</div>`),t=t.replace(/\[right\](.*?)\[\/right\]/gi,`<div style="text-align:right">$1</div>`),t=t.replace(/\[justify\](.*?)\[\/justify\]/gi,`<div style="text-align:justify">$1</div>`),t=t.replace(/\[list\](.*?)\[\/list\]/gi,(e,t)=>`<ul>${t.split(/\[\*\]/).filter(e=>e.trim()).map(e=>`<li>${e.trim()}</li>`).join(``)}</ul>`),t=t.replace(/\[list=1\](.*?)\[\/list\]/gi,(e,t)=>`<ol>${t.split(/\[\*\]/).filter(e=>e.trim()).map(e=>`<li>${e.trim()}</li>`).join(``)}</ol>`),t=t.replace(/\[list=([aA1])\](.*?)\[\/list\]/gi,(e,t,n)=>`<ol type="${t}">${n.split(/\[\*\]/).filter(e=>e.trim()).map(e=>`<li>${e.trim()}</li>`).join(``)}</ol>`),t=t.replace(/\[table\](.*?)\[\/table\]/gi,(e,t)=>`<table border="1" style="border-collapse: collapse;">${t.split(/\[tr\]/).filter(e=>e.trim()).map(e=>`<tr>${e.split(/\[td\]/).filter(e=>e.trim()).map(e=>`<td>${e.replace(/\[\/td\]/g,``).replace(/\[\/tr\]/g,``).trim()}</td>`).join(``)}</tr>`).join(``)}</table>`),t=t.replace(/\[hr\]/gi,`<hr />`),t=t.replace(/\[br\]/gi,`<br />`),t=t.replace(/\[email\](.*?)\[\/email\]/gi,`<a href="mailto:$1">$1</a>`),t=t.replace(/\[email=(.*?)\](.*?)\[\/email\]/gi,`<a href="mailto:$1">$2</a>`),t=t.replace(/\[youtube\](.*?)\[\/youtube\]/gi,`<iframe width="560" height="315" src="https://www.youtube.com/embed/$1" frameborder="0" allowfullscreen></iframe>`),t=t.replace(/\[video\](.*?)\[\/video\]/gi,`<video src="$1" controls style="max-width: 100%;"></video>`),t=t.replace(/\[audio\](.*?)\[\/audio\]/gi,`<audio src="$1" controls></audio>`),t=t.replace(/\[spoiler\](.*?)\[\/spoiler\]/gi,`<details><summary>Spoiler</summary>$1</details>`),t=t.replace(/\[spoiler=(.*?)\](.*?)\[\/spoiler\]/gi,`<details><summary>$1</summary>$2</details>`),t=t.replace(/\n/g,`<br />`);try{t=u.default.html(t,{indent_size:2,wrap_line_length:80,preserve_newlines:!0,indent_inner_html:!0,indent_body_inner_html:!0,indent_head_inner_html:!0,unformatted:[`code`,`pre`,`script`,`style`],content_unformatted:[`pre`,`textarea`],extra_liners:[],brace_style:`collapse`,indent_char:` `,wrap_attributes:`auto`,wrap_attributes_indent_size:2,end_with_newline:!0,max_preserve_newlines:2})}catch(e){console.error(`Error formatting HTML:`,e)}return t},[]);return(0,l.useEffect)(()=>{let t=c(e);s(t)},[e,c]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`BBCode Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your BBCode here...`,rows:20,language:`text`,showFileUploadButton:!0,sample:`[b]Bold text[/b]
[i]Italic text[/i]
[u]Underlined text[/u]
[s]Strikethrough text[/s]

[url=https://example.com]Visit Example[/url]
[url]https://example.com[/url]

[img]https://via.placeholder.com/150[/img]

[quote]This is a quote[/quote]
[quote=Author]Quote with author[/quote]

[color=red]Red text[/color]
[size=20]Large text[/size]
[font=Arial]Arial font[/font]

[center]Centered text[/center]

[list]
[*]Item 1
[*]Item 2
[*]Item 3
[/list]

[list=1]
[*]First item
[*]Second item
[/list]

[code]function example() {
    return "Hello World";
}[/code]`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`HTML Output`,value:n,readOnly:!0,rows:20,language:`html`,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`converted.html`,showClearButton:!1})})]})});