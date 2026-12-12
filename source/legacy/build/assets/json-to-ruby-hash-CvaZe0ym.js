import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{a as l,i as u,r as d}from"./esm-w3mcfr0h.js";var f=e(t(),1);async function p(e,t){let n=l(`ruby`);await n.addSource({name:t,samples:[e]});let r=new u;r.addInput(n);let{lines:i}=await d({inputData:r,lang:`ruby`});return i.join(`
`).trim()}var m=n(),h=`{
  "id": 17,
  "name": "Riley",
  "active": true,
  "roles": ["editor", "reviewer"],
  "profile": {
    "city": "Austin",
    "timezone": "America/Chicago"
  }
}`;function g(e){let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`Root`}function _(){let[e,t]=(0,f.useState)(h),[n,c]=(0,f.useState)(`User`),[l,u]=(0,f.useState)(``),[d,_]=(0,f.useState)(``);return(0,f.useEffect)(()=>{let t=setTimeout(()=>{e.trim()?p(e,g(n)).then(e=>{u(e),_(``)}).catch(e=>{u(``),_(e instanceof Error?e.message:`Unable to convert JSON to Ruby.`)}):(u(``),_(``))},250);return()=>clearTimeout(t)},[e,n]),(0,m.jsxs)(o,{children:[(0,m.jsxs)(a,{children:[(0,m.jsx)(i,{id:`json-ruby-type-name`,label:`Root type name`,value:n,onChange:e=>c(e.target.value),placeholder:`User`}),(0,m.jsx)(r,{name:`json-ruby-input`,label:`JSON sample`,language:`json`,value:e,onChange:e=>t(e.target.value),sample:h,rows:14})]}),(0,m.jsxs)(s,{children:[d?(0,m.jsx)(`p`,{className:`text-sm text-red-600`,children:d}):null,(0,m.jsx)(r,{name:`json-ruby-output`,label:`Ruby output`,language:`ruby`,value:l,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`from_json.rb`})]})]})}c(_);