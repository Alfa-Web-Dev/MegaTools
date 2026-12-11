import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jsonld-DxNhjpJc.js";var l=e(t(),1),u=c(),d=n(),f=`[
  {
    "@id": "http://example.org/places#BrewEats",
    "@type": "http://example.org/Restaurant",
    "http://example.org/name": "Brew & Eats"
  },
  {
    "@id": "http://example.org/people#mark",
    "@type": "http://example.org/Person",
    "http://example.org/name": "Mark",
    "http://example.org/favorite": {
      "@id": "http://example.org/places#BrewEats"
    }
  }
]`,p=`{
  "@context": {
    "name": "http://example.org/name",
    "favorite": {
      "@id": "http://example.org/favorite",
      "@type": "@id"
    }
  }
}`;function m(e){try{let t=JSON.parse(e);return Object.keys(t).length}catch{return 0}}function h(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(p),[c,h]=(0,l.useState)(``),[g,_]=(0,l.useState)(0),[v,y]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim())t||(h(``),_(0),y(``));else try{let r=JSON.parse(e),i=n.trim()?JSON.parse(n):void 0,a=await(0,u.flatten)(r,i),o=JSON.stringify(a,null,2);t||(h(o),_(m(o)),y(``))}catch(e){t||(h(``),_(0),y(e instanceof Error?e.message:`Failed to flatten JSON-LD.`))}},i=setTimeout(()=>{r()},300);return()=>{t=!0,clearTimeout(i)}},[e,n]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsx)(r,{label:`JSON-LD Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:14,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.json,.jsonld,.txt`,downloadFileName:`document.jsonld`,placeholder:`Paste JSON-LD graph to flatten...`}),(0,d.jsx)(r,{label:`JSON-LD Context (optional)`,value:n,onChange:e=>s(e.target.value),language:`json`,rows:10,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`context.json`,placeholder:`Paste optional JSON-LD context...`})]})}),(0,d.jsxs)(o,{children:[(0,d.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Flattened Properties`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:v?`---`:g}),(0,d.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Top-level keys in the flattened JSON-LD node`})]}),(0,d.jsx)(r,{name:`json-ld-to-flattened-output`,label:`Flattened JSON-LD`,value:v?`Error: ${v}`:c,language:`json`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!v,showDownloadButton:!v,downloadFileName:`flattened.jsonld`,placeholder:`Flattened JSON-LD output will appear here...`})]})]})}s(h);