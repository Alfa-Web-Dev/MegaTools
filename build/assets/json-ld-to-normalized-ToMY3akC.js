import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jsonld-DxNhjpJc.js";var l=e(t(),1),u=c(),d=n(),f=`{
  "@context": {
    "name": "http://xmlns.com/foaf/0.1/name",
    "homepage": {
      "@id": "http://xmlns.com/foaf/0.1/homepage",
      "@type": "@id"
    }
  },
  "@id": "http://example.org/john-smith",
  "name": "John Smith",
  "homepage": "http://example.org/blog/"
}`;function p(e){return e.trim()?e.split(`
`).map(e=>e.trim()).filter(e=>e.length>0&&e.endsWith(`.`)).length:0}function m(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(``),[c,m]=(0,l.useState)(0),[h,g]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())t||(s(``),m(0),g(``));else try{let n=JSON.parse(e),r=await(0,u.normalize)(n),i=typeof r==`string`?r:String(r);t||(s(i),m(p(i)),g(``))}catch(e){t||(s(``),m(0),g(e instanceof Error?e.message:`Failed to normalize JSON-LD.`))}},r=setTimeout(()=>{n()},300);return()=>{t=!0,clearTimeout(r)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`JSON-LD Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:24,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.json,.jsonld,.txt`,downloadFileName:`document.jsonld`,placeholder:`Paste JSON-LD to normalize...`})}),(0,d.jsxs)(o,{children:[(0,d.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Normalized Quads`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:h?`---`:c}),(0,d.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Canonical N-Quads lines in normalized output`})]}),(0,d.jsx)(r,{name:`json-ld-to-normalized-output`,label:`Normalized N-Quads`,value:h?`Error: ${h}`:n,language:`text`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!h,showDownloadButton:!h,downloadFileName:`normalized.nq`,placeholder:`Normalized N-Quads output will appear here...`})]})]})}s(m);