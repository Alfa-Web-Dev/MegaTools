import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n();s(()=>{let[e,t]=(0,c.useState)(``),[n,s]=(0,c.useState)(``),u=e=>{if(e<0)return!1;let t=Math.round(Math.sqrt(e));return t*t===e},d=(0,c.useCallback)(e=>e<0?!1:u(5*e*e+4)||u(5*e*e-4),[]),f=(0,c.useCallback)(e=>{if(e<0)return-1;let t=0,n=1,r=0;for(;t<=e;){if(t===e)return r;let i=t+n;t=n,n=i,r++}return-1},[]),p=(0,c.useCallback)(e=>{if(e<0)return{prev:null,next:0};let t=0,n=1;for(;n<=e;){let e=t+n;t=n,n=e}return{prev:t,next:n}},[]),m=(0,c.useCallback)(()=>{let t=e.split(`
`).map(e=>e.trim()).filter(e=>e!==``);if(t.length===0){s(``);return}let n=t.map(e=>e.split(/[\s,]+/).filter(e=>e!==``).map(e=>{if(!/^-?\d+$/.test(e))return`${e}: Invalid (not an integer)`;let t=parseInt(e,10);if(t<0)return`${t}: Not Fibonacci (negative numbers are not in the Fibonacci sequence)`;if(t>2**53-1)return`${t}: Number too large to test accurately`;if(d(t))return`${t}: YES, is Fibonacci (F(${f(t)}))`;{let{prev:e,next:n}=p(t);return`${t}: NO, not Fibonacci (nearest: F = ${e} and F = ${n})`}}).join(`
`)).join(`
`);s(n)},[e,d,f,p]);return(0,c.useEffect)(()=>{if(e.trim()===``){s(``);return}let t=setTimeout(()=>{m()},300);return()=>clearTimeout(t)},[e]),(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`Input Numbers (one per line)`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter integers to test, one per line
e.g.
0
1
5
13
21`,rows:18,sample:`0
1
2
5
12
13
21
100
144
1000`,language:`text`,name:`fibonacci-input`})}),(0,l.jsx)(o,{children:(0,l.jsx)(r,{label:`Fibonacci Test Results`,value:n,readOnly:!0,placeholder:`Results will appear here...`,rows:18,language:`text`,name:`fibonacci-output`,showCopyButton:!0,showDownloadButton:!0})})]})});