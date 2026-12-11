import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowDownTrayIcon-lg8-mCbk.js";import{t as a}from"./PrinterIcon-4MLzrH81.js";import{t as o}from"./Textarea-D63d2z2u.js";import{t as s}from"./Button-DIFakc1b.js";import{t as c}from"./Input-Dr9wXVXA.js";import{t as l}from"./Select-XOYaq_7P.js";import{n as u,r as d,t as f}from"./Right-BAFGYpFE.js";import{t as p}from"./RenderTool-CqGg35qI.js";var m=e(t(),1),h=n(),g=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),_=[{value:`classic`,label:`Classic Band`},{value:`modern`,label:`Modern Split`},{value:`minimal`,label:`Minimal Line`},{value:`executive`,label:`Executive Centered`},{value:`sidebar`,label:`Sidebar Accent`},{value:`banner`,label:`Bold Banner`},{value:`footer-strip`,label:`Footer Strip`},{value:`framed`,label:`Framed`}],v=e=>g(e).split(`
`).filter(e=>e.trim()!==``).join(`<br>`),y=({phone:e,email:t,website:n})=>[e,t,n].filter(e=>String(e).trim()!==``).map(e=>g(e)).join(` &nbsp;&#183;&nbsp; `),b=e=>`
    * { box-sizing: border-box; }
    body {
        margin: 0;
        background: #f1f5f9;
        font-family: "Helvetica Neue", Arial, sans-serif;
        color: #1e293b;
    }
    .sheet {
        position: relative;
        background: #ffffff;
        width: 100%;
        max-width: 820px;
        margin: 0 auto;
        min-height: 1040px;
        display: flex;
        flex-direction: column;
    }
    .logo {
        max-height: 72px;
        max-width: 200px;
        object-fit: contain;
    }
    .name {
        font-size: 30px;
        font-weight: 700;
        letter-spacing: 0.5px;
        color: ${e};
        line-height: 1.15;
    }
    .tagline {
        font-size: 12px;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #64748b;
        margin-top: 8px;
    }
    .body-area { flex: 1; }
    footer {
        font-size: 12px;
        color: #475569;
        line-height: 1.6;
    }
    @media print {
        body { background: #ffffff; }
        .sheet { max-width: none; min-height: 100vh; }
    }
`,x={classic:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,primaryColor:a,secondaryColor:o})=>({css:`
            .sheet { padding: 0 56px 48px; }
            .band { height: 10px; background: ${o}; margin: 0 -56px; }
            header {
                display: flex;
                align-items: center;
                gap: 24px;
                padding: 40px 0 24px;
            }
            .divider { height: 3px; background: ${a}; }
            .body-area { min-height: 440px; }
            footer {
                border-top: 1px solid #e2e8f0;
                padding-top: 16px;
                display: flex;
                justify-content: space-between;
                gap: 24px;
            }
            .contact { text-align: right; }
            @media print {
                .sheet { padding: 0 40px 32px; }
                .band { margin: 0 -40px; }
            }
        `,body:`
        <div class="sheet">
            <div class="band"></div>
            <header>
                ${e}
                <div class="identity">
                    <div class="name">${t}</div>
                    ${n}
                </div>
            </header>
            <div class="divider"></div>
            <main class="body-area"></main>
            <footer>
                <div class="address">${r}</div>
                <div class="contact">${i}</div>
            </footer>
        </div>`}),modern:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,websiteHtml:a,primaryColor:o,secondaryColor:s})=>({css:`
            .sheet { padding: 0 0 40px; }
            .split { display: flex; }
            .split-main {
                flex: 1.25;
                background: ${o};
                padding: 40px 32px 36px 56px;
            }
            .split-main .name { color: #ffffff; }
            .split-main .tagline { color: rgba(255, 255, 255, 0.82); }
            .split-side {
                flex: 1;
                background: #f8fafc;
                padding: 40px 56px 36px 32px;
                font-size: 12px;
                line-height: 1.7;
                color: #475569;
            }
            .split-side .contact { margin-top: 10px; color: #334155; }
            .stripe { height: 6px; background: ${s}; }
            .body-area { min-height: 420px; }
            footer {
                display: flex;
                justify-content: center;
                padding-top: 18px;
                color: #94a3b8;
                font-size: 11px;
                letter-spacing: 1px;
            }
            @media print { .sheet { padding: 0 0 32px; } }
        `,body:`
        <div class="sheet">
            <div class="split">
                <div class="split-main">
                    ${e}
                    <div class="name">${t}</div>
                    ${n}
                </div>
                <div class="split-side">
                    <div class="address">${r}</div>
                    <div class="contact">${i}</div>
                </div>
            </div>
            <div class="stripe"></div>
            <main class="body-area"></main>
            <footer>${a}</footer>
        </div>`}),minimal:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,secondaryColor:a})=>({css:`
            .sheet { padding: 56px 64px 48px; }
            .min-head { text-align: center; }
            .min-head .logo { max-height: 48px; margin-bottom: 18px; }
            .min-head .name {
                font-size: 26px;
                letter-spacing: 3px;
                text-transform: uppercase;
                color: #0f172a;
            }
            .min-rule {
                height: 1px;
                background: ${a};
                width: 120px;
                margin: 28px auto 0;
            }
            .body-area { min-height: 440px; }
            footer { text-align: center; color: #94a3b8; font-size: 11px; line-height: 1.9; }
            footer .contact { color: #64748b; }
            @media print { .sheet { padding: 48px 56px 40px; } }
        `,body:`
        <div class="sheet">
            <header class="min-head">
                ${e}
                <div class="name">${t}</div>
                ${n}
            </header>
            <div class="min-rule"></div>
            <main class="body-area"></main>
            <footer>
                <div class="address">${r}</div>
                <div class="contact">${i}</div>
            </footer>
        </div>`}),executive:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,primaryColor:a,secondaryColor:o})=>({css:`
            .sheet { padding: 56px 64px 48px; }
            .exec-head { text-align: center; }
            .exec-head .logo { max-height: 64px; margin-bottom: 20px; }
            .exec-head .name { font-size: 28px; letter-spacing: 1px; }
            .exec-rules { margin: 22px 0 16px; }
            .exec-rules .rule-thick { height: 3px; background: ${a}; }
            .exec-rules .rule-thin { height: 1px; background: ${o}; margin-top: 3px; }
            .exec-contact { font-size: 12px; color: #475569; line-height: 1.7; }
            .exec-contact .contact { margin-top: 6px; color: #334155; }
            .body-area { min-height: 460px; }
            @media print { .sheet { padding: 48px 56px 40px; } }
        `,body:`
        <div class="sheet">
            <header class="exec-head">
                ${e}
                <div class="name">${t}</div>
                ${n}
                <div class="exec-rules">
                    <div class="rule-thick"></div>
                    <div class="rule-thin"></div>
                </div>
                <div class="exec-contact">
                    <div class="address">${r}</div>
                    <div class="contact">${i}</div>
                </div>
            </header>
            <main class="body-area"></main>
        </div>`}),sidebar:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,primaryColor:a,secondaryColor:o})=>({css:`
            .sheet { padding-left: 18px; }
            .side-bar {
                position: absolute;
                top: 0;
                bottom: 0;
                left: 0;
                width: 14px;
                background: ${a};
            }
            .side-inner {
                flex: 1;
                display: flex;
                flex-direction: column;
                padding: 40px 56px 48px 34px;
            }
            header {
                display: flex;
                align-items: center;
                gap: 24px;
                padding-bottom: 24px;
            }
            .divider { height: 3px; background: ${o}; }
            .body-area { min-height: 440px; }
            footer {
                border-top: 1px solid #e2e8f0;
                padding-top: 16px;
                display: flex;
                justify-content: space-between;
                gap: 24px;
            }
            .contact { text-align: right; }
            @media print { .sheet { padding-left: 18px; } }
        `,body:`
        <div class="sheet">
            <div class="side-bar"></div>
            <div class="side-inner">
                <header>
                    ${e}
                    <div class="identity">
                        <div class="name">${t}</div>
                        ${n}
                    </div>
                </header>
                <div class="divider"></div>
                <main class="body-area"></main>
                <footer>
                    <div class="address">${r}</div>
                    <div class="contact">${i}</div>
                </footer>
            </div>
        </div>`}),banner:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,primaryColor:a,secondaryColor:o})=>({css:`
            .sheet { padding: 0 0 44px; }
            .banner {
                background: ${a};
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 24px;
                padding: 40px 56px 36px;
            }
            .banner .name { color: #ffffff; font-size: 32px; }
            .banner .tagline { color: rgba(255, 255, 255, 0.85); }
            .banner .logo { max-height: 64px; }
            .stripe { height: 8px; background: ${o}; }
            .body-area { min-height: 440px; }
            footer {
                margin: 18px 56px 0;
                padding-top: 18px;
                border-top: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                gap: 24px;
            }
            .contact { text-align: right; }
            @media print { .sheet { padding: 0 0 28px; } }
        `,body:`
        <div class="sheet">
            <div class="banner">
                <div class="banner-identity">
                    <div class="name">${t}</div>
                    ${n}
                </div>
                ${e}
            </div>
            <div class="stripe"></div>
            <main class="body-area"></main>
            <footer>
                <div class="address">${r}</div>
                <div class="contact">${i}</div>
            </footer>
        </div>`}),"footer-strip":({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,primaryColor:a,secondaryColor:o})=>({css:`
            .sheet { padding: 0; }
            header {
                display: flex;
                align-items: center;
                gap: 24px;
                padding: 40px 56px 24px;
            }
            .divider { height: 3px; background: ${o}; }
            .body-area { min-height: 480px; }
            .strip-footer {
                background: ${a};
                color: #ffffff;
                display: flex;
                justify-content: space-between;
                gap: 24px;
                padding: 20px 56px;
                font-size: 12px;
                line-height: 1.6;
            }
            .strip-footer .contact { text-align: right; }
            @media print { .strip-footer { padding: 20px 40px; } }
        `,body:`
        <div class="sheet">
            <header>
                ${e}
                <div class="identity">
                    <div class="name">${t}</div>
                    ${n}
                </div>
            </header>
            <div class="divider"></div>
            <main class="body-area"></main>
            <footer class="strip-footer">
                <div class="address">${r}</div>
                <div class="contact">${i}</div>
            </footer>
        </div>`}),framed:({logoHtml:e,nameHtml:t,taglineHtml:n,addressHtml:r,contactHtml:i,primaryColor:a,secondaryColor:o})=>({css:`
            .sheet { padding: 26px; }
            .frame {
                flex: 1;
                display: flex;
                flex-direction: column;
                border: 2px solid ${a};
                padding: 44px 48px 36px;
                position: relative;
            }
            .frame::after {
                content: "";
                position: absolute;
                top: 6px;
                right: 6px;
                bottom: 6px;
                left: 6px;
                border: 1px solid ${o};
                pointer-events: none;
            }
            .frame-head { text-align: center; }
            .frame-head .logo { max-height: 60px; margin-bottom: 16px; }
            .frame-head .name { font-size: 28px; letter-spacing: 1px; }
            .divider { height: 2px; background: ${a}; width: 160px; margin: 20px auto 0; }
            .body-area { min-height: 430px; }
            footer { text-align: center; color: #64748b; font-size: 11px; line-height: 1.8; }
            footer .contact { margin-top: 4px; color: #475569; }
            @media print { .sheet { padding: 20px; } }
        `,body:`
        <div class="sheet">
            <div class="frame">
                <header class="frame-head">
                    ${e}
                    <div class="name">${t}</div>
                    ${n}
                </header>
                <div class="divider"></div>
                <main class="body-area"></main>
                <footer>
                    <div class="address">${r}</div>
                    <div class="contact">${i}</div>
                </footer>
            </div>
        </div>`})},S=({style:e=`classic`,companyName:t,tagline:n,address:r,phone:i,email:a,website:o,logoDataUrl:s,primaryColor:c,secondaryColor:l})=>{let u=s?`<img class="logo" src="${s}" alt="Company logo">`:``,d=String(n).trim()?`<div class="tagline">${g(n)}</div>`:``,{css:f,body:p}=(x[e]??x.classic)({logoHtml:u,nameHtml:g(t)||`Your Company Name`,taglineHtml:d,addressHtml:v(r),contactHtml:y({phone:i,email:a,website:o}),websiteHtml:g(o),primaryColor:c,secondaryColor:l});return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${g(t)||`Letterhead`}</title>
<style>
${b(c)}
${f}
</style>
</head>
<body>
${p}
</body>
</html>`};p(()=>{let[e,t]=(0,m.useState)(`classic`),[n,p]=(0,m.useState)(`Northwind Analytics`),[g,v]=(0,m.useState)(`Data that moves decisions`),[y,b]=(0,m.useState)(`482 Harbor Lane, Suite 210
Portland, OR 97205`),[x,C]=(0,m.useState)(`(503) 555-0142`),[w,T]=(0,m.useState)(`hello@northwind.example`),[E,D]=(0,m.useState)(`northwind.example`),[O,k]=(0,m.useState)(``),[A,j]=(0,m.useState)(``),[M,N]=(0,m.useState)(`#1d4ed8`),[P,F]=(0,m.useState)(`#f59e0b`),I=(0,m.useMemo)(()=>S({style:e,companyName:n,tagline:g,address:y,phone:x,email:w,website:E,logoDataUrl:O,primaryColor:M,secondaryColor:P}),[e,n,g,y,x,w,E,O,M,P]);return(0,h.jsxs)(d,{children:[(0,h.jsx)(u,{children:(0,h.jsxs)(`div`,{className:`space-y-4`,children:[(0,h.jsx)(l,{id:`letterhead-style`,label:`Style`,value:e,onChange:e=>t(e.target.value),options:_}),(0,h.jsx)(c,{id:`letterhead-company-name`,label:`Company Name`,value:n,onChange:e=>p(e.target.value)}),(0,h.jsx)(c,{id:`letterhead-tagline`,label:`Tagline`,value:g,onChange:e=>v(e.target.value),placeholder:`Optional`}),(0,h.jsx)(o,{id:`letterhead-address`,label:`Address`,value:y,onChange:e=>b(e.target.value),rows:3}),(0,h.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2`,children:[(0,h.jsx)(c,{id:`letterhead-phone`,label:`Phone`,type:`tel`,value:x,onChange:e=>C(e.target.value)}),(0,h.jsx)(c,{id:`letterhead-email`,label:`Email`,type:`email`,value:w,onChange:e=>T(e.target.value)})]}),(0,h.jsx)(c,{id:`letterhead-website`,label:`Website`,value:E,onChange:e=>D(e.target.value)}),(0,h.jsx)(c,{id:`letterhead-logo`,label:`Logo`,type:`file`,accept:`image/*`,onChange:e=>{let t=e.target.files[0];if(!t)return;if(!t.type.startsWith(`image/`)){r.error(`Please select an image file`);return}if(t.size>5242880){r.error(`Logo should be smaller than 5MB`);return}let n=new FileReader;n.onload=()=>{k(String(n.result)),j(t.name)},n.readAsDataURL(t)}}),A&&(0,h.jsxs)(`p`,{className:`text-xs text-gray-500`,children:[`Logo selected: `,A]}),(0,h.jsxs)(`div`,{className:`grid grid-cols-2 gap-4`,children:[(0,h.jsxs)(`div`,{className:`flex flex-col`,children:[(0,h.jsx)(`label`,{htmlFor:`letterhead-primary-color`,className:`text-xs font-semibold text-gray-600 mb-1`,children:`Primary Color`}),(0,h.jsxs)(`div`,{className:`flex gap-2 items-center`,children:[(0,h.jsx)(`input`,{id:`letterhead-primary-color`,type:`color`,value:M,onChange:e=>N(e.target.value),className:`w-8 h-8 border border-gray-300 rounded cursor-pointer`}),(0,h.jsx)(`span`,{className:`text-xs uppercase text-gray-700 font-mono`,children:M})]})]}),(0,h.jsxs)(`div`,{className:`flex flex-col`,children:[(0,h.jsx)(`label`,{htmlFor:`letterhead-secondary-color`,className:`text-xs font-semibold text-gray-600 mb-1`,children:`Secondary Color`}),(0,h.jsxs)(`div`,{className:`flex gap-2 items-center`,children:[(0,h.jsx)(`input`,{id:`letterhead-secondary-color`,type:`color`,value:P,onChange:e=>F(e.target.value),className:`w-8 h-8 border border-gray-300 rounded cursor-pointer`}),(0,h.jsx)(`span`,{className:`text-xs uppercase text-gray-700 font-mono`,children:P})]})]})]})]})}),(0,h.jsxs)(f,{children:[(0,h.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2 mb-4`,children:[(0,h.jsx)(s,{type:`button`,variant:`primary`,icon:a,onClick:()=>{let e=document.createElement(`iframe`);e.style.position=`fixed`,e.style.right=`0`,e.style.bottom=`0`,e.style.width=`0`,e.style.height=`0`,e.style.border=`0`,document.body.appendChild(e);let t=e.contentWindow.document;t.open(),t.write(I),t.close(),e.contentWindow.focus(),e.contentWindow.print(),setTimeout(()=>{document.body.removeChild(e)},1e3)},fullWidth:!0,children:`Print Letterhead`}),(0,h.jsx)(s,{type:`button`,variant:`outline`,icon:i,onClick:()=>{let e=new Blob([I],{type:`text/html`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`letterhead.html`,n.click(),URL.revokeObjectURL(t)},fullWidth:!0,children:`Download HTML`})]}),(0,h.jsx)(`iframe`,{title:`Letterhead preview`,srcDoc:I,className:`w-full bg-white rounded-lg border border-gray-200`,style:{height:`620px`}})]})]})});