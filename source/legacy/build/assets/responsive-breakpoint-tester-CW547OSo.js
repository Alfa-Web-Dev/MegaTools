import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{t as s}from"./Select-XOYaq_7P.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";import{n as f}from"./useUrlSyncedState-DLqj5Qnw.js";var p=e(t(),1),m=n(),h=[{value:`320`,label:`Mobile small (320px)`},{value:`375`,label:`Mobile (375px)`},{value:`768`,label:`Tablet (768px)`},{value:`1024`,label:`Laptop (1024px)`},{value:`1280`,label:`Desktop (1280px)`},{value:`custom`,label:`Custom width`}],g=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Responsive preview</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f1f5f9; }
    .hero { background: #2563eb; color: #fff; padding: 32px; border-radius: 12px; }
    .grid { display: grid; gap: 12px; margin-top: 16px; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); }
    .card { background: #fff; padding: 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,.08); }
  </style>
</head>
<body>
  <section class="hero">
    <h1>Breakpoint preview</h1>
    <p>Resize the frame to see how this layout responds.</p>
  </section>
  <div class="grid">
    <div class="card">Card one</div>
    <div class="card">Card two</div>
    <div class="card">Card three</div>
  </div>
</body>
</html>`,_={mode:{default:`html`,type:`string`},siteUrl:{default:`https://example.com`,type:`string`},preset:{default:`375`,type:`string`},customWidth:{default:414,type:`int`,min:240,max:2400}};function v(){let{state:e,setField:t,reset:n}=f(_),{mode:d,siteUrl:v,preset:y,customWidth:b}=e,[x,S]=(0,p.useState)(g),[C,w]=(0,p.useState)(g);(0,p.useEffect)(()=>{let e=setTimeout(()=>w(x),350);return()=>clearTimeout(e)},[x]);let T=(0,p.useMemo)(()=>y===`custom`?`${b}px`:`${y}px`,[y,b]),E=d===`url`?v.trim():void 0;return(0,m.jsxs)(l,{children:[(0,m.jsxs)(c,{children:[(0,m.jsx)(s,{label:`Preview mode`,value:d,onChange:e=>t(`mode`,e.target.value),options:[{value:`html`,label:`Paste HTML`},{value:`url`,label:`Load URL in iframe`}]}),d===`url`?(0,m.jsx)(o,{id:`preview-url`,label:`Website URL`,value:v,onChange:e=>t(`siteUrl`,e.target.value),placeholder:`https://example.com`}):(0,m.jsx)(i,{name:`responsive-html-source`,label:`HTML source`,language:`html`,rows:14,value:x,onChange:e=>S(e.target.value),sample:g,showCopyButton:!0}),(0,m.jsx)(s,{label:`Breakpoint`,value:y,onChange:e=>t(`preset`,e.target.value),options:h}),y===`custom`&&(0,m.jsx)(o,{id:`custom-width`,label:`Custom viewport width`,type:`number`,min:240,max:2400,suffix:`px`,value:b,onChange:e=>t(`customWidth`,e.target.value)}),(0,m.jsx)(a,{type:`button`,variant:`outline`,className:`mt-3`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]}),(0,m.jsxs)(u,{children:[(0,m.jsxs)(`div`,{className:`mb-3 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,m.jsx)(`p`,{className:`text-sm text-gray-600`,children:`Viewport width`}),(0,m.jsxs)(`p`,{className:`text-3xl font-bold text-primary-600`,children:[T.replace(`px`,``),` px`]})]}),d===`url`&&(0,m.jsx)(`p`,{className:`mb-2 text-xs text-amber-700`,children:`Some sites block iframe embedding (X-Frame-Options or CSP). If the preview is blank, switch to HTML paste mode.`}),(0,m.jsx)(`div`,{className:`flex justify-center overflow-auto rounded-lg bg-gray-100 p-3`,style:{minHeight:`420px`},children:(0,m.jsx)(`iframe`,{title:`Responsive preview`,"data-testid":`responsive-preview-frame`,src:E,srcDoc:d===`html`?C:void 0,sandbox:`allow-scripts allow-forms allow-modals allow-popups allow-same-origin`,className:`rounded-lg border border-gray-300 bg-white`,style:{width:T,maxWidth:`100%`,height:`420px`}})})]})]})}d(v);