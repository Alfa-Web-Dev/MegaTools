import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Preview</title>
  <style>
    body {
      margin: 0;
      font-family: system-ui, sans-serif;
      background: #f8fafc;
      color: #0f172a;
    }
    .card {
      max-width: 420px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
    }
    h1 {
      font-size: 22px;
      margin: 0 0 8px;
    }
    p {
      line-height: 1.6;
      color: #475569;
    }
    button {
      border: 0;
      border-radius: 10px;
      padding: 10px 18px;
      background: #7c3aed;
      color: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
    button:hover {
      background: #6d28d9;
    }
    #status {
      margin-top: 12px;
      font-size: 14px;
      color: #059669;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <main class="card">
    <h1>Live HTML Preview</h1>
    <p>Edit this code and the preview refreshes automatically. Mix HTML, CSS, and JavaScript to test an idea in seconds.</p>
    <button id="demo">Try the button</button>
    <p id="status"></p>
  </main>
  <script>
    document.getElementById("demo").addEventListener("click", function () {
      document.getElementById("status").textContent = "JavaScript is running inside the sandbox.";
    });
  <\/script>
</body>
</html>`,f=[{value:`full`,label:`Full width`},{value:`1024`,label:`Desktop (1024px)`},{value:`768`,label:`Tablet (768px)`},{value:`375`,label:`Mobile (375px)`}];c(()=>{let[e,t]=(0,l.useState)(d),[n,c]=(0,l.useState)(d),[p,m]=(0,l.useState)(`full`);(0,l.useEffect)(()=>{let t=setTimeout(()=>{c(e)},400);return()=>clearTimeout(t)},[e]);let h=e.split(`
`).length;return(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsx)(r,{language:`html`,name:`html-input`,label:`HTML, CSS and JavaScript`,value:e,onChange:e=>t(e.target.value),rows:22,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`preview.html`,showFileUploadButton:!0,fileUploadAccepts:`.html,.htm,text/html`,showFullscreenButton:!0})}),(0,u.jsxs)(s,{children:[(0,u.jsx)(`div`,{className:`mb-3`,children:(0,u.jsx)(i,{label:`Preview Width`,value:p,onChange:e=>m(e.target.value),options:f})}),(0,u.jsx)(`div`,{className:`flex justify-center rounded-lg bg-gray-100 p-3`,style:{minHeight:`440px`},children:(0,u.jsx)(`iframe`,{title:`HTML preview`,"data-testid":`preview-frame`,srcDoc:n,sandbox:`allow-scripts allow-forms allow-modals allow-popups`,className:`w-full rounded-lg border border-gray-200 bg-white`,style:{height:`440px`,maxWidth:p===`full`?`100%`:`${p}px`}})}),(0,u.jsxs)(`div`,{className:`mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500`,children:[(0,u.jsxs)(`span`,{children:[h,` lines · `,e.length.toLocaleString(),` `,`characters`]}),(0,u.jsx)(`span`,{children:`Preview updates 0.4 seconds after you stop typing`})]})]})]})});