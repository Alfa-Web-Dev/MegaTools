import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";import{n as f,t as p}from"./lib-tjvOlijW.js";var m=e(t(),1),h=n();u(()=>{let[e,t]=(0,m.useState)(``),[n,u]=(0,m.useState)(``),[g,_]=(0,m.useState)(`scss`),v=(0,m.useCallback)(()=>{if(!e.trim())u(``);else try{let t=f(e),n=[],r=[];t.children.forEach(e=>{if(e.type===`Rule`){let t=p(e.prelude),r=[];e.block.children.forEach(e=>{e.type===`Declaration`&&r.push(p(e))}),n.push({selector:t.trim(),declarations:r})}else if(e.type===`Atrule`){let t=e.name,n=e.prelude?p(e.prelude):``,i=[];e.block&&e.block.children.forEach(e=>{if(e.type===`Rule`){let t=p(e.prelude),n=[];e.block.children.forEach(e=>{e.type===`Declaration`&&n.push(p(e))}),i.push({selector:t.trim(),declarations:n})}}),r.push({name:t,prelude:n.trim(),nestedRules:i})}});let i=(()=>{let e={};return n.forEach(t=>{t.selector.split(`,`).map(e=>e.trim()).forEach(n=>{if(n.includes(`:`)&&!n.includes(` `)){let r=n.match(/^([^:]+)(:.*)$/);if(r){let n=r[1].trim(),i=r[2];e[n]||(e[n]={props:[],pseudo:{},children:{}}),e[n].pseudo[i]=t.declarations}}else if(n.includes(` `)&&!n.includes(`:`)){let r=n.split(/\s+/).filter(e=>e.trim());if(r.length>=2){let n=r[0],i=r.slice(1).join(` `);e[n]||(e[n]={props:[],pseudo:{},children:{}}),e[n].children[i]||(e[n].children[i]={props:[],pseudo:{},children:{}}),e[n].children[i].props.push(...t.declarations)}}else e[n]||(e[n]={props:[],pseudo:{},children:{}}),e[n].props.push(...t.declarations)})}),e})(),a=(e,t=0)=>{let n=`  `.repeat(t),r=``;return Object.keys(e).forEach(i=>{let o=e[i];if(r+=g===`scss`?n+i+` {
`:n+i+`
`,o.props.length>0&&o.props.forEach(e=>{let t=e.trim();t&&(r+=g===`scss`?n+`  `+t+`;
`:n+`  `+t.replace(/;$/,``)+`
`)}),Object.keys(o.pseudo).forEach(e=>{r+=g===`scss`?n+`  &`+e+` {
`:n+`  &`+e+`
`,o.pseudo[e].forEach(e=>{let t=e.trim();t&&(r+=g===`scss`?n+`    `+t+`;
`:n+`    `+t.replace(/;$/,``)+`
`)}),g===`scss`&&(r+=n+`  }
`)}),Object.keys(o.children).length>0){let e=a(o.children,t+1);r+=e}g===`scss`&&(r+=n+`}
`),r+=`
`}),r},o=a(i);r.length>0&&(o+=`
`,r.forEach(e=>{o+=g===`scss`?`@${e.name} ${e.prelude} {\n`:`@${e.name} ${e.prelude}\n`,e.nestedRules.forEach(e=>{o+=g===`scss`?`  `+e.selector+` {
`:`  `+e.selector+`
`,e.declarations.forEach(e=>{let t=e.trim();t&&(o+=g===`scss`?`    `+t+`;
`:`    `+t.replace(/;$/,``)+`
`)}),g===`scss`&&(o+=`  }
`)}),g===`scss`&&(o+=`}
`),o+=`
`})),u(o.trim())}catch(e){console.error(`Conversion error:`,e),r.error(`Error converting CSS to SASS: `+(e.message||`Unknown error`)),u(``)}},[e,g]);return(0,m.useEffect)(()=>{let e=setTimeout(()=>{v()},500);return()=>clearTimeout(e)},[e,g,v]),(0,h.jsxs)(c,{children:[(0,h.jsxs)(s,{children:[(0,h.jsxs)(`div`,{className:`mb-4`,children:[(0,h.jsx)(`label`,{className:`block text-sm font-medium text-gray-700 mb-2`,children:`Output Format`}),(0,h.jsxs)(`select`,{value:g,onChange:e=>_(e.target.value),className:`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500`,children:[(0,h.jsx)(`option`,{value:`scss`,children:`SCSS (with braces and semicolons)`}),(0,h.jsx)(`option`,{value:`sass`,children:`SASS (indented syntax)`})]})]}),(0,h.jsx)(a,{label:`CSS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your CSS code here...`,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.css`,language:`css`,downloadFileName:`style.css`,sample:`.button {
  background-color: #3498db;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
}

.button:hover {
  background-color: #2980b9;
}

.button.large {
  font-size: 20px;
  padding: 15px 30px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.container .header {
  background: #2ecc71;
  padding: 15px;
}

@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
  
  .button {
    width: 100%;
  }
}`})]}),(0,h.jsx)(d,{children:(0,h.jsx)(o,{icon:i,iconPosition:`right`,onClick:v,children:`Convert`})}),(0,h.jsx)(l,{children:(0,h.jsx)(a,{label:`${g.toUpperCase()} Output`,value:n,readOnly:!0,rows:14,showClearButton:!1,language:g,downloadFileName:`style.${g}`,placeholder:`Converted ${g.toUpperCase()} code will appear here...`,showCopyButton:!0,showDownloadButton:!0})})]})});