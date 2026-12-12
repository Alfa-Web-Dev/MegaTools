import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c}from"./lib-tjvOlijW.js";var l=e(t(),1);function u(e,t){let n=Math.max(0,Math.min(t??0,e.length)),r=e.slice(0,n).split(`
`);return{line:r.length,column:(r[r.length-1]?.length??0)+1}}function d(e){let t=0,n=0,r=0,i=e=>{e&&typeof e==`object`&&(e.type===`Rule`&&(t+=1),e.type===`Declaration`&&(n+=1),e.type===`Atrule`&&(r+=1),e.children?.forEach&&e.children.forEach(i))};return i(e),{rules:t,declarations:n,atrules:r}}function f(e){let t=`${e??``}`;if(!t.trim())return{isValid:null,errorMessage:``,line:null,column:null,stats:null};try{let e=d(c(t,{positions:!0,onParseError(e){throw e}})),n=t.split(`
`).length,r=new TextEncoder().encode(t).length;return{isValid:!0,errorMessage:``,line:null,column:null,stats:{...e,lines:n,bytes:r}}}catch(e){let{line:n,column:r}=u(t,e?.offset??e?.loc?.start?.offset??e?.sourceOffset??0);return{isValid:!1,errorMessage:e?.message?.replace(/^SyntaxError:\s*/i,``)||`Invalid CSS syntax.`,line:n,column:r,stats:null}}}var p=n(),m=`.card {
  display: grid;
  gap: 1rem;
  padding: 1.25rem;
  border-radius: 12px;
  background: #f8fafc;
}

.card h2 {
  margin: 0;
  font-size: 1.25rem;
  color: #0f172a;
}

@media (max-width: 640px) {
  .card {
    padding: 1rem;
  }
}`;function h(){let[e,t]=(0,l.useState)(m),[n,s]=(0,l.useState)(()=>f(m));(0,l.useEffect)(()=>{s(f(e))},[e]);let c=n.isValid===null?`Waiting for CSS`:n.isValid?`Valid CSS`:`Invalid CSS`,u=n.isValid===null?`text-gray-500`:n.isValid?`text-green-600`:`text-red-600`,d=n.isValid&&n.stats?`Rules: ${n.stats.rules}
Declarations: ${n.stats.declarations}
At-rules: ${n.stats.atrules}
Lines: ${n.stats.lines}
Bytes: ${n.stats.bytes}`:n.isValid===!1?`${n.errorMessage}${n.line?`\nLine: ${n.line}`:``}${n.column?`\nColumn: ${n.column}`:``}`:``;return(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{label:`CSS input`,language:`css`,value:e,onChange:e=>t(e.target.value),rows:18,sample:m,downloadFileName:`styles.css`,showFileUploadButton:!0})}),(0,p.jsxs)(o,{children:[(0,p.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Validation`}),(0,p.jsx)(`p`,{className:`text-2xl font-bold ${u}`,children:c})]}),(0,p.jsx)(r,{name:`css-validator-details`,label:`Details`,value:d,readOnly:!0,rows:10,showCopyButton:!0})]})]})}s(h);