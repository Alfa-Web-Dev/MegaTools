import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowDownTrayIcon-lg8-mCbk.js";import{t as a}from"./ClipboardDocumentCheckIcon-ChJrCK4F.js";import{t as o}from"./PrinterIcon-4MLzrH81.js";import{t as s}from"./Textarea-D63d2z2u.js";import{t as c}from"./Button-DIFakc1b.js";import{t as l}from"./Input-Dr9wXVXA.js";import{t as u}from"./Select-XOYaq_7P.js";import{n as d,r as f,t as p}from"./Right-BAFGYpFE.js";import{t as m}from"./RenderTool-CqGg35qI.js";var h=e(t(),1),g=n(),_=[{value:`unilateral`,label:`Unilateral (One-way)`},{value:`mutual`,label:`Mutual (Two-way)`}],v=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],y=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),b=()=>{let e=new Date,t=String(e.getMonth()+1).padStart(2,`0`),n=String(e.getDate()).padStart(2,`0`);return`${e.getFullYear()}-${t}-${n}`},x=e=>{let t=String(e??``).split(`-`);if(t.length!==3)return String(e??``);let[n,r,i]=t.map(Number);return!Number.isInteger(n)||!Number.isInteger(r)||!Number.isInteger(i)||r<1||r>12||i<1||i>31?String(e??``):`${v[r-1]} ${i}, ${n}`},S=e=>{let t=parseInt(e,10);return!Number.isFinite(t)||t<1?3:Math.min(25,t)},C=({ndaType:e=`unilateral`,disclosingParty:t=``,receivingParty:n=``,effectiveDate:r=``,durationYears:i=3,disclosureDescription:a=``,purpose:o=``,governingLaw:s=``}={})=>{let c=e===`mutual`,l=String(t).trim()||`The First Party`,u=String(n).trim()||`The Second Party`,d=x(r)||`the effective date`,f=S(i),p=f===1?`year`:`years`,m=String(s).trim()||`the State of Delaware, United States`,h=String(a).trim()||`business plans, financial information, customer lists, technical data, and other non-public information`,g=String(o).trim()||`evaluating a potential business relationship between the parties`;return{isMutual:c,title:c?`Mutual Non-Disclosure Agreement`:`Non-Disclosure Agreement`,intro:c?`This Mutual Non-Disclosure Agreement (this "Agreement") is entered into as of ${d} (the "Effective Date") by and between ${l} and ${u} (each a "Party" and together the "Parties"). Each Party may disclose Confidential Information to the other, and each Party may receive Confidential Information from the other.`:`This Non-Disclosure Agreement (this "Agreement") is entered into as of ${d} (the "Effective Date") by and between ${l} (the "Disclosing Party") and ${u} (the "Receiving Party").`,effectiveDisplay:d,sections:[{heading:`Purpose`,paragraphs:[c?`The Parties wish to explore ${g}. Each Party may disclose Confidential Information to the other solely for that purpose, and each Party shall use the Confidential Information it receives only for that purpose.`:`The Disclosing Party may disclose Confidential Information to the Receiving Party solely for the purpose of ${g}. The Receiving Party shall use the Confidential Information only for that purpose.`]},{heading:`Confidential Information`,paragraphs:[c?`"Confidential Information" means all non-public information disclosed by one Party to the other, whether orally, in writing, electronically, or by inspection of tangible objects, including ${h}. Confidential Information also includes the existence and terms of this Agreement.`:`"Confidential Information" means all non-public information disclosed by the Disclosing Party to the Receiving Party, whether orally, in writing, electronically, or by inspection of tangible objects, including ${h}. Confidential Information also includes the existence and terms of this Agreement.`]},{heading:`Obligations of the Receiving Party`,paragraphs:[c?`Each Party receiving Confidential Information (in that capacity, the Receiving Party) shall:`:`The Receiving Party shall:`,`(a) hold the Confidential Information in strict confidence and protect it with at least the same degree of care used for its own confidential information, and in no event with less than reasonable care;`,`(b) use the Confidential Information solely for the Purpose described above;`,`(c) not disclose the Confidential Information to any third party without the prior written consent of the disclosing Party;`,`(d) limit access to employees, officers, professional advisors, and contractors who need the Confidential Information for the Purpose and who are bound by confidentiality obligations at least as protective as this Agreement;`,`(e) not copy or reproduce the Confidential Information except as reasonably required for the Purpose; and`,`(f) promptly notify the disclosing Party upon discovering any unauthorized use or disclosure of the Confidential Information.`]},{heading:`Exclusions`,paragraphs:[`Confidential Information does not include information that: (a) is or becomes publicly available through no fault of the Receiving Party; (b) was rightfully known to the Receiving Party before disclosure without any duty of confidentiality; (c) is rightfully obtained from a third party without restriction on disclosure; or (d) is independently developed by the Receiving Party without use of or reference to the Confidential Information.`,`Disclosure compelled by law or court order is permitted if the Receiving Party gives the disclosing Party prompt written notice and reasonable assistance to seek protective treatment of the information.`]},{heading:`Term and Survival`,paragraphs:[`The confidentiality obligations in this Agreement continue for ${f} ${p} after the Effective Date. Obligations with respect to trade secrets continue for as long as the information remains a trade secret under applicable law.`]},{heading:`Return or Destruction of Materials`,paragraphs:[`Upon written request, the Receiving Party shall return or destroy all materials containing Confidential Information within ten (10) business days and confirm compliance in writing. The Receiving Party may retain copies required by law or by a bona fide document retention policy, and those retained copies remain subject to this Agreement.`]},{heading:`No License or Warranty`,paragraphs:[`Nothing in this Agreement grants the Receiving Party any right, title, interest, or license in or to the disclosing Party's intellectual property. All Confidential Information is provided as is, without any warranty of accuracy or completeness.`]},{heading:`No Further Obligation`,paragraphs:[`Nothing in this Agreement obligates either Party to disclose any particular information, to enter into any further agreement, or to proceed with any transaction.`]},{heading:`Remedies`,paragraphs:[`The Parties agree that a breach of this Agreement may cause irreparable harm for which monetary damages are inadequate. The non-breaching Party is entitled to seek injunctive relief and other equitable remedies in addition to all other remedies available at law or in equity.`]},{heading:`Governing Law and Venue`,paragraphs:[`This Agreement is governed by the laws of ${m}, without regard to its conflict of laws principles. The Parties submit to the exclusive venue of the courts located in ${m} for any dispute arising out of or relating to this Agreement.`]},{heading:`Entire Agreement`,paragraphs:[`This Agreement is the entire agreement between the Parties regarding its subject matter and supersedes all prior or contemporaneous discussions and agreements, whether written or oral. Any amendment must be in writing and signed by both Parties.`]},{heading:`Severability`,paragraphs:[`If any provision of this Agreement is found unenforceable, that provision will be limited or severed to the minimum extent necessary, and the remaining provisions remain in full force and effect.`]},{heading:`Counterparts`,paragraphs:[`This Agreement may be executed in counterparts, including by electronic signature, each of which is deemed an original and all of which together constitute one instrument.`]}],signatureParties:[c?`Party: ${l}`:`Disclosing Party: ${l}`,c?`Party: ${u}`:`Receiving Party: ${u}`]}},w=e=>{let t=e.sections.map((e,t)=>`${t+1}. ${e.heading.toUpperCase()}\n\n${e.paragraphs.map(e=>`   ${e}`).join(`

