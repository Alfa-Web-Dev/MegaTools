import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{n as l}from"./openapiBreakingChangeDiff-YuIEh4RP.js";var u=e(t(),1),d=[`get`,`put`,`post`,`delete`,`options`,`head`,`patch`,`trace`];function f(e,t){let n=String(t.type??`unknown`),r=[];n===`apiKey`&&(r.push(`in: ${t.in??`?`}`),r.push(`name: ${t.name??`?`}`)),n===`http`&&(r.push(`scheme: ${t.scheme??`?`}`),t.bearerFormat&&r.push(`bearerFormat: ${t.bearerFormat}`)),n===`openIdConnect`&&r.push(`openIdConnectUrl: ${t.openIdConnectUrl??`?`}`);let i=`-`;return n===`oauth2`&&t.flows&&typeof t.flows==`object`&&(i=Object.entries(t.flows).map(([e,t])=>{if(!t||typeof t!=`object`)return e;let n=[t.authorizationUrl?`auth=${t.authorizationUrl}`:null,t.tokenUrl?`token=${t.tokenUrl}`:null,t.refreshUrl?`refresh=${t.refreshUrl}`:null].filter(Boolean).join(`, `),r=t.scopes&&typeof t.scopes==`object`?Object.keys(t.scopes).join(`, `):``;return`${e}(${n||`no URLs`}${r?`; scopes: ${r}`:``})`}).join(` | `)),{name:e,type:n,details:r.length>0?r.join(`; `):`-`,flows:i}}function p(e){return!Array.isArray(e)||e.length===0?`(none)`:e.map(e=>!e||typeof e!=`object`?`?`:Object.entries(e).map(([e,t])=>{let n=Array.isArray(t)?t.join(` `):``;return n?`${e} [${n}]`:e}).join(` + `)).join(` OR `)}function m(e){let t={error:``,schemeRows:[],operationRows:[],globalSecurity:``,summary:{schemeCount:0,securedOperations:0,openOperations:0}},{doc:n,error:r}=l(e);if(r)return{...t,error:r};if(!n)return t;let i=n.components,a=i&&typeof i==`object`&&!Array.isArray(i)&&i.securitySchemes&&typeof i.securitySchemes==`object`&&!Array.isArray(i.securitySchemes)?i.securitySchemes:{},o=Object.entries(a).map(([e,t])=>{let n=f(e,t&&typeof t==`object`&&!Array.isArray(t)?t:{});return{scheme:n.name,type:n.type,configuration:n.details,oauthFlows:n.flows}}),s=p(n.security),c=n.paths&&typeof n.paths==`object`&&!Array.isArray(n.paths)?n.paths:{},u=[],m=0,h=0;for(let[e,t]of Object.entries(c))if(t&&typeof t==`object`&&!Array.isArray(t))for(let r of d){let i=t[r];if(!i||typeof i!=`object`)continue;let a=Object.prototype.hasOwnProperty.call(i,`security`),o=a?i.security:n.security,s=p(o);!Array.isArray(o)||o.length===0?h+=1:m+=1,u.push({path:e,method:r.toUpperCase(),operationId:String(i.operationId??`-`),security:s,source:a?`operation`:`global`})}return{error:``,schemeRows:o,operationRows:u,globalSecurity:s,summary:{schemeCount:o.length,securedOperations:m,openOperations:h}}}var h=n(),g=`openapi: 3.0.3
info:
  title: Payments API
  version: 1.0.0
security:
  - ApiKeyAuth: []
paths:
  /health:
    get:
      summary: Health check
      security: []
      responses:
        "200":
          description: OK
  /charges:
    post:
      summary: Create charge
      security:
        - OAuth2: [charges.write]
      responses:
        "201":
          description: Created
components:
  securitySchemes:
    ApiKeyAuth:
      type: apiKey
      in: header
      name: X-API-Key
    OAuth2:
      type: oauth2
      flows:
        authorizationCode:
          authorizationUrl: https://auth.example.com/oauth/authorize
          tokenUrl: https://auth.example.com/oauth/token
          scopes:
            charges.read: Read charges
            charges.write: Create charges
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
`;function _(){let[e,t]=(0,u.useState)(g),[n,s]=(0,u.useState)({error:``,schemeRows:[],operationRows:[],globalSecurity:``,summary:{schemeCount:0,securedOperations:0,openOperations:0}});(0,u.useEffect)(()=>{let t=setTimeout(()=>{s(m(e))},150);return()=>clearTimeout(t)},[e]);let l=(0,u.useMemo)(()=>[{header:`Scheme`,accessorKey:`scheme`},{header:`Type`,accessorKey:`type`},{header:`Configuration`,accessorKey:`configuration`},{header:`OAuth flows`,accessorKey:`oauthFlows`}],[]),d=(0,u.useMemo)(()=>[{header:`Path`,accessorKey:`path`},{header:`Method`,accessorKey:`method`},{header:`Operation ID`,accessorKey:`operationId`},{header:`Security`,accessorKey:`security`},{header:`From`,accessorKey:`source`}],[]),f=n.error?`Invalid OpenAPI document`:e.trim()?`${n.summary.schemeCount} scheme(s) defined`:`-`;return(0,h.jsxs)(a,{children:[(0,h.jsx)(i,{children:(0,h.jsx)(r,{name:`openapi-security-spec-input`,label:`OpenAPI 3 document (YAML or JSON)`,language:`yaml`,rows:18,value:e,onChange:e=>t(e.target.value),sample:g})}),(0,h.jsxs)(o,{children:[(0,h.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,h.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Security overview`}),(0,h.jsx)(`p`,{className:`text-2xl font-bold text-primary-600`,children:f}),!n.error&&e.trim()&&(0,h.jsxs)(`p`,{className:`text-xs text-gray-500 mt-1`,children:[n.summary.securedOperations,` secured operation(s),`,` `,n.summary.openOperations,` public`]})]}),n.error&&(0,h.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,role:`alert`,children:n.error}),!n.error&&n.globalSecurity&&(0,h.jsxs)(`p`,{className:`mb-3 text-sm text-gray-700`,children:[(0,h.jsx)(`span`,{className:`font-medium`,children:`Global security:`}),` `,n.globalSecurity]}),n.schemeRows.length>0&&(0,h.jsx)(c,{columns:l,data:n.schemeRows,className:`mb-4`}),n.operationRows.length>0&&(0,h.jsx)(c,{columns:d,data:n.operationRows})]})]})}s(_);