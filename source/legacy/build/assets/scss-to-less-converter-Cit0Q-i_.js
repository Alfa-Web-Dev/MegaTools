import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n();l(()=>{let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(``),[f,p]=(0,u.useState)(``),m=e=>{if(!e.trim())l(``),p(``);else try{let t=e;t=t.replace(/\$([a-zA-Z0-9_-]+)/g,`@$1`),t=t.replace(/@mixin\s+([a-zA-Z0-9_-]+)/g,`.$1(`),t=t.replace(/@include\s+([a-zA-Z0-9_-]+)/g,`.$1();`),t=t.replace(/@extend\s+([.%][a-zA-Z0-9_-]+)/g,`:extend($1)`),t=t.replace(/#{([^}]+)}/g,`@{$1}`),t=t.replace(/@if\s*\(([^)]+)\)/g,`.if($1)`),t=t.replace(/@for\s+\$([a-zA-Z0-9_-]+)\s+from\s+(\d+)\s+through\s+(\d+)/g,`.for($1, $2, $3)`),t=t.replace(/@function\s+([a-zA-Z0-9_-]+)/g,`.$1(`),t=t.replace(/@return\s+/g,`return `),l(t),p(``)}catch(e){p(e.message),l(``),r.error(`Error converting SCSS to LESS: `+e.message)}};return(0,u.useEffect)(()=>{let t=setTimeout(()=>{m(e)},300);return()=>clearTimeout(t)},[e]),(0,d.jsxs)(s,{children:[(0,d.jsxs)(o,{children:[(0,d.jsx)(i,{label:`SCSS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter SCSS code here...`,rows:14,showFileUploadButton:!0,language:`scss`,sample:`$primary-color: #3b82f6;
$font-size: 16px;

@mixin button-style($bg-color) {
  background-color: $bg-color;
  padding: 10px 20px;
  border: none;
}

.button {
  @include button-style($primary-color);
  font-size: $font-size;
  
  &:hover {
    opacity: 0.8;
  }
}`}),f&&(0,d.jsx)(`div`,{className:`mt-4 p-3 bg-red-50 border border-red-200 rounded-md`,children:(0,d.jsx)(`p`,{className:`text-sm text-red-600`,children:f})}),(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(a,{onClick:()=>{t(``),l(``),p(``)},variant:`outline`,className:`w-full`,children:`Clear All`})})]}),(0,d.jsxs)(c,{children:[(0,d.jsx)(i,{label:`LESS Output`,value:n,readOnly:!0,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`converted.less`,language:`less`,placeholder:`LESS output will appear here...`}),n&&(0,d.jsxs)(`div`,{className:`mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg`,children:[(0,d.jsx)(`h4`,{className:`font-semibold text-blue-900 mb-2 text-sm`,children:`Conversion Info:`}),(0,d.jsxs)(`div`,{className:`text-xs text-blue-800 space-y-1`,children:[(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`strong`,{children:`Original length:`}),` `,e.length,` characters`]}),(0,d.jsxs)(`div`,{children:[(0,d.jsx)(`strong`,{children:`LESS length:`}),` `,n.length,` characters`]}),(0,d.jsx)(`p`,{className:`text-yellow-700 mt-2`,children:`Note: Some advanced SCSS features may require manual adjustment after conversion.`})]})]})]})]})});