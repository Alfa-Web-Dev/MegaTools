import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./DataTable-aRVUwSku.js";import{t as u}from"./graphqlVariablesValidator-BesqDWgr.js";var d=e(t(),1),f=n(),p=`query HeavyFeed($limit: Int!) {
  articles(limit: $limit) {
    title
    author {
      name
      posts {
        title
        comments {
          body
          author { name }
        }
      }
    }
  }
}`;function m(){let[e,t]=(0,d.useState)(p),[n,c]=(0,d.useState)(10),m=(0,d.useMemo)(()=>u(e,n),[e,n]);return(0,f.jsxs)(o,{children:[(0,f.jsxs)(a,{children:[(0,f.jsx)(r,{name:`graphql-complexity-operation`,label:`GraphQL operation`,language:`graphql`,value:e,onChange:e=>t(e.target.value),rows:14,sample:p}),(0,f.jsx)(i,{id:`list-multiplier`,label:`Assumed list size multiplier`,type:`number`,min:1,max:100,value:n,onChange:e=>c(Number(e.target.value))})]}),(0,f.jsxs)(s,{children:[(0,f.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,f.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Estimated complexity`}),(0,f.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:m.error?`---`:m.total}),(0,f.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:`Each nesting level multiplies by list size`})]}),m.breakdown.length>0&&(0,f.jsx)(l,{columns:[{header:`Field`,accessorKey:`field`},{header:`Depth`,accessorKey:`depth`},{header:`Cost`,accessorKey:`cost`}],data:m.breakdown}),m.error&&(0,f.jsx)(r,{name:`graphql-complexity-error`,label:`Error`,value:m.error,readOnly:!0,rows:3})]})]})}c(m);