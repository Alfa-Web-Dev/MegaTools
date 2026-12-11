import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";var u=e(t(),1);l();var d=n(),f=`{
  "name": "John Doe",
  "age": 30,
  "email": "john.doe@example.com",
  "address": {
    "street": "123 Elm Street",
    "city": "Somewhere",
    "state": "CA",
    "zip": "90210"
  },
  "phoneNumbers": [
    {
      "type": "home",
      "number": "555-1234"
    },
    {
      "type": "work",
      "number": "555-5678"
    }
  ],
  "isActive": true,
  "registrationDate": "2024-09-04T12:34:56Z",
  "preferences": {
    "newsletter": true,
    "notifications": {
      "email": true,
      "sms": false
    }
  }
}`;s(()=>{let[e,t]=(0,u.useState)(``),[n,s]=(0,u.useState)(``);return(0,u.useEffect)(()=>{if(!e.trim())s(``);else try{let t=JSON.parse(e),n=c.dump(t);s(n)}catch{s(``)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`JSON Input`,language:`json`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your JSON here`,rows:12,sample:f,showFileUploadButton:!0})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`YAML Output`,name:`yaml-output`,value:n,readOnly:!0,language:`yaml`,rows:12})})]})});