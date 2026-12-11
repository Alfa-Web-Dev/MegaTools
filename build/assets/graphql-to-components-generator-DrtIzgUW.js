import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l,t as u}from"./graphqlCodegen-hMjxMcGa.js";var d=e(t(),1),f=n(),p=`type Query {
  user(id: ID!): User
}

type User {
  id: ID!
  name: String!
  email: String
  posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  content: String
}`,m=`query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    email
    posts {
      id
      title
      content
    }
  }
}`,h=[{value:u.TO_REACT_APOLLO,label:`TypeScript React Apollo`},{value:u.TO_APOLLO_ANGULAR,label:`TypeScript Apollo Angular`},{value:u.TO_STENCIL_APOLLO,label:`TypeScript Stencil Apollo`},{value:u.TO_URQL,label:`TypeScript urql`}];function g(){let[e,t]=(0,d.useState)(p),[n,c]=(0,d.useState)(m),[g,_]=(0,d.useState)(u.TO_REACT_APOLLO),[v,y]=(0,d.useState)(``),[b,x]=(0,d.useState)(``);return(0,d.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim())y(``),x(``);else try{let r=await l(e,n,g);t||(y(r),x(``))}catch(e){t||(y(``),x(e instanceof Error?e.message:`Failed to generate GraphQL components.`))}},i=setTimeout(()=>{r()},400);return()=>{t=!0,clearTimeout(i)}},[e,n,g]),(0,f.jsxs)(o,{children:[(0,f.jsxs)(a,{children:[(0,f.jsx)(i,{id:`graphql-components-target`,label:`Component Target`,value:g,onChange:e=>_(e.target.value),options:h}),(0,f.jsxs)(`div`,{className:`mt-4 space-y-4`,children:[(0,f.jsx)(r,{label:`GraphQL Schema`,value:e,onChange:e=>t(e.target.value),language:`graphql`,rows:12,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`schema.graphql`}),(0,f.jsx)(r,{label:`GraphQL Document`,value:n,onChange:e=>c(e.target.value),language:`graphql`,rows:10,sample:m,showFileUploadButton:!0,fileUploadAccepts:`.graphql,.gql,.txt`,downloadFileName:`document.graphql`})]})]}),(0,f.jsx)(s,{children:(0,f.jsx)(r,{name:`graphql-to-components-output`,label:`Generated Components`,value:b?`Error: ${b}`:v,language:`typescript`,readOnly:!0,rows:28,showClearButton:!1,showCopyButton:!b,showDownloadButton:!b,downloadFileName:`components.tsx`,placeholder:`Generated component code will appear here...`})})]})}c(g);