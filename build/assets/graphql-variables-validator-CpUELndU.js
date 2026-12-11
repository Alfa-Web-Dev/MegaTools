import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{n as l}from"./graphqlVariablesValidator-BesqDWgr.js";var u=e(t(),1),d=n(),f=`query GetUser($id: ID!, $limit: Int = 10) {
  user(id: $id) {
    id
    name
    posts(limit: $limit) {
      title
    }
  }
}`,p=`{
  "id": "user-42",
  "limit": 5
}`;function m(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(p),m=(0,u.useMemo)(()=>l(e,n),[e,n]),h=m.valid?`Valid`:`Issues found`;return(0,d.jsxs)(a,{children:[(0,d.jsxs)(i,{children:[(0,d.jsx)(r,{name:`graphql-variables-operation`,label:`GraphQL operation`,language:`graphql`,value:e,onChange:e=>t(e.target.value),rows:12,sample:f}),(0,d.jsx)(r,{name:`graphql-variables-json`,label:`Variables (JSON)`,language:`json`,value:n,onChange:e=>s(e.target.value),rows:8,sample:p})]}),(0,d.jsxs)(o,{children:[(0,d.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Validation`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:h}),(0,d.jsxs)(`p`,{className:`text-xs text-gray-500 mt-1`,children:[m.variableDefs.length,` declared variable`,m.variableDefs.length===1?``:`s`]})]}),m.variableDefs.length>0&&(0,d.jsx)(c,{columns:[{header:`Name`,accessorKey:`name`},{header:`Type`,accessorKey:`type`},{header:`Required`,accessorKey:`requiredLabel`}],data:m.variableDefs.map(e=>({name:`$${e.name}`,type:e.type,requiredLabel:e.required?`Yes`:`No`}))}),(0,d.jsx)(r,{name:`graphql-variables-report`,label:`Report`,value:[...m.errors.map(e=>`Error: ${e}`),...m.warnings.map(e=>`Warning: ${e}`),m.valid&&!m.warnings.length?`All required variables are present.`:``].filter(Boolean).join(`
`),readOnly:!0,rows:8,showCopyButton:!0})]})]})}s(m);