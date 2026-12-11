import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l,t as u}from"./graphqlCodegen-hMjxMcGa.js";var d=e(t(),1),f=n(),p=`type Query {
  book(id: ID!): Book
  books(genre: String): [Book!]!
}

type Mutation {
  addBook(input: AddBookInput!): Book!
}

type Book {
  id: ID!
  title: String!
  author: String!
  genre: String
}

input AddBookInput {
  title: String!
  author: String!
  genre: String
}`,m=`query GetBook($id: ID!) {
  book(id: $id) {
    id
    title
    author
    genre
  }
}

mutation CreateBook($input: AddBookInput!) {
  addBook(input: $input) {
    id
    title
    author
  }
}`,h=[{value:u.TO_TYPESCRIPT_RESOLVERS_SIGNATURE,label:`TypeScript Resolvers Signature`},{value:u.TO_FLOW_RESOLVERS_SIGNATURE,label:`Flow Resolvers Signature`},{value:u.TO_JAVA_RESOLVERS_SIGNATURE,label:`Java Resolvers Signature`}],g={[u.TO_TYPESCRIPT_RESOLVERS_SIGNATURE]:`typescript`,[u.TO_FLOW_RESOLVERS_SIGNATURE]:`javascript`,[u.TO_JAVA_RESOLVERS_SIGNATURE]:`java`},_={[u.TO_TYPESCRIPT_RESOLVERS_SIGNATURE]:`resolvers.ts`,[u.TO_FLOW_RESOLVERS_SIGNATURE]:`resolvers.flow.js`,[u.TO_JAVA_RESOLVERS_SIGNATURE]:`Resolvers.java`};function v(){let[e,t]=(0,d.useState)(p),[n,c]=(0,d.useState)(m),[v,y]=(0,d.useState)(u.TO_TYPESCRIPT_RESOLVERS_SIGNATURE),[b,x]=(0,d.useState)(``),[S,C]=(0,d.useState)(``),w=v===u.TO_TYPESCRIPT_RESOLVERS_SIGNATURE;return(0,d.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim())x(``),C(``);else if(w&&!n.trim())x(``),C(`GraphQL documents are required for TypeScript resolver signatures.`);else try{let r=await l(e,w?n:``,v);t||(x(r),C(``))}catch(e){t||(x(``),C(e instanceof Error?e.message:`Failed to generate GraphQL resolver signatures.`))}},i=setTimeout(()=>{r()},400);return()=>{t=!0,clearTimeout(i)}},[e,n,v,w]),(0,f.jsxs)(o,{children:[(0,f.jsx)(a,{children:(0,f.jsxs)(`div`,{className:`space-y-4`,children:[(0,f.jsx)(i,{label:`Output Language`,value:v,onChange:e=>y(e.target.value),options:h}),(0,f.jsx)(r,{label:`GraphQL Schema`,value:e,onChange:e=>t(e.target.value),language:`graphql`,rows:12,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`schema.graphql`}),w&&(0,f.jsx)(r,{label:`GraphQL Documents`,value:n,onChange:e=>c(e.target.value),language:`graphql`,rows:10,sample:m,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`documents.graphql`})]})}),(0,f.jsx)(s,{children:(0,f.jsx)(r,{name:`graphql-to-resolvers-signature-output`,label:`Resolver Signature Output`,value:S?`Error: ${S}`:b,language:g[v],readOnly:!0,rows:28,showClearButton:!1,showCopyButton:!S,showDownloadButton:!S,downloadFileName:_[v],placeholder:`Generated resolver signatures will appear here...`})})]})}c(v);