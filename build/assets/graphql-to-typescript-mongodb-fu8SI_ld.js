import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./graphqlCodegen-hMjxMcGa.js";var u=e(t(),1),d=n(),f=`scalar DateTime

type Author {
  id: ID!
  name: String!
  email: String
  createdAt: DateTime!
}

type Article {
  id: ID!
  title: String!
  body: String!
  published: Boolean!
  authorId: ID!
  tags: [String!]!
}

type Query {
  article(id: ID!): Article
  articles(limit: Int = 10): [Article!]!
  author(id: ID!): Author
}`;function p(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(``),[p,m]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())s(``),m(``);else try{let n=await c(e,``,l.TO_TYPESCRIPT_MONGODB);t||(s(n),m(``))}catch(e){t||(s(``),m(e instanceof Error?e.message:`Failed to generate TypeScript MongoDB types from GraphQL schema.`))}},r=setTimeout(()=>{n()},400);return()=>{t=!0,clearTimeout(r)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`GraphQL Schema`,value:e,onChange:e=>t(e.target.value),language:`graphql`,rows:24,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`schema.graphql`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{name:`graphql-typescript-mongodb-output`,label:`TypeScript MongoDB Types`,value:p?`Error: ${p}`:n,language:`typescript`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!p,showDownloadButton:!p,downloadFileName:`mongodb-types.ts`,placeholder:`TypeScript MongoDB document types will appear here...`})})]})}s(p);