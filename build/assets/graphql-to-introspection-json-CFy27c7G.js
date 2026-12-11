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
  author: Author!
  tags: [String!]!
}

type Query {
  article(id: ID!): Article
  articles(limit: Int = 10): [Article!]!
  author(id: ID!): Author
}

type Mutation {
  createArticle(title: String!, body: String!, authorId: ID!): Article!
  publishArticle(id: ID!): Article!
}`;function p(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(``),[p,m]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())s(``),m(``);else try{let n=await c(e,``,l.TO_INTROSPECTION_JSON);t||(s(n),m(``))}catch(e){t||(s(``),m(e instanceof Error?e.message:`Failed to convert GraphQL schema to introspection JSON.`))}},r=setTimeout(()=>{n()},400);return()=>{t=!0,clearTimeout(r)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`GraphQL Schema`,value:e,onChange:e=>t(e.target.value),language:`graphql`,rows:24,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`schema.graphql`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{name:`graphql-introspection-json-output`,label:`Introspection JSON`,value:p?`Error: ${p}`:n,language:`json`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!p,showDownloadButton:!p,downloadFileName:`introspection.json`,placeholder:`Introspection JSON will appear here...`})})]})}s(p);