const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/mermaid.core-B8Js7oMB.js","assets/rolldown-runtime-BCiCTKAo.js","assets/preload-helper-C9GL6vw5.js","assets/src-W7OuIdkP.js","assets/src-WmYZLxpX.js","assets/purify.es-C5NGWN1d.js","assets/chunk-Y2CYZVJY-DsF7k-Jl.js","assets/src-Bco9BwzN.js","assets/chunk-DSNLSHJZ-nTDSV3v5.js","assets/chunk-YZO67HFG-BQ4AGALL.js","assets/chunk-7S6XSTFO-C0oDjyxO.js","assets/dist-C264K8Kf.js","assets/chunk-AQDTSKZB-D47tlLsf.js","assets/chunk-DUW6YSOI-Dgx8z5s3.js","assets/chunk-UHW7PFBP-B_0Mo5Kw.js","assets/chunk-HAGFOTED-7uszRn3y.js","assets/chunk-J5ZVWO5B-oDCd-gWO.js","assets/rough.esm-Dy-Kn_BL.js","assets/chunk-ZAUX2LTX-DlYjUt_C.js","assets/chunk-WQQL4CDK-BB6efoX6.js","assets/chunk-HNE4Q36P-lYYXzjVd.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowDownTrayIcon-lg8-mCbk.js";import{t as a}from"./ArrowPathIcon-CsrNgr2b.js";import{t as o}from"./ClipboardDocumentCheckIcon-ChJrCK4F.js";import{t as s}from"./PhotoIcon-CgOZMd-8.js";import{t as c}from"./Textarea-D63d2z2u.js";import{n as l,t as u}from"./preload-helper-C9GL6vw5.js";import{t as d}from"./Button-DIFakc1b.js";import{t as f}from"./Select-XOYaq_7P.js";import{n as p,r as m,t as h}from"./Right-BAFGYpFE.js";import{t as g}from"./RenderTool-CqGg35qI.js";var _=e(t(),1),v=n();l();var y=[{value:`flowchart`,label:`Flowchart`,code:`flowchart TD
    A[Visitor lands on page] --> B{Has account?}
    B -- Yes --> C[Show dashboard]
    B -- No --> D[Show signup form]
    D --> E[Send verification email]
    E --> C`},{value:`sequence`,label:`Sequence Diagram`,code:`sequenceDiagram
    participant Browser
    participant API
    participant DB
    Browser->>API: POST /orders
    API->>DB: INSERT order
    DB-->>API: order id
    API-->>Browser: 201 Created
    Browser->>API: GET /orders/42
    API-->>Browser: 200 OK`},{value:`classDiagram`,label:`Class Diagram`,code:`classDiagram
    class Vehicle {
        +String vin
        +int year
        +start()
    }
    class ElectricCar {
        +int batteryKwh
        +charge()
    }
    class GasCar {
        +int fuelTankLiters
        +refuel()
    }
    Vehicle <|-- ElectricCar
    Vehicle <|-- GasCar`},{value:`stateDiagram`,label:`State Diagram`,code:`stateDiagram-v2
    [*] --> Draft
    Draft --> InReview: submit
    InReview --> Published: approve
    InReview --> Draft: request changes
    Published --> Archived: archive
    Archived --> [*]`},{value:`er`,label:`ER Diagram`,code:`erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    CUSTOMER {
        string email
        string name
    }
    ORDER {
        int id
        date placed_at
    }`},{value:`gantt`,label:`Gantt Chart`,code:`gantt
    title Product Launch Plan
    dateFormat YYYY-MM-DD
    section Design
        Wireframes      :done, d1, 2026-01-05, 5d
        Visual design   :active, d2, after d1, 6d
    section Build
        Backend API     :b1, 2026-01-12, 10d
        Frontend        :b2, after d2, 8d
    section Launch
        Beta testing    :l1, after b2, 5d
        Public release  :milestone, after l1, 0d`},{value:`pie`,label:`Pie Chart`,code:`pie title Support tickets by topic
    "Billing" : 34
    "Bug report" : 28
    "Feature request" : 22
    "Other" : 16`},{value:`gitGraph`,label:`Git Graph`,code:`gitGraph
    commit id: "init"
    branch feature/checkout
    checkout feature/checkout
    commit id: "cart UI"
    commit id: "payment form"
    checkout main
    merge feature/checkout
    commit id: "release 2.1"`},{value:`mindmap`,label:`Mind Map`,code:`mindmap
  root((Website launch))
    Content
      Landing page copy
      Blog posts
    Design
      Logo refresh
      Color system
    Engineering
      Hosting
      Analytics`}],b=y.map(({value:e,label:t})=>({value:e,label:t})),x=y[0],S=300,C=null,w=()=>(C||=u(()=>import(`./mermaid.core-B8Js7oMB.js`).then(e=>e.t).then(e=>{let t=e.default??e;return t.initialize({startOnLoad:!1,securityLevel:`strict`,theme:`default`,flowchart:{htmlLabels:!1}}),t}),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])),C),T=e=>{let t=e?.match(/viewBox="([^"]+)"/);if(t){let e=t[1].split(/[\s,]+/).map(e=>Number(e));if(e.length===4&&e[2]>0&&e[3]>0)return{width:e[2],height:e[3]}}return{width:960,height:540}},E=(e,t,n)=>e.replace(/<svg([^>]*)>/,(e,r)=>`<svg${r.replace(/\swidth="[^"]*"/,``).replace(/\sheight="[^"]*"/,``).replace(/\sstyle="[^"]*"/,``)} width="${t}" height="${n}" style="background: #ffffff;">`);g(()=>{let[e,t]=(0,_.useState)(x.code),[n,l]=(0,_.useState)(x.value),[u,g]=(0,_.useState)(``),[C,D]=(0,_.useState)(``),[O,k]=(0,_.useState)(!1),A=(0,_.useRef)(0);(0,_.useEffect)(()=>{let t=!1,n=setTimeout(async()=>{if(!e.trim())t||(g(``),D(``),k(!1));else{t||k(!0);try{let n=await w();A.current+=1;let{svg:r}=await n.render(`mermaid-preview-${Date.now()}-${A.current}`,e);t||(g(r),D(``))}catch(e){t||(g(``),D(e?.message?String(e.message):`Could not render this diagram. Check the syntax and try again.`))}finally{t||k(!1)}}},S);return()=>{t=!0,clearTimeout(n)}},[e]);let j=(0,_.useMemo)(()=>b,[]),M=e=>{let n=y.find(t=>t.value===e.target.value);n&&(l(n.value),t(n.code))},N=async()=>{if(u)try{await navigator.clipboard.writeText(u),r.success(`SVG markup copied to clipboard`)}catch{r.error(`Could not copy the SVG markup`)}},P=(e,t)=>{let n=document.createElement(`a`);n.href=URL.createObjectURL(e),n.download=t,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(n.href)};return(0,v.jsxs)(m,{children:[(0,v.jsx)(p,{children:(0,v.jsxs)(`div`,{className:`space-y-4`,children:[(0,v.jsx)(f,{id:`mermaid-template`,label:`Load Template`,value:n,onChange:M,options:j}),(0,v.jsx)(c,{name:`mermaid-syntax`,label:`Mermaid Syntax`,value:e,onChange:e=>t(e.target.value),language:`text`,rows:22,showClearButton:!1,showCopyButton:!1,showDownloadButton:!1}),(0,v.jsx)(d,{type:`button`,variant:`outline`,icon:a,onClick:()=>{l(x.value),t(x.code)},fullWidth:!0,children:`Reset to Flowchart`})]})}),(0,v.jsx)(h,{children:(0,v.jsxs)(`div`,{className:`rounded-lg border border-gray-200`,children:[(0,v.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 px-3 py-2`,children:[(0,v.jsx)(`p`,{className:`text-sm font-semibold text-gray-700`,children:`Preview`}),(0,v.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,v.jsx)(d,{type:`button`,size:`small`,variant:`outline`,icon:o,onClick:N,disabled:!u,children:`Copy SVG`}),(0,v.jsx)(d,{type:`button`,size:`small`,variant:`outline`,icon:i,onClick:()=>{u&&P(new Blob([u],{type:`image/svg+xml;charset=utf-8`}),`mermaid-diagram.svg`)},disabled:!u,children:`Download SVG`}),(0,v.jsx)(d,{type:`button`,size:`small`,variant:`outline`,icon:s,onClick:async()=>{if(u)try{let{width:e,height:t}=T(u),n=E(u,e,t),r=new Blob([n],{type:`image/svg+xml;charset=utf-8`}),i=URL.createObjectURL(r),a=new Image;await new Promise((e,t)=>{a.onload=e,a.onerror=t,a.src=i});let o=document.createElement(`canvas`);o.width=e*2,o.height=t*2;let s=o.getContext(`2d`);s.fillStyle=`#ffffff`,s.fillRect(0,0,o.width,o.height),s.drawImage(a,0,0,o.width,o.height),URL.revokeObjectURL(i);let c=await new Promise(e=>o.toBlob(e,`image/png`));c&&P(c,`mermaid-diagram.png`)}catch{r.error(`Could not export the diagram as PNG`)}},disabled:!u,children:`Download PNG`})]})]}),(0,v.jsx)(`div`,{"data-testid":`mermaid-preview`,className:`flex min-h-64 items-center justify-center overflow-auto rounded-b-lg bg-white p-4`,style:{minHeight:`360px`},children:C?(0,v.jsxs)(`div`,{className:`w-full rounded-lg bg-red-50 p-4 text-left`,children:[(0,v.jsx)(`p`,{className:`text-sm font-semibold text-red-700`,children:`Diagram could not be rendered`}),(0,v.jsx)(`p`,{"data-testid":`mermaid-error`,className:`mt-1 break-words font-mono text-xs text-red-600`,children:C})]}):u?(0,v.jsx)(`div`,{className:`mermaid-preview-svg w-full`,dangerouslySetInnerHTML:{__html:u}}):(0,v.jsx)(`p`,{className:`text-sm text-gray-400`,children:O?`Rendering diagram...`:`Rendered diagram appears here`})})]})})]})});