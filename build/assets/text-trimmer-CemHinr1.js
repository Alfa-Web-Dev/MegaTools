import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1);function u(e,t){let n=e;return t.removeAllWhitespace?{output:n.replace(/\s+/g,``),inputCharacters:e.length,outputCharacters:n.replace(/\s+/g,``).length}:(t.trimStartEnd&&(n=n.trim()),t.trimEachLine&&(n=n.split(`
`).map(e=>e.trim()).join(`
`)),t.collapseSpaces&&(n=n.replace(/[^\S\n]+/g,` `)),t.collapseBlankLines&&(n=n.replace(/\n{3,}/g,`

`),n=n.replace(/\n\s*\n\s*\n/g,`

`)),t.removeEmptyLines&&(n=n.split(`
`).filter(e=>e.trim()!==``).join(`
`)),{output:n,inputCharacters:e.length,outputCharacters:n.length})}var d=n(),f=`  Leading spaces on this line.

Tabs		here   and   extra   spaces.

Two blank lines above this one.


Trailing spaces on the end.   `;function p(){let[e,t]=(0,l.useState)(f),[n,c]=(0,l.useState)(!0),[p,m]=(0,l.useState)(!0),[h,g]=(0,l.useState)(!1),[_,v]=(0,l.useState)(!0),[y,b]=(0,l.useState)(!0),[x,S]=(0,l.useState)(!1),[C,w]=(0,l.useState)(``),T=(0,l.useMemo)(()=>u(e,{trimEachLine:n,trimStartEnd:p,removeEmptyLines:h,collapseBlankLines:_,collapseSpaces:y,removeAllWhitespace:x}),[e,n,p,h,_,y,x]);(0,l.useEffect)(()=>{w(T.output)},[T.output]);let E=T.inputCharacters-T.outputCharacters;return(0,d.jsxs)(o,{children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(r,{label:`Input text`,value:e,onChange:e=>t(e.target.value),rows:12,sample:f}),(0,d.jsx)(i,{label:`Trim each line`,isChecked:n,onChange:()=>c(!n)}),(0,d.jsx)(i,{label:`Trim start and end of entire text`,isChecked:p,onChange:()=>m(!p)}),(0,d.jsx)(i,{label:`Remove empty lines`,isChecked:h,onChange:()=>g(!h)}),(0,d.jsx)(i,{label:`Collapse consecutive blank lines`,isChecked:_,onChange:()=>v(!_)}),(0,d.jsx)(i,{label:`Collapse multiple spaces to one`,isChecked:y,onChange:()=>b(!y)}),(0,d.jsx)(i,{label:`Remove all whitespace`,isChecked:x,onChange:()=>S(!x)})]}),(0,d.jsxs)(s,{children:[(0,d.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600`,children:`Characters removed`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:E}),(0,d.jsxs)(`p`,{className:`mt-1 text-xs text-gray-500`,children:[T.outputCharacters,` output characters from`,` `,T.inputCharacters,` input`]})]}),(0,d.jsx)(r,{label:`Trimmed output`,value:C,readOnly:!0,rows:12,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`trimmed-text.txt`})]})]})}c(p);