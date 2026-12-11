import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./graphqlCodegen-hMjxMcGa.js";var u=e(t(),1),d=n(),f=`type Query {
  customer(id: ID!): Customer
  customers(limit: Int = 10): [Customer!]!
}

type Customer {
  id: ID!
  fullName: String!
  email: String!
  active: Boolean!
  orders: [Order!]!
}

type Order {
  id: ID!
  total: Float!
  placedAt: String!
}`;function p(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(``),[p,m]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())s(``),m(``);else try{let n=await c(e,``,l.TO_JAVA);t||(s(n),m(``))}catch(e){t||(s(``),m(e instanceof Error?e.message:`Failed to convert GraphQL schema to Java classes.`))}},r=setTimeout(()=>{n()},400);return()=>{t=!0,clearTimeout(r)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`GraphQL Schema`,value:e,onChange:e=>t(e.target.value),language:`graphql`,rows:22,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`schema.graphql`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{name:`graphql-to-java-output`,label:`Java Class Output`,value:p?`Error: ${p}`:n,language:`java`,readOnly:!0,rows:28,showClearButton:!1,showCopyButton:!p,showDownloadButton:!p,downloadFileName:`GraphQLTypes.java`,placeholder:`Generated Java classes will appear here...`})})]})}s(p);