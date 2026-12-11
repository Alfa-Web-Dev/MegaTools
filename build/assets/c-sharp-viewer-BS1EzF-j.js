import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n(),f=[{value:`2`,label:`2 spaces`},{value:`4`,label:`4 spaces`},{value:`8`,label:`8 spaces`}],p=`namespace HelloWorld {
class Program {
static void Main(string[] args){
if(args.Length>0){
Console.WriteLine("Hello "+args[0]);
} else {
Console.WriteLine("Hello World");
}
}
}`;function m(e,t,n){if(!e.trim())return``;if(n)return e.replace(/\r?\n/g,` `).replace(/\s+/g,` `).trim();let r=e.replace(/\r\n/g,`
`).split(`
`),i=0;return r.map(e=>{let n=e.trim();if(!n)return``;(/^[}\])]/.test(n)||n.startsWith(`case `)||n.startsWith(`default:`))&&(i=Math.max(i-1,0));let r=`${` `.repeat(i*t)}${n}`,a=(n.match(/\{/g)||[]).length,o=(n.match(/\}/g)||[]).length;return i+=a-o,i=Math.max(i,0),r}).join(`
`).replace(/\n{3,}/g,`

`)}function h(){let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(`4`),[h,g]=(0,u.useState)(!1),_=(0,u.useMemo)(()=>m(e,Number(n),h),[n,e,h]);return(0,d.jsxs)(s,{children:[(0,d.jsx)(o,{children:(0,d.jsxs)(`div`,{className:`grid gap-4`,children:[(0,d.jsx)(a,{label:`Indentation`,value:n,onChange:e=>l(e.target.value),options:f}),(0,d.jsx)(i,{label:`Minify output instead of formatting`,isChecked:h,onChange:()=>g(e=>!e)}),(0,d.jsx)(r,{label:`C# input`,value:e,onChange:e=>t(e.target.value),language:`csharp`,rows:14,sample:p,placeholder:`Paste C# code here...`,showFileUploadButton:!0})]})}),(0,d.jsx)(c,{children:(0,d.jsx)(r,{label:h?`Minified C# output`:`Formatted C# output`,value:_,readOnly:!0,language:`csharp`,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:h?`code.min.cs`:`formatted.cs`,placeholder:`Formatted code appears here...`})})]})}l(h);