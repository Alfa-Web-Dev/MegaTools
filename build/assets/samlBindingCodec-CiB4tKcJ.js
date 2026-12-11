import{r as e}from"./pako.esm-CBhQSZor.js";function t(e){let t=e.trim().replace(/\s+/g,``);t=t.replace(/-/g,`+`).replace(/_/g,`/`);let n=t.length%4;return n===2?t+=`==`:n===3&&(t+=`=`),t}function n(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e+=1)n[e]=t.charCodeAt(e);return n}function r(e){let t=``;for(let n=0;n<e.length;n+=1)t+=String.fromCharCode(e[n]);return btoa(t)}function i(e){return e.replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``)}function a(r){let i=r.trim();if(!i)return{xml:``,method:``,error:``};try{let r=n(t(i));try{return{xml:e.inflateRaw(r,{to:`string`}),method:`DEFLATE + Base64 (HTTP-Redirect)`,error:``}}catch{let e=new TextDecoder().decode(r);return e.includes(`<`)&&e.includes(`>`)?{xml:e,method:`Base64 only (HTTP-POST style)`,error:``}:{xml:``,method:``,error:`Could not inflate DEFLATE payload or read plain XML from Base64`}}}catch{return{xml:``,method:``,error:`Invalid Base64 input`}}}function o(t){let n=t.trim();if(!n)return{encoded:``,error:``};if(!n.includes(`<`))return{encoded:``,error:`SAML message must be XML`};try{return{encoded:i(r(e.deflateRaw(n))),error:``}}catch{return{encoded:``,error:`Could not DEFLATE the SAML XML`}}}function s(e,t,n){let r=e.trim();if(!r)return``;let i=r.includes(`?`)?`&`:`?`,a=new URLSearchParams;return a.set(`SAMLRequest`,t),n.trim()&&a.set(`RelayState`,n.trim()),`${r}${i}${a.toString()}`}function c(e){let t=e.acsUrl.trim(),n=e.samlPayload.trim(),i=e.relayState.trim(),a=e.autoSubmit;if(!t)return{html:``,error:`ACS URL is required`};if(!n)return{html:``,error:`SAMLRequest or SAMLResponse payload is required`};let o=n.startsWith(`<`),s=o&&/<(samlp?:)?Response\b/i.test(n)?`SAMLResponse`:`SAMLRequest`,c=o?r(new TextEncoder().encode(n)):n,l=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),u=i?`  <input type="hidden" name="RelayState" value="${l(i)}" />\n`:``;return{html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>SAML POST</title>
</head>
<body${a?` onload="document.forms[0].submit()"`:``}>
  <form method="post" action="${l(t)}">
  <input type="hidden" name="${s}" value="${l(c)}" />
${u}  <noscript><p><button type="submit">Continue</button></p></noscript>
  </form>
</body>
</html>`,error:``}}export{o as i,c as n,a as r,s as t};