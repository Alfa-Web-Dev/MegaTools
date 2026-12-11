import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{i as u,n as d,r as f,t as p}from"./esm-w3mcfr0h.js";var m=e(t(),1),h=class extends d{async fetch(){}};async function g(e,t,n={}){let r=new p(new h);await r.addSource({name:t,schema:JSON.stringify(e)});let i=new u;i.addInput(r);let{lines:a}=await f({inputData:i,lang:`typescript`,topLevel:t,rendererOptions:{"just-types":`true`,"prefer-const-values":n.preferConstValues?`true`:`false`}});return a.join(`
`).trim()}var _=n(),v=`{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "UserProfile",
  "type": "object",
  "required": ["id", "email"],
  "properties": {
    "id": {
      "type": "integer",
      "minimum": 1
    },
    "email": {
      "type": "string",
      "format": "email"
    },
    "nickname": {
      "type": ["string", "null"]
    },
    "roles": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "settings": {
      "type": "object",
      "properties": {
        "theme": {
          "type": "string",
          "enum": ["light", "dark", "system"]
        },
        "notifications": {
          "type": "boolean"
        }
      }
    }
  }
}`,y=e=>{let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`Root`};function b(){let[e,t]=(0,m.useState)(v),[n,l]=(0,m.useState)(`UserProfile`),[u,d]=(0,m.useState)(!0),[f,p]=(0,m.useState)(``),[h,b]=(0,m.useState)(``);return(0,m.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim())t||(p(``),b(``));else try{let r=JSON.parse(e),i=await g(r,y(n||r.title||`Root`),{preferConstValues:u});t||(p(i.trim()),b(``))}catch(e){t||(p(``),b(e instanceof Error?e.message:`Failed to convert JSON Schema to TypeScript.`))}},i=setTimeout(()=>{r()},400);return()=>{t=!0,clearTimeout(i)}},[e,n,u]),(0,_.jsxs)(s,{children:[(0,_.jsxs)(o,{children:[(0,_.jsxs)(`div`,{className:`mb-4 flex flex-col gap-4`,children:[(0,_.jsx)(a,{id:`typescript-root-type-name`,label:`Root Type Name`,value:n,onChange:e=>l(e.target.value),placeholder:`UserProfile`}),(0,_.jsx)(i,{label:`Prefer const values for string enums`,isChecked:u,onChange:d})]}),(0,_.jsx)(r,{label:`JSON Schema Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:22,sample:v,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`schema.json`,placeholder:`Paste a JSON Schema document...`})]}),(0,_.jsx)(c,{children:(0,_.jsx)(r,{name:`json-schema-to-typescript-output`,label:`TypeScript Output`,value:h?`Error: ${h}`:f,language:`typescript`,readOnly:!0,rows:26,showClearButton:!1,showCopyButton:!h,showDownloadButton:!h,downloadFileName:`types.ts`,placeholder:`Generated TypeScript interfaces will appear here...`})})]})}l(b);