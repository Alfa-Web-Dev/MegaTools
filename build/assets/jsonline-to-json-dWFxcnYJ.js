import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l}from"./jsonlinesCodec-9xtg3W1m.js";var u=e(t(),1),d=n();c(()=>{let[e,t]=(0,u.useState)(``),[n,c]=(0,u.useState)(``),[f,p]=(0,u.useState)(0),[m,h]=(0,u.useState)(!0),[g,_]=(0,u.useState)(!0),[v,y]=(0,u.useState)(``);return(0,u.useEffect)(()=>{if(!e.trim())c(``),p(0),y(``);else try{let t=l(e,{prettyPrint:m,skipBlankLines:g});c(t.json),p(t.recordCount),y(``)}catch(e){c(``),p(0),y(e instanceof Error?e.message:`Conversion failed`)}},[e,m,g]),(0,d.jsxs)(o,{children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(r,{language:`jsonline`,label:`JSONLINE Input`,sample:`{"id":"File","label":"File"}
{"id":"NewFile","label":"New File"}
{"id":"Save","label":"Save"}
{"id":"SaveAll","label":"Save All"}
{"id":"Close","label":"Close"}
{"id":"Undo","label":"Undo"}
{"id":"Redo","label":"Redo"}
{"id":"Cut","label":"Cut"}
{"id":"Paste","label":"Paste"}
{"id":"Delete","label":"Delete"}
{"id":"SelectAll","label":"Select All"}
{"id":"Preferences","label":"Preferences"}
{"id":"Print","label":"Print"}
{"id":"Export","label":"Export"}
{"id":"Import","label":"Import"}
{"id":"Settings","label":"Settings"}
{"id":"Feedback","label":"Send Feedback"}
{"id":"Updates","label":"Check for Updates"}
{"id":"About","label":"About Software"}`,value:e,showFileUploadButton:!0,onChange:e=>t(e.target.value),rows:12,placeholder:`Enter your JSONLINE here...`}),(0,d.jsxs)(`div`,{className:`flex flex-col gap-3 mt-4`,children:[(0,d.jsx)(i,{label:`Pretty print JSON array`,checked:m,onChange:e=>h(e)}),(0,d.jsx)(i,{label:`Skip blank lines`,checked:g,onChange:e=>_(e)})]})]}),(0,d.jsxs)(s,{children:[(0,d.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Records Parsed`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:v?`---`:f}),(0,d.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:v?`Fix invalid lines to see JSON output`:`One JSON object per non-empty line`})]}),v&&(0,d.jsx)(r,{label:`Parse Errors`,language:`text`,value:v,readOnly:!0,rows:6,showCopyButton:!0}),(0,d.jsx)(r,{label:`JSON Output`,value:n,readOnly:!0,rows:12,language:`json`,showClearButton:!0,downloadFileName:`download.json`,placeholder:`Your JSON output will appear here...`})]})]})});