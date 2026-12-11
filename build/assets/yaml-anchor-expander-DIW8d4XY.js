import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";var u=e(t(),1);l();function d(e){if(!e.trim())return{output:``,error:``,hadAnchors:!1};let t=/&\w+/.test(e)||/\*\w+/.test(e);try{let n=c.load(e);return{output:c.dump(n,{noRefs:!0,lineWidth:-1,sortKeys:!1}),error:``,hadAnchors:t}}catch(e){return{output:``,error:e instanceof Error?e.message:`Invalid YAML input.`,hadAnchors:!1}}}var f=n(),p=`defaults: &base
  retries: 3
  timeout: 30s

production:
  <<: *base
  host: api.example.com

staging:
  <<: *base
  host: staging.example.com
  retries: 1`;function m(){let[e,t]=(0,u.useState)(p),n=(0,u.useMemo)(()=>d(e),[e]);return(0,f.jsxs)(a,{children:[(0,f.jsx)(i,{children:(0,f.jsx)(r,{name:`yaml-anchor-expander-input`,label:`YAML with anchors and aliases`,language:`yaml`,rows:16,value:e,onChange:e=>t(e.target.value),sample:p,showFileUploadButton:!0,fileUploadAccepts:`.yaml,.yml,text/yaml,text/plain`,downloadFileName:`input.yaml`})}),(0,f.jsxs)(o,{children:[n.error?(0,f.jsx)(`div`,{className:`p-4 mb-4 rounded-lg bg-red-50 border border-red-100 text-center text-sm text-red-600`,children:n.error}):(0,f.jsxs)(`div`,{className:`p-4 mb-4 bg-primary-50 rounded-lg text-center`,children:[(0,f.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Anchor references`}),(0,f.jsx)(`p`,{className:`text-2xl font-bold text-primary-600`,children:n.hadAnchors?`Resolved`:`None detected`})]}),(0,f.jsx)(r,{name:`yaml-anchor-expander-output`,label:`Expanded YAML (no anchors)`,language:`yaml`,rows:16,value:n.output,readOnly:!0,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`expanded.yaml`})]})]})}s(m);