import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n();function d(e){let t={url:``,method:`GET`,headers:{},body:``,auth:``,cookies:{},formData:{},timeout:``,insecure:!1,followRedirects:!1,userAgent:``},n=e.trim();n=n.replace(/\\\n/g,` `).replace(/\\\r\n/g,` `),n=n.replace(/^curl\s+/i,``);let r=[],i=``,a=!1,o=!1;for(let e=0;e<n.length;e++){let t=n[e];t===`'`&&!o?a=!a:t===`"`&&!a?o=!o:t===` `&&!a&&!o?i&&=(r.push(i),``):i+=t}i&&r.push(i);for(let e=0;e<r.length;e++){let n=r[e];if(n===`-X`||n===`--request`)t.method=(r[++e]||``).toUpperCase();else if(n===`-H`||n===`--header`){let n=r[++e]||``,i=n.indexOf(`:`);if(i>0){let e=n.slice(0,i).trim(),r=n.slice(i+1).trim();t.headers[e]=r}}else if(n===`-d`||n===`--data`||n===`--data-raw`||n===`--data-binary`)t.body=r[++e]||``,t.method===`GET`&&(t.method=`POST`);else if(n===`-u`||n===`--user`)t.auth=r[++e]||``;else if(n===`-b`||n===`--cookie`)(r[++e]||``).split(`;`).forEach(e=>{let n=e.indexOf(`=`);n>0&&(t.cookies[e.slice(0,n).trim()]=e.slice(n+1).trim())});else if(n===`-A`||n===`--user-agent`)t.userAgent=r[++e]||``;else if(n===`-L`||n===`--location`)t.followRedirects=!0;else if(n===`-k`||n===`--insecure`)t.insecure=!0;else if(n===`-m`||n===`--max-time`)t.timeout=r[++e]||``;else if(n===`-F`||n===`--form`){let n=r[++e]||``,i=n.indexOf(`=`);i>0&&(t.formData[n.slice(0,i).trim()]=n.slice(i+1).trim()),t.method===`GET`&&(t.method=`POST`)}else n.startsWith(`-`)||(t.url||=n)}return t}function f(e){let t={method:e.method,url:e.url};if(Object.keys(e.headers).length&&(t.headers=e.headers),e.body)try{t.body=JSON.parse(e.body)}catch{t.body=e.body}return e.auth&&(t.auth=e.auth),Object.keys(e.cookies).length&&(t.cookies=e.cookies),e.followRedirects&&(t.followRedirects=!0),e.insecure&&(t.insecure=!0),e.timeout&&(t.timeout=parseInt(e.timeout)),JSON.stringify(t,null,2)}function p(e){let t=`import requests

`;t+=`url = "${e.url}"\n`,Object.keys(e.headers).length&&(t+=`headers = ${JSON.stringify(e.headers,null,4)}\n`);let n=``;if(e.body)try{JSON.parse(e.body),n=`json`}catch{n=`data`}return Object.keys(e.formData).length&&(n=`data`),t+=`\nresponse = requests.${e.method.toLowerCase()}(${n?`url, ${n}=${e.body||JSON.stringify(e.formData)}`:`url`}`,Object.keys(e.headers).length&&!n&&(t+=`, headers=headers`),t+=`)

print(response.text)`,t}function m(e){let t=`const url = '`+e.url+`';
`,n={method:e.method};if(Object.keys(e.headers).length&&(n.headers=e.headers),e.body)try{JSON.parse(e.body),n.body=JSON.stringify(JSON.parse(e.body))}catch{n.body=e.body}return t+=`const options = `+JSON.stringify(n,null,2)+`;

`,t+=`fetch(url, options)
  .then(res => res.text())
  .then(console.log)
  .catch(console.error);`,t}function h(e){let t=`const axios = require('axios');

`,n={method:e.method.toLowerCase(),url:e.url};if(Object.keys(e.headers).length&&(n.headers=e.headers),e.body)try{JSON.parse(e.body),n.data=JSON.parse(e.body)}catch{n.data=e.body}return t+=`const config = `+JSON.stringify(n,null,2)+`;

`,t+=`axios(config)
  .then(res => console.log(res.data))
  .catch(console.error);`,t}function g(e){let t=`<?php

$ch = curl_init();

`;if(t+=`curl_setopt($ch, CURLOPT_URL, "${e.url}");\n`,t+=`curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
`,e.method!==`GET`&&(t+=`curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "${e.method}");\n`),Object.keys(e.headers).length){let n=Object.entries(e.headers).map(([e,t])=>`"${e}: ${t}"`);t+=`curl_setopt($ch, CURLOPT_HTTPHEADER, [`+n.join(`, `)+`]);
`}return e.body&&(t+=`curl_setopt($ch, CURLOPT_POSTFIELDS, ${v(e.body)?JSON.stringify(JSON.parse(e.body)):`"`+e.body+`"`});\n`),e.auth&&(t+=`curl_setopt($ch, CURLOPT_USERPWD, "${e.auth}");\n`),e.followRedirects&&(t+=`curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
`),e.insecure&&(t+=`curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
`),e.timeout&&(t+=`curl_setopt($ch, CURLOPT_TIMEOUT, ${e.timeout});\n`),t+=`
$response = curl_exec($ch);
curl_close($ch);

echo $response;
`,t}function _(e){let t=`package main

import (
	"fmt"
	"io"
	"net/http"
	"strings"
)

func main() {
`;t+=`\turl := "${e.url}"\n`;let n=``;return e.body&&(n=v(e.body)?`\tpayload := strings.NewReader(${JSON.stringify(e.body)})\n`:`\tpayload := strings.NewReader(\`${e.body}\`)\n`),t+=n,t+=`\treq, _ := http.NewRequest("${e.method}", url${e.body?`, payload`:`, nil`})\n`,Object.entries(e.headers).forEach(([e,n])=>{t+=`\treq.Header.Set("${e}", "${n}")\n`}),t+=`
	client := &http.Client{}
`,t+=`	resp, err := client.Do(req)
`,t+=`	if err != nil { fmt.Println(err); return }
`,t+=`	defer resp.Body.Close()
`,t+=`	body, _ := io.ReadAll(resp.Body)
`,t+=`	fmt.Println(string(body))
}
`,t}function v(e){try{return JSON.parse(e),!0}catch{return!1}}var y=[{value:`json`,label:`JSON (Structured Data)`},{value:`python`,label:`Python (requests)`},{value:`node-fetch`,label:`Node.js (fetch)`},{value:`node-axios`,label:`Node.js (axios)`},{value:`php`,label:`PHP (cURL)`},{value:`go`,label:`Go (net/http)`}],b=[{label:`Simple GET`,value:`curl https://api.example.com/users`},{label:`POST with JSON`,value:`curl -X POST https://api.example.com/users \\
  -H "Content-Type: application/json" \\
  -d '{"name":"John Doe","email":"john@example.com"}'`},{label:`PUT with Auth`,value:`curl -X PUT https://api.example.com/users/1 \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer token123" \\
  -d '{"name":"Jane Doe"}'`},{label:`DELETE Request`,value:`curl -X DELETE https://api.example.com/users/1 \\
  -H "Authorization: Bearer token123"`}];c(()=>{let[e,t]=(0,l.useState)(b[0].value),[n,c]=(0,l.useState)(`json`),v=(0,l.useMemo)(()=>d(e),[e]),x=(0,l.useMemo)(()=>{if(!v.url)return`Please enter a valid cURL command.`;switch(n){case`json`:return f(v);case`python`:return p(v);case`node-fetch`:return m(v);case`node-axios`:return h(v);case`php`:return g(v);case`go`:return _(v);default:return``}},[v,n]),S=n===`json`?`json`:n===`php`?`php`:n===`go`?`go`:`javascript`;return(0,u.jsxs)(o,{children:[(0,u.jsxs)(a,{children:[(0,u.jsx)(`div`,{className:`flex flex-wrap gap-1 mb-3`,children:b.map(e=>(0,u.jsx)(`button`,{type:`button`,className:`px-2 py-1 text-xs rounded bg-gray-100 hover:bg-gray-200 text-gray-700`,onClick:()=>t(e.value),children:e.label},e.label))}),(0,u.jsx)(r,{name:`curl-input`,label:`Paste Your cURL Command`,value:e,onChange:e=>t(e.target.value),rows:8,language:`text`,showCopyButton:!0,showClearButton:!0}),(0,u.jsx)(i,{label:`Output Format`,value:n,onChange:e=>c(e.target.value),options:y})]}),(0,u.jsx)(s,{children:(0,u.jsx)(r,{name:`curl-output`,label:`Converted Output`,value:x,readOnly:!0,rows:16,language:S,showCopyButton:!0,showDownloadButton:!0})})]})});