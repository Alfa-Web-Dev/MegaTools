import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-YAIM1mRL.js";var u=e(t(),1);function d(e){return`'${String(e).replace(/'/g,`'\\''`)}'`}function f(e){let t=(e.method||`GET`).toUpperCase(),n=e.url||``;if(!n)return{curl:``,error:`Request is missing a URL.`};let r=[`curl ${d(n)}`,`  -X ${t}`],i=e.headers||[];for(let e of i){let t=(e.name||``).toLowerCase();t!==`content-length`&&t!==`host`&&t!==`:method`&&t!==`:path`&&t!==`:scheme`&&e.name&&r.push(`  -H ${d(`${e.name}: ${e.value??``}`)}`)}let a=e.postData?.text;return a&&t!==`GET`&&t!==`HEAD`&&r.push(`  --data-raw ${d(a)}`),{curl:r.join(` \\
`),error:``}}function p(e,t=0){let n=e.trim();if(!n)return{curls:[],error:``,entryCount:0};let r;try{r=JSON.parse(n)}catch{return{curls:[],error:`HAR input must be valid JSON.`,entryCount:0}}if(r.request){let e=f(r.request);return{curls:e.error?[]:[e.curl],error:e.error,entryCount:1}}let i=r?.log?.entries;if(!Array.isArray(i)||i.length===0)return{curls:[],error:`No HAR log.entries array found.`,entryCount:0};if(t>=0&&t<i.length){let e=f(i[t].request||{});return{curls:e.error?[]:[e.curl],error:e.error,entryCount:i.length}}let a=[],o=[];for(let e of i){let t=f(e.request||{});t.error?o.push(t.error):t.curl&&a.push(t.curl)}return{curls:a,error:o[0]||``,entryCount:i.length}}var m=n(),h=`{
  "log": {
    "entries": [
      {
        "request": {
          "method": "GET",
          "url": "https://api.example.com/v1/status",
          "headers": [
            { "name": "Accept", "value": "application/json" }
          ]
        }
      }
    ]
  }
}`;function g(){let[e,t]=(0,u.useState)(h),[n,l]=(0,u.useState)(`0`),[d,f]=(0,u.useState)(!1),{curls:g,error:_,entryCount:v}=(0,u.useMemo)(()=>{if(d)return p(e,-1);let t=Number.parseInt(n,10);return p(e,Number.isNaN(t)?0:t)},[e,n,d]),y=g.join(`

# ---

`);return(0,m.jsxs)(s,{children:[(0,m.jsxs)(o,{children:[(0,m.jsx)(r,{label:`HAR JSON`,language:`json`,value:e,onChange:e=>t(e.target.value),rows:16,sample:h}),(0,m.jsx)(i,{id:`har-export-all`,label:`Export cURL for every entry`,checked:d,onChange:e=>f(e)}),!d&&(0,m.jsx)(a,{label:`Entry index (0-based)`,type:`number`,min:0,value:n,onChange:e=>l(e.target.value)}),v>0&&(0,m.jsxs)(`p`,{className:`text-sm text-gray-600`,children:[v,` request(s) in HAR log.`]}),_?(0,m.jsx)(`p`,{className:`text-sm text-red-600`,children:_}):null]}),(0,m.jsx)(c,{children:(0,m.jsx)(r,{label:`cURL command(s)`,language:`text`,name:`har-to-curl-output`,value:y,readOnly:!0,rows:16,showClearButton:!1,downloadFileName:`har-requests.sh`})})]})}l(g);