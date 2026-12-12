import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jsonld-DxNhjpJc.js";var l=e(t(),1),u=c(),d=n(),f=`{
  "@context": {
    "name": "http://xmlns.com/foaf/0.1/name",
    "knows": "http://xmlns.com/foaf/0.1/knows"
  },
  "@graph": [
    {
      "@id": "http://manu.sporny.org/about#manu",
      "@type": "http://xmlns.com/foaf/0.1/Person",
      "name": "Manu Sporny",
      "knows": {
        "@id": "https://greggkellogg.net/foaf#me"
      }
    },
    {
      "@id": "https://greggkellogg.net/foaf#me",
      "@type": "http://xmlns.com/foaf/0.1/Person",
      "name": "Gregg Kellogg"
    }
  ]
}`,p=`{
  "@context": {
    "name": "http://xmlns.com/foaf/0.1/name",
    "knows": "http://xmlns.com/foaf/0.1/knows"
  },
  "@type": "http://xmlns.com/foaf/0.1/Person",
  "name": {},
  "knows": {
    "@embed": "@always",
    "name": {}
  }
}`;function m(e){try{let t=JSON.parse(e);return Object.keys(t).length}catch{return 0}}function h(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(p),[c,h]=(0,l.useState)(``),[g,_]=(0,l.useState)(0),[v,y]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim()||!n.trim())t||(h(``),_(0),y(``));else try{let r=JSON.parse(e),i=JSON.parse(n),a=await(0,u.frame)(r,i),o=JSON.stringify(a,null,2);t||(h(o),_(m(o)),y(``))}catch(e){t||(h(``),_(0),y(e instanceof Error?e.message:`Failed to frame JSON-LD.`))}},i=setTimeout(()=>{r()},300);return()=>{t=!0,clearTimeout(i)}},[e,n]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsx)(r,{label:`JSON-LD Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:14,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.json,.jsonld,.txt`,downloadFileName:`document.jsonld`,placeholder:`Paste JSON-LD document to frame...`}),(0,d.jsx)(r,{label:`JSON-LD Frame`,value:n,onChange:e=>s(e.target.value),language:`json`,rows:10,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`frame.json`,placeholder:`Paste the JSON-LD frame object...`})]})}),(0,d.jsxs)(o,{children:[(0,d.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Framed Properties`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:v?`---`:g}),(0,d.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Top-level keys in the framed JSON-LD output`})]}),(0,d.jsx)(r,{name:`json-ld-to-framed-output`,label:`Framed JSON-LD`,value:v?`Error: ${v}`:c,language:`json`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!v,showDownloadButton:!v,downloadFileName:`framed.jsonld`,placeholder:`Framed JSON-LD output will appear here...`})]})]})}s(h);