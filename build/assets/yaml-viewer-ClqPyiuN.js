import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./RenderTool-YAIM1mRL.js";import{n as s,t as c}from"./js-yaml-Du5uMZuU.js";var l=e(t(),1);c();var u=n();o(()=>{let[e,t]=(0,l.useState)(``),[n,o]=(0,l.useState)(``),[c,d]=(0,l.useState)(null),[f,p]=(0,l.useState)(``),m=(0,l.useCallback)(()=>{if(!e.trim())d(null),p(``),o(``);else try{let t=s.load(e),n=s.dump(t,{indent:2,lineWidth:-1,noRefs:!0,sortKeys:!1});d(!0),p(``),o(n)}catch(e){d(!1),p(e.message),o(``),r.error(`Invalid YAML: `+e.message)}},[e]);return(0,l.useEffect)(()=>{let e=setTimeout(()=>{m()},500);return()=>clearTimeout(e)},[e,m]),(0,u.jsx)(`div`,{className:`container max-w-7xl mx-auto`,children:(0,u.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-4`,children:[(0,u.jsxs)(`div`,{className:`flex flex-col`,children:[(0,u.jsxs)(`div`,{className:`flex justify-between items-center mb-4`,children:[(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`YAML Input`}),(0,u.jsxs)(`div`,{className:`flex gap-2`,children:[(0,u.jsx)(a,{onClick:()=>{m(),c&&r.success(`YAML formatted successfully!`)},size:`small`,variant:`primary`,children:`Format`}),(0,u.jsx)(a,{onClick:()=>{t(``),o(``),d(null),p(``)},size:`small`,variant:`secondary`,children:`Clear`})]})]}),(0,u.jsx)(i,{value:e,onChange:e=>t(e.target.value),placeholder:`Enter or paste your YAML content here...`,rows:20,showFileUploadButton:!0,language:`yaml`,sample:`name: John Doe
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
    sms: false`,showClearButton:!1,className:`w-full`}),c!==null&&(0,u.jsx)(`div`,{className:`mt-2 p-2 rounded ${c?`bg-green-50 text-green-800`:`bg-red-50 text-red-800`}`,children:c?(0,u.jsx)(`span`,{className:`text-sm`,children:`✓ Valid YAML`}):(0,u.jsxs)(`div`,{className:`text-sm`,children:[(0,u.jsx)(`span`,{className:`font-semibold`,children:`✗ Invalid YAML:`}),(0,u.jsx)(`p`,{className:`mt-1 text-xs`,children:f})]})})]}),(0,u.jsxs)(`div`,{className:`flex flex-col`,children:[(0,u.jsx)(`div`,{className:`flex justify-between items-center mb-4`,children:(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Formatted YAML`})}),(0,u.jsx)(i,{value:n,readOnly:!0,placeholder:`Formatted YAML will appear here...`,rows:20,language:`yaml`,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`formatted.yaml`,className:`w-full bg-gray-50/50`,showClearButton:!1})]})]})})});