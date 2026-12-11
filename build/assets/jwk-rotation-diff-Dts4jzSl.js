import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{i as l,n as u}from"./jwkUtils-D_7rnYyV.js";var d=e(t(),1),f=n(),p=`{
  "keys": [
    {
      "kty": "RSA",
      "kid": "2024",
      "use": "sig",
      "alg": "RS256",
      "n": "0vx7agoebGcQSuuPiLJXZptN9nndrTlXb1hWy1F7WBkLZuKXKxxHdJFko3dMBk22TmqRvWUD7dW8tgcb2VWUAFLK3e72mzCpe1xHaoFkMkq3SyZnwyimvAIiZHISQe9-JwTChJ-_bdik3_pubHZ1BBss9_P702U8VQM3eGdtXc5t1pkc8Su1uw6uVHOxoL9nU-vJ3DjxHknjyjkKNf4KtP0pWmFLGO6xnYe1pg2DhFVHZC35JG3XOCnVaocQH/RIhGUcIZyRYh6kC6RixSdf1CRweGsHS-RijY7HH-lcLKGJss80fnv-2q87WvmJowzbwUEXk_vHu4J4iF8bRrB6hTSLYVQWLWGtT9FlYbHF45L9sDztnPHt0lndk7vbVQrJ5dTZHXg8Ayamh29K0mBjT9Iot1_6nRPq-1hpVwwanwk8lHW6L5_a_27Zhz7c9OX4cPDg_63ucs4M_ftEvJbu7CjnK8FqY2h8K4QjR2dEIQLb2P4pWwrIn6h3KEbe8YacorN69Zf8dYIYYAR3WXTOpEF41Qcp5fDef42",
      "e": "AQAB"
    }
  ]
}`,m=`{
  "keys": [
    {
      "kty": "RSA",
      "kid": "2025",
      "use": "sig",
      "alg": "RS256",
      "n": "sXchP3u6-Ua6xe47FaZthAZ3ppwBO0gH6wWWiT_1f_4DOFv8aaSW-6XK0yX5rNboHr4oCws-Or_fXBHrMVtmO5L5hw9ZutqGRq-22M-Pv5DcZu0lV7dQZLNdeHRv5joR9jLhHre0pxuq-0jrGZGb9dCT6DTI4Ng7onz75QKxWMxJ61kk06tWqp44RheEnbqfMu6z3R_7_mIUR0nqnzC0Od4Rb1z3Pc25lyFXYdktydoKRxhT_1cK3p06p1fV0F7NIiF78e8AMuh6Hwk4IFqajyu0Si7NWOMpwX7X_wnzYbJtiX4YshW3KasnmwGPfTyi5qOZcpqibpRG0I5cwVRV7Sh4T9c8DBw63MO2Je7fpHrNHhvRziUs9EXHuJ_bVcEhrb9Xd978hXFBg5Og-0oNY6nfnmCh1n0uKFtNZs0NRk7pFV7NgCAbDaVGOcU6tIo3RKRUCK6iFHQtoQn38TqnuKB2c9edVIoY63777TA3X8PW6mtznKon7Nb2URIZCFaFMn96S9A",
      "e": "AQAB"
    },
    {
      "kty": "RSA",
      "kid": "2024",
      "use": "sig",
      "alg": "RS256",
      "n": "0vx7agoebGcQSuuPiLJXZptN9nndrTlXb1hWy1F7WBkLZuKXKxxHdJFko3dMBk22TmqRvWUD7dW8tgcb2VWUAFLK3e72mzCpe1xHaoFkMkq3SyZnwyimvAIiZHISQe9-JwTChJ-_bdik3_pubHZ1BBss9_P702U8VQM3eGdtXc5t1pkc8Su1uw6uVHOxoL9nU-vJ3DjxHknjyjkKNf4KtP0pWmFLGO6xnYe1pg2DhFVHZC35JG3XOCnVaocQH/RIhGUcIZyRYh6kC6RixSdf1CRweGsHS-RijY7HH-lcLKGJss80fnv-2q87WvmJowzbwUEXk_vHu4J4iF8bRrB6hTSLYVQWLWGtT9FlYbHF45L9sDztnPHt0lndk7vbVQrJ5dTZHXg8Ayamh29K0mBjT9Iot1_6nRPq-1hpVwwanwk8lHW6L5_a_27Zhz7c9OX4cPDg_63ucs4M_ftEvJbu7CjnK8FqY2h8K4QjR2dEIQLb2P4pWwrIn6h3KEbe8YacorN69Zf8dYIYYAR3WXTOpEF41Qcp5fDef42",
      "e": "AQAB"
    }
  ]
}`;function h(){let[e,t]=(0,d.useState)(p),[n,s]=(0,d.useState)(m),[h,g]=(0,d.useState)([]),[_,v]=(0,d.useState)(``);return(0,d.useEffect)(()=>{let t=setTimeout(async()=>{if(!e.trim()||!n.trim())g([]),v(``);else try{let t=l(e),r=l(n),i=await u(t,r),a=[...i.added.map(e=>({change:`Added`,kid:String(e.kid??`(no kid)`),alg:String(e.alg??e.kty??``)})),...i.removed.map(e=>({change:`Removed`,kid:String(e.kid??`(no kid)`),alg:String(e.alg??e.kty??``)})),...i.changed.map(e=>({change:`Rotated (same kid)`,kid:String(e.after.kid??`(no kid)`),alg:String(e.after.alg??e.after.kty??``)}))];g(a),v(``)}catch(e){g([]),v(e instanceof Error?e.message:`Unable to diff JWKS documents.`)}},250);return()=>clearTimeout(t)},[e,n]),(0,f.jsxs)(a,{children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(r,{name:`jwk-diff-previous`,label:`Previous JWKS`,language:`json`,value:e,onChange:e=>t(e.target.value),sample:p,rows:10}),(0,f.jsx)(r,{name:`jwk-diff-next`,label:`Next JWKS`,language:`json`,value:n,onChange:e=>s(e.target.value),sample:m,rows:10})]}),(0,f.jsxs)(o,{children:[_?(0,f.jsx)(`p`,{className:`text-sm text-red-600`,children:_}):(0,f.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,f.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Changes`}),(0,f.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:h.length})]}),(0,f.jsx)(c,{columns:[{header:`Change`,accessorKey:`change`},{header:`Key ID`,accessorKey:`kid`},{header:`Algorithm`,accessorKey:`alg`}],data:h})]})]})}s(h);