import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";import{t as u}from"./build.browser-BTOQl-8-.js";var d=e(t(),1);l();function f(e){let t=String(e??``).trim();if(!t)return{output:``,error:``,keyCount:0};try{let e=c.load(t);if(e===void 0)return{output:``,error:``,keyCount:0};if(typeof e!=`object`||!e)throw Error(`YAML root must be a mapping or list to build a property list.`);let n=u(e);return{output:n.endsWith(`
`)?n:`${n}\n`,error:``,keyCount:Array.isArray(e)?e.length:Object.keys(e).length}}catch(e){return{output:``,error:e instanceof Error?e.message:`The YAML input could not be converted to a plist.`,keyCount:0}}}var p=n(),m=`CFBundleName: Atlas Mobile
CFBundleVersion: 4.1.0
CFBundleShortVersionString: 4.1
UIRequiresFullScreen: false
AllowedRegions:
  - EMEA
  - APAC
Server:
  Host: 127.0.0.1
  Port: 8443
  TLS:
    Enabled: true
    MinimumVersion: "1.2"`;function h(){let[e,t]=(0,d.useState)(m),{output:n,error:s,keyCount:c}=(0,d.useMemo)(()=>f(e),[e]);return(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{label:`YAML input`,language:`yaml`,value:e,onChange:e=>t(e.target.value),sample:m,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.yaml,.yml,.txt`,downloadFileName:`input.yaml`})}),(0,p.jsxs)(o,{children:[s&&(0,p.jsx)(`p`,{className:`mb-4 text-sm text-red-600`,role:`alert`,children:s}),c>0&&!s&&(0,p.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Root entries`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:c})]}),(0,p.jsx)(r,{name:`yaml-to-plist-output`,label:`Plist XML output`,language:`xml`,value:s?``:n,readOnly:!0,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`Info.plist`})]})]})}s(h);