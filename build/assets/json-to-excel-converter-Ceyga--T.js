import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,r as l}from"./xlsx-C1lBUHZl.js";var u=e(t(),1),d=n();s(()=>{let[e,t]=(0,u.useState)(``),[n,s]=(0,u.useState)(`converted_data.xlsx`),[f,p]=(0,u.useState)(!1);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600`,children:`Note: Only one level of JSON will be converted. Nested objects and arrays will be stringified.`}),(0,d.jsx)(i,{name:`json-input`,language:`json`,label:`JSON Input`,value:e,showDownloadButton:!1,showCopyButton:!1,onChange:e=>t(e.target.value),placeholder:`Paste your JSON data here...`,sample:`[
    {
        "id": 1,
        "username": "johndoe",
        "email": "johndoe@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "dateOfBirth": "1990-01-01",
        "gender": "male",
        "phoneNumber": "+1234567890",
        "address": "123 Main St, Anytown, USA",
        "isActive": true,
        "createdAt": "2024-01-01T12:00:00Z",
        "updatedAt": "2024-01-01T12:00:00Z"
    },
    {
        "id": 2,
        "username": "janedoe",
        "email": "janedoe@example.com",
        "firstName": "Jane",
        "lastName": "Doe",
        "dateOfBirth": "1992-02-15",
        "gender": "female",
        "phoneNumber": "+0987654321",
        "address": "456 Elm St, Othertown, USA",
        "isActive": true,
        "createdAt": "2024-02-01T12:00:00Z",
        "updatedAt": "2024-02-01T12:00:00Z"
    },
    {
        "id": 3,
        "username": "bobsmith",
        "email": "bobsmith@example.com",
        "firstName": "Bob",
        "lastName": "Smith",
        "dateOfBirth": "1985-03-20",
        "gender": "male",
        "phoneNumber": "+1122334455",
        "address": "789 Oak St, Newtown, USA",
        "isActive": false,
        "createdAt": "2024-03-01T12:00:00Z",
        "updatedAt": "2024-03-01T12:00:00Z"
    },
    {
        "id": 4,
        "username": "alicejohnson",
        "email": "alicejohnson@example.com",
        "firstName": "Alice",
        "lastName": "Johnson",
        "dateOfBirth": "1995-04-10",
        "gender": "female",
        "phoneNumber": "+2233445566",
        "address": "101 Pine St, Sometown, USA",
        "isActive": true,
        "createdAt": "2024-04-01T12:00:00Z",
        "updatedAt": "2024-04-01T12:00:00Z"
    },
    {
        "id": 5,
        "username": "michaelbrown",
        "email": "michaelbrown@example.com",
        "firstName": "Michael",
        "lastName": "Brown",
        "dateOfBirth": "1988-05-25",
        "gender": "male",
        "phoneNumber": "+3344556677",
        "address": "202 Maple St, Yourtown, USA",
        "isActive": false,
        "createdAt": "2024-05-01T12:00:00Z",
        "updatedAt": "2024-05-01T12:00:00Z"
    }
]
`}),(0,d.jsx)(o,{label:`Output File Name`,value:n,onChange:e=>s(e.target.value)}),(0,d.jsx)(a,{onClick:()=>{try{let t=JSON.parse(e),i;if(Array.isArray(t))i=c.json_to_sheet(t,{header:f?Object.keys(t[0]):void 0});else if(typeof t==`object`)i=c.json_to_sheet([t],{header:f?Object.keys(t):void 0});else throw Error(`Invalid JSON structure. Please provide an object or an array of objects.`);let a=c.book_new();c.book_append_sheet(a,i,`Sheet1`),l(a,n),r.success(`JSON successfully converted to Excel!`)}catch(e){r.error(`Error converting JSON to Excel: `+e.message)}},children:`Convert and download Excel`})]})});