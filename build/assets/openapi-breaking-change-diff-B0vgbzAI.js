import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{n as l,t as u}from"./openapiBreakingChangeDiff-YuIEh4RP.js";var d=e(t(),1),f=n(),p=`openapi: 3.0.3
info:
  title: Billing API
  version: 1.0.0
paths:
  /invoices:
    get:
      summary: List invoices
      responses:
        "200":
          description: OK
  /customers/{id}:
    get:
      summary: Get customer
      responses:
        "200":
          description: OK
components:
  schemas:
    Invoice:
      type: object
      required: [id, amount]
      properties:
        id:
          type: string
        amount:
          type: number
        status:
          type: string
          enum: [open, paid]
`,m=`openapi: 3.0.3
info:
  title: Billing API
  version: 2.0.0
paths:
  /invoices:
    get:
      summary: List invoices
      responses:
        "200":
          description: OK
components:
  schemas:
    Invoice:
      type: object
      required: [id, amount, status]
      properties:
        id:
          type: string
        amount:
          type: number
        status:
          type: string
          enum: [open]
`;function h(){let[e,t]=(0,d.useState)(p),[n,s]=(0,d.useState)(m),{rows:h,error:g,breakingCount:_,compatibleCount:v}=(0,d.useMemo)(()=>{if(!e.trim()||!n.trim())return{rows:[],error:``,breakingCount:0,compatibleCount:0};let t=l(e),r=l(n);if(t.error)return{rows:[],error:`Baseline spec: ${t.error}`,breakingCount:0,compatibleCount:0};if(r.error)return{rows:[],error:`Updated spec: ${r.error}`,breakingCount:0,compatibleCount:0};if(!t.doc||!r.doc)return{rows:[],error:``,breakingCount:0,compatibleCount:0};let i=u(t.doc,r.doc);return{rows:i,error:``,breakingCount:i.filter(e=>e.level===`breaking`).length,compatibleCount:i.filter(e=>e.level===`compatible`).length}},[e,n]),y=[{header:`Level`,accessorKey:`level`},{header:`Path`,accessorKey:`path`},{header:`Message`,accessorKey:`message`}],b=g?`Parse error`:!e.trim()||!n.trim()?`-`:_>0?`${_} breaking change(s)`:`No breaking changes detected`;return(0,f.jsxs)(a,{children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(r,{name:`openapi-diff-old`,label:`Baseline OpenAPI (YAML or JSON)`,language:`yaml`,rows:12,value:e,onChange:e=>t(e.target.value),sample:p}),(0,f.jsx)(r,{name:`openapi-diff-new`,label:`Updated OpenAPI (YAML or JSON)`,language:`yaml`,rows:12,value:n,onChange:e=>s(e.target.value),sample:m})]}),(0,f.jsxs)(o,{children:[(0,f.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,f.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`API compatibility`}),(0,f.jsx)(`p`,{className:`text-2xl font-bold text-primary-600`,children:b}),!g&&h.length>0&&(0,f.jsxs)(`p`,{className:`text-xs text-gray-500 mt-1`,children:[v,` compatible change(s) listed`]})]}),g&&(0,f.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,role:`alert`,children:g}),h.length>0&&(0,f.jsx)(c,{columns:y,data:h})]})]})}s(h);