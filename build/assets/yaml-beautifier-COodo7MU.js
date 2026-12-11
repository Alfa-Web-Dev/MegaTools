import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import"./react-toastify.esm-DkPqw72L.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-YAIM1mRL.js";import{t as u}from"./Middle-BHOAE_w0.js";import{n as d,t as f}from"./js-yaml-Du5uMZuU.js";var p=e(t(),1);f();var m=n();l(()=>{let[e,t]=(0,p.useState)(``),[n,l]=(0,p.useState)(``),[f,h]=(0,p.useState)(2),[g,_]=(0,p.useState)(80),[v,y]=(0,p.useState)(!1),[b,x]=(0,p.useState)(!0),[S,C]=(0,p.useState)(null),[w,T]=(0,p.useState)(``),E=(0,p.useCallback)(()=>{if(!e.trim())C(null),T(``),l(``);else try{let t=d.load(e),n=parseInt(g,10),r=d.dump(t,{indent:parseInt(f,10)||2,lineWidth:n>0?n:-1,noRefs:b,sortKeys:v});C(!0),T(``),l(r)}catch(e){C(!1),T(e.message),l(``)}},[e,f,g,v,b]);return(0,p.useEffect)(()=>{let e=setTimeout(()=>{E()},300);return()=>clearTimeout(e)},[E]),(0,m.jsxs)(s,{children:[(0,m.jsxs)(o,{children:[(0,m.jsx)(r,{language:`yaml`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter or paste your YAML content here...`,rows:20,showFileUploadButton:!0,sample:`name: John Doe
age: 30
email: john.doe@example.com
address:
  street: 123 Elm Street
  city: Somewhere
  state: CA
  zip: 90210
phoneNumbers:
  - type: home
    number: 555-1234
  - type: work
    number: 555-5678
isActive: true
registrationDate: 2024-09-04T12:34:56Z
preferences:
  newsletter: true
  notifications:
    email: true
    sms: false`,downloadFileName:`yaml-input.yaml`}),S!==null&&(0,m.jsx)(`div`,{className:`mt-2 p-2 rounded text-sm ${S?`bg-green-50 text-green-800`:`bg-red-50 text-red-800`}`,children:S?(0,m.jsx)(`span`,{children:`✓ Valid YAML`}):(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`font-semibold`,children:`✗ Invalid YAML:`}),(0,m.jsx)(`p`,{className:`mt-1 text-xs`,children:w})]})})]}),(0,m.jsx)(u,{children:(0,m.jsxs)(`div`,{className:`flex flex-col w-full gap-4`,children:[(0,m.jsx)(a,{type:`number`,label:`Indentation Size`,value:f,onChange:e=>h(e.target.value),placeholder:`2`,min:1,max:8}),(0,m.jsx)(a,{type:`number`,label:`Line Width`,value:g,onChange:e=>_(e.target.value),placeholder:`80`,min:0,max:200}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,m.jsx)(i,{label:`Sort Keys`,isChecked:v,onChange:()=>y(!v)}),(0,m.jsx)(i,{label:`No References`,isChecked:b,onChange:()=>x(!b)})]})]})}),(0,m.jsx)(c,{children:(0,m.jsx)(r,{language:`yaml`,value:n,readOnly:!0,placeholder:`Beautified YAML will appear here...`,rows:20,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`beautified.yaml`})})]})});