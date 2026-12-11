import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./CheckCircleIcon-BQvhW7lF.js";import{t as i}from"./XCircleIcon-BesQxqTr.js";import{t as a}from"./Textarea-D63d2z2u.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{n as u,t as d}from"./js-yaml-Du5uMZuU.js";var f=e(t(),1);d();var p=`asyncapi: 2.6.0
info:
  title: Streetlights Service
  version: 1.0.0
  description: Manage city streetlights.
servers:
  production:
    url: mqtt://test.mosquitto.org
    protocol: mqtt
channels:
  light/measured:
    publish:
      summary: Inform about environmental lighting conditions.
      message:
        $ref: "#/components/messages/lightMeasured"
  light/dim:
    subscribe:
      message:
        $ref: "#/components/messages/turnOnOff"
components:
  messages:
    lightMeasured:
      payload:
        type: object
        properties:
          lumens:
            type: integer
    turnOnOff:
      payload:
        type: object
        properties:
          command:
            type: string
            enum: [on, off]
`,m=e=>{let t=String(e??``).trim();return t===``?null:t.startsWith(`{`)||t.startsWith(`[`)?JSON.parse(t):u.load(t)},h=e=>typeof e==`object`&&!!e&&!Array.isArray(e),g=e=>{if(!h(e))return 0;let t=0;return[`publish`,`subscribe`,`send`,`receive`].forEach(n=>{let r=e[n];h(r)&&(t+=1)}),t},_=e=>{let t=String(e?.asyncapi??``),n=e?.info?.title??``,r=e?.info?.version??``,i=h(e?.servers)?Object.keys(e.servers):[],a=h(e?.channels)?Object.keys(e.channels):[];return{version:t,infoTitle:n,infoVersion:r,servers:i,channels:a,operations:h(e?.operations)?Object.keys(e.operations):[],messages:h(e?.components?.messages)?Object.keys(e.components.messages):[],channelOperationCount:a.reduce((t,n)=>t+g(e.channels[n]),0)}},v=e=>{let t=[];if(!h(e))return{valid:!1,errors:[`Document must be a JSON or YAML object.`],summary:null};e.asyncapi?/^\d+\.\d+\.\d+$/.test(String(e.asyncapi))||t.push(`asyncapi version should look like 2.6.0 or 3.0.0`):t.push(`Missing required top-level field: asyncapi`),h(e.info)?(e.info.title||t.push(`info.title is required`),e.info.version||t.push(`info.version is required`)):t.push(`Missing required object: info`);let n=h(e.channels)&&Object.keys(e.channels).length>0,r=h(e.operations)&&Object.keys(e.operations).length>0;!n&&!r&&t.push(`Define at least one channel (AsyncAPI 2.x) or operation (AsyncAPI 3.x).`),n&&Object.entries(e.channels).forEach(([e,n])=>{h(n)?g(n)===0&&t.push(`Channel "${e}" has no publish/subscribe (or send/receive) operation.`):t.push(`Channel "${e}" must be an object.`)});let i=_(e);return{valid:t.length===0,errors:t,summary:i}},y=e=>{try{let t=m(e);return t===null?{valid:null,errors:[],summary:null,parseError:null}:{...v(t),parseError:null}}catch(e){return{valid:!1,errors:[],summary:null,parseError:e instanceof Error?e.message:`Unable to parse document.`}}},b=n(),x=400,S=({label:e,value:t})=>(0,b.jsxs)(`div`,{className:`rounded-lg bg-gray-50 p-3`,children:[(0,b.jsx)(`p`,{className:`text-xs text-gray-500`,children:e}),(0,b.jsx)(`p`,{className:`mt-0.5 truncate text-lg font-semibold text-gray-800`,children:t})]});function C(){let[e,t]=(0,f.useState)(p),[n,l]=(0,f.useState)({state:`validating`});(0,f.useEffect)(()=>{if(e.trim()===``){l({state:`empty`});return}let t=setTimeout(()=>{let t=y(e);t.valid===null?l({state:`empty`}):t.parseError?l({state:`invalid`,errors:[t.parseError],summary:null}):l({state:t.valid?`valid`:`invalid`,errors:t.errors,summary:t.summary})},x);return()=>clearTimeout(t)},[e]);let u=n.state===`valid`,d=(0,f.useMemo)(()=>{switch(n.state){case`valid`:return`Valid AsyncAPI ${n.summary?.version??``}`.trim();case`invalid`:return`Invalid AsyncAPI document`;case`empty`:return`Paste a document to validate`;default:return`Validating...`}},[n]);return(0,b.jsxs)(s,{children:[(0,b.jsx)(o,{children:(0,b.jsx)(a,{name:`asyncapi-validator-input`,label:`AsyncAPI specification (JSON or YAML)`,value:e,onChange:e=>t(e.target.value),rows:24,language:`yaml`,sample:p,showFileUploadButton:!1})}),(0,b.jsx)(c,{children:(0,b.jsxs)(`div`,{className:`space-y-4`,children:[(0,b.jsx)(`div`,{className:`rounded-lg p-4 ${u?`bg-green-50`:n.state===`invalid`?`bg-red-50`:`bg-blue-50`}`,"data-testid":`validation-result`,children:(0,b.jsxs)(`div`,{className:`flex items-center justify-center gap-2`,children:[u?(0,b.jsx)(r,{className:`h-6 w-6 text-green-600`}):n.state===`invalid`?(0,b.jsx)(i,{className:`h-6 w-6 text-red-600`}):null,(0,b.jsx)(`p`,{className:`text-lg font-bold ${u?`text-green-700`:n.state===`invalid`?`text-red-700`:`text-primary-600`}`,children:d})]})}),n.state===`invalid`&&n.errors?.length>0&&(0,b.jsx)(`ul`,{className:`list-disc pl-5 text-sm text-red-700 space-y-1`,children:n.errors.map(e=>(0,b.jsx)(`li`,{children:e},e))}),n.summary&&(0,b.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,b.jsx)(S,{label:`Title`,value:n.summary.infoTitle||`-`}),(0,b.jsx)(S,{label:`API version`,value:n.summary.infoVersion||`-`}),(0,b.jsx)(S,{label:`Servers`,value:n.summary.servers.length}),(0,b.jsx)(S,{label:`Channels`,value:n.summary.channels.length}),(0,b.jsx)(S,{label:`Operations (v3)`,value:n.summary.operations.length}),(0,b.jsx)(S,{label:`Messages`,value:n.summary.messages.length})]})]})})]})}l(C);