`)}`).join(`

`),n=e.signatureParties.map(e=>`${e}\n\nSignature: ______________________________\nName: ___________________________________\nTitle: __________________________________\nDate: ___________________________________`).join(`


`);return`${e.title.toUpperCase()}\n\n${e.intro}\n\n${t}\n\nIN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date first written above.\n\n\n${n}\n`},T=e=>{let t=e.sections.map((e,t)=>{let n=/^\([a-z]\)/.test(e.paragraphs[0]),r=n?``:`<p>${y(e.paragraphs[0])}</p>`,i=n?e.paragraphs:e.paragraphs.slice(1),a=i.some(e=>/^\([a-z]\)/.test(e))?`<ol class="lettered-list">${i.filter(e=>/^\([a-z]\)/.test(e)).map(e=>`<li>${y(e.replace(/^\([a-z]\)\s*/,``))}</li>`).join(``)}</ol>`:i.map(e=>`<p>${y(e)}</p>`).join(``);return`<section>
                <h2>${t+1}. ${y(e.heading)}</h2>
                ${r}
                ${a}
            </section>`}).join(``),n=e.signatureParties.map(e=>`<div class="signature-block">
                <p class="signature-party">${y(e)}</p>
                <p class="signature-line">Signature</p>
                <p class="signature-line">Name</p>
                <p class="signature-line">Title</p>
                <p class="signature-line">Date</p>
            </div>`).join(``);return`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${y(e.title)}</title>
<style>
    * { box-sizing: border-box; }
    body {
        margin: 0;
        background: #f1f5f9;
        font-family: Georgia, "Times New Roman", serif;
        color: #111827;
    }
    .nda-page {
        background: #ffffff;
        max-width: 820px;
        margin: 0 auto;
        padding: 64px 72px 56px;
        line-height: 1.7;
    }
    h1 {
        font-size: 21px;
        letter-spacing: 3px;
        text-align: center;
        text-transform: uppercase;
        margin: 0 0 8px;
    }
    .agreement-date {
        text-align: center;
        font-size: 12px;
        letter-spacing: 1px;
        text-transform: uppercase;
        color: #6b7280;
        margin: 0 0 36px;
    }
    .intro { text-align: justify; }
    section { margin-top: 26px; }
    h2 {
        font-size: 14px;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        margin: 0 0 8px;
    }
    p { margin: 0 0 12px; text-align: justify; }
    .lettered-list {
        margin: 0 0 12px 0;
        padding-left: 26px;
    }
    .lettered-list li { margin-bottom: 8px; text-align: justify; }
    .execution { margin-top: 36px; }
    .signature-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        margin-top: 20px;
    }
    .signature-party {
        font-weight: bold;
        margin: 0 0 34px;
    }
    .signature-line {
        border-bottom: 1px solid #9ca3af;
        margin: 0 0 26px;
        padding-bottom: 2px;
        font-size: 11px;
        color: #6b7280;
    }
    @media print {
        body { background: #ffffff; }
        .nda-page { max-width: none; padding: 0; }
    }
</style>
</head>
<body>
<div class="nda-page">
    <h1>${y(e.title)}</h1>
    <p class="agreement-date">Effective as of ${y(e.effectiveDisplay)}</p>
    <p class="intro">${y(e.intro)}</p>
    ${t}
    <section class="execution">
        <p>IN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date first written above.</p>
        <div class="signature-grid">${n}</div>
    </section>
</div>
</body>
</html>`};m(()=>{let[e,t]=(0,h.useState)(`unilateral`),[n,m]=(0,h.useState)(`Brightline Robotics, Inc.`),[v,y]=(0,h.useState)(`Calder & Finch Manufacturing LLC`),[x,S]=(0,h.useState)(b()),[E,D]=(0,h.useState)(3),[O,k]=(0,h.useState)(`product designs, engineering drawings, pricing, supplier terms, customer lists, and financial information`),[A,j]=(0,h.useState)(`evaluating a potential manufacturing partnership between the parties`),[M,N]=(0,h.useState)(`the State of Delaware, United States`),[P,F]=(0,h.useState)(!1),I=e===`mutual`,L=(0,h.useMemo)(()=>C({ndaType:e,disclosingParty:n,receivingParty:v,effectiveDate:x,durationYears:E,disclosureDescription:O,purpose:A,governingLaw:M}),[e,n,v,x,E,O,A,M]),R=(0,h.useMemo)(()=>T(L),[L]);return(0,g.jsxs)(f,{children:[(0,g.jsx)(d,{children:(0,g.jsxs)(`div`,{className:`space-y-4`,children:[(0,g.jsx)(u,{id:`nda-type`,label:`NDA Type`,value:e,onChange:e=>t(e.target.value),options:_}),(0,g.jsx)(l,{id:`nda-disclosing-party`,label:I?`First Party`:`Disclosing Party`,value:n,onChange:e=>m(e.target.value),placeholder:`Company or individual name`}),(0,g.jsx)(l,{id:`nda-receiving-party`,label:I?`Second Party`:`Receiving Party`,value:v,onChange:e=>y(e.target.value),placeholder:`Company or individual name`}),(0,g.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 sm:grid-cols-2`,children:[(0,g.jsx)(l,{id:`nda-effective-date`,label:`Effective Date`,type:`date`,value:x,onChange:e=>S(e.target.value)}),(0,g.jsx)(l,{id:`nda-duration`,label:`Duration`,type:`number`,min:1,max:25,suffix:`years`,value:E,onChange:e=>D(parseInt(e.target.value,10)||1)})]}),(0,g.jsx)(s,{id:`nda-description`,label:`Description of Confidential Information`,value:O,onChange:e=>k(e.target.value),rows:3,sample:`source code, algorithms, product roadmaps, pricing models, and unpublished financial information`}),(0,g.jsx)(s,{id:`nda-purpose`,label:`Purpose of Disclosure`,value:A,onChange:e=>j(e.target.value),rows:2,sample:`evaluating a joint venture between the parties`}),(0,g.jsx)(l,{id:`nda-governing-law`,label:`Governing Law / Jurisdiction`,value:M,onChange:e=>N(e.target.value)})]})}),(0,g.jsxs)(p,{children:[(0,g.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-3 mb-4`,children:[(0,g.jsx)(c,{type:`button`,variant:`primary`,icon:o,onClick:()=>{let e=L.createElement(`iframe`);e.style.position=`fixed`,e.style.right=`0`,e.style.bottom=`0`,e.style.width=`0`,e.style.height=`0`,e.style.border=`0`,L.body.appendChild(e);let t=e.contentWindow.document;t.open(),t.write(R),t.close(),e.contentWindow.focus(),e.contentWindow.print(),setTimeout(()=>{L.body.removeChild(e)},1e3)},fullWidth:!0,children:`Print / Save PDF`}),(0,g.jsx)(c,{type:`button`,variant:`outline`,icon:i,onClick:()=>{let e=new Blob([R],{type:`text/html`}),t=URL.createObjectURL(e),n=L.createElement(`a`);n.href=t,n.download=I?`mutual-non-disclosure-agreement.html`:`non-disclosure-agreement.html`,n.click(),URL.revokeObjectURL(t)},fullWidth:!0,children:`Download HTML`}),(0,g.jsx)(c,{type:`button`,variant:`outline`,icon:a,onClick:async()=>{try{await navigator.clipboard.writeText(w(L)),F(!0),r.success(`Agreement text copied to clipboard`),setTimeout(()=>F(!1),1500)}catch{r.error(`Unable to copy the agreement text`)}},fullWidth:!0,children:P?`Copied`:`Copy Text`})]}),(0,g.jsx)(`iframe`,{title:`NDA preview`,srcDoc:R,className:`w-full bg-white rounded-lg border border-gray-200`,style:{height:`620px`}})]})]})});