import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./graphqlCodegen-hMjxMcGa.js";var u=e(t(),1),d=n(),f=`type Query {
  product(id: ID!): Product
  products(category: String): [Product!]!
}

type Product {
  id: ID!
  name: String!
  category: String!
  price: Float!
  inStock: Boolean!
}`,p=`query GetProduct($id: ID!) {
  product(id: $id) {
    id
    name
    category
    price
    inStock
  }
}

query ListProducts($category: String) {
  products(category: $category) {
    id
    name
    price
  }
}`;function m(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(p),[m,h]=(0,u.useState)(``),[g,_]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim())h(``),_(``);else try{let r=await c(e,n,l.TO_FLOW);t||(h(r),_(``))}catch(e){t||(h(``),_(e instanceof Error?e.message:`Failed to convert GraphQL schema to Flow types.`))}},i=setTimeout(()=>{r()},400);return()=>{t=!0,clearTimeout(i)}},[e,n]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsx)(r,{label:`GraphQL Schema`,value:e,onChange:e=>t(e.target.value),language:`graphql`,rows:12,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`schema.graphql`}),(0,d.jsx)(r,{label:`GraphQL Document`,value:n,onChange:e=>s(e.target.value),language:`graphql`,rows:10,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`document.graphql`})]})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{name:`graphql-to-flow-output`,label:`Flow Type Output`,value:g?`Error: ${g}`:m,language:`javascript`,readOnly:!0,rows:28,showClearButton:!1,showCopyButton:!g,showDownloadButton:!g,downloadFileName:`types.flow.js`,placeholder:`Generated Flow types will appear here...`})})]})}s(m);