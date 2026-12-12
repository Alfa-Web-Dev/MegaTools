var e=[{value:`USD`,label:`US dollar (USD)`,symbol:`$`},{value:`INR`,label:`Indian rupee (INR)`,symbol:`₹`},{value:`EUR`,label:`Euro (EUR)`,symbol:`€`},{value:`GBP`,label:`British pound (GBP)`,symbol:`£`}],t=[{value:`none`,label:`No tax`},{value:`percent`,label:`Single rate (sales tax or VAT)`},{value:`gst-intra`,label:`India GST, same state (CGST + SGST)`},{value:`gst-inter`,label:`India GST, other state (IGST)`}],n=[{value:`classic`,label:`Classic`},{value:`modern`,label:`Modern`},{value:`compact`,label:`Compact`}],r=/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;function i(e){let t=Number(e);return Number.isFinite(t)?Math.round((t+2**-52)*100)/100:0}function a(e){let t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,t)):0}function o(e){let t=Number(e);return Number.isFinite(t)?Math.max(0,t):0}function s(t){return e.find(e=>e.value===t)?.symbol??`${t} `}function c(e,t=`USD`,{ascii:n=!1}={}){let r=i(e),a=r<0,[o,c]=Math.abs(r).toFixed(2).split(`.`),l=o.replace(/\B(?=(\d{3})+(?!\d))/g,`,`),u=n?`${t} `:s(t);return`${a?`-`:``}${u}${l}.${c}`}function l(e){let t=String(e??``).trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(t))return t;let[n,r,i]=t.split(`-`).map(Number),a=new Date(Date.UTC(n,r-1,i));return new Intl.DateTimeFormat(`en-GB`,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`}).format(a)}function u(e){return e===`gst-intra`||e===`gst-inter`}function d(e){let t=String(e??``).trim().toUpperCase();return t===``||r.test(t)}function f(e){return i(o(e?.quantity)*o(e?.rate))}function p(e){let t=(e?.lineItems??[]).map(e=>({...e,amount:f(e)})),n=i(t.reduce((e,t)=>e+t.amount,0)),r=a(e?.discountRate),o=i(r/100*n),s=i(n-o),c=[];if(e?.taxMode===`percent`){let t=a(e.taxRate),n=String(e.taxLabel??``).trim()||`Tax`;c.push({label:n,rate:t,amount:i(t/100*s)})}if(e?.taxMode===`gst-intra`){let t=a(e.cgstRate),n=a(e.sgstRate);c.push({label:`CGST`,rate:t,amount:i(t/100*s)}),c.push({label:`SGST`,rate:n,amount:i(n/100*s)})}if(e?.taxMode===`gst-inter`){let t=a(e.igstRate);c.push({label:`IGST`,rate:t,amount:i(t/100*s)})}let l=i(c.reduce((e,t)=>e+t.amount,0));return{lines:t,subtotal:n,discountRate:r,discount:o,taxable:s,taxes:c,taxTotal:l,total:i(s+l)}}function m(e=`line-1`){return{id:e,description:``,quantity:`1`,rate:`0`,hsn:``}}function h(e,t){return[...e,m(t)]}function g(e,t){return e.length<=1?e.map(e=>e.id===t?m(e.id):e):e.filter(e=>e.id!==t)}function _(e){return{...e,lineItems:e.lineItems.map(e=>({...e}))}}var v={layout:`classic`,currency:`USD`,taxMode:`percent`,taxRate:`8.5`,taxLabel:`Sales tax`,cgstRate:`9`,sgstRate:`9`,igstRate:`18`,discountRate:`0`,sellerGstin:``,buyerGstin:``,placeOfSupply:``},y={...v,sellerName:`Northwind Studio`,sellerAddress:`120 Market Street
San Francisco, CA 94105`,sellerEmail:`billing@northwind.example`,sellerPhone:`+1-415-555-0148`,sellerTaxId:`US-EIN 12-3456789`,buyerName:`Harbor & Co`,buyerAddress:`88 Pier Avenue
Oakland, CA 94607`,buyerEmail:`accounts@harbor.example`,invoiceNumber:`INV-1042`,invoiceDate:`2026-10-01`,dueDate:`2026-10-31`,paymentTerms:`Net 30`,notes:`Thank you for the project. Payment is due within 30 days of the invoice date.`,lineItems:[{id:`line-workshop`,description:`Brand workshop`,quantity:`1`,rate:`1800`,hsn:``},{id:`line-template`,description:`Website page template`,quantity:`2`,rate:`450`,hsn:``}]},b={...v,layout:`modern`,currency:`INR`,taxMode:`gst-intra`,sellerName:`Mehta Designs Pvt Ltd`,sellerAddress:`14 Linking Road
Mumbai, Maharashtra 400050`,sellerEmail:`accounts@mehtadesigns.example`,sellerPhone:`+91-22-5550-0142`,sellerTaxId:``,sellerGstin:`27ABCDE1234F1Z5`,buyerName:`Kalyan Retail`,buyerAddress:`9 FC Road
Pune, Maharashtra 411004`,buyerEmail:`finance@kalyanretail.example`,buyerGstin:`27FGHIJ5678K1Z2`,placeOfSupply:`Maharashtra`,invoiceNumber:`GST-208`,invoiceDate:`2026-10-01`,dueDate:`2026-10-15`,paymentTerms:`Due on receipt`,notes:`SAC 998314 covers design services. This sample is for layout practice, not a tax filing.`,lineItems:[{id:`line-identity`,description:`Brand identity system`,quantity:`1`,rate:`45000`,hsn:`998314`}]};function x(){return{...v,taxMode:`none`,taxRate:`0`,sellerName:``,sellerAddress:``,sellerEmail:``,sellerPhone:``,sellerTaxId:``,buyerName:``,buyerAddress:``,buyerEmail:``,invoiceNumber:``,invoiceDate:``,dueDate:``,paymentTerms:``,notes:``,lineItems:[m(`line-1`)]}}function S(e){return`${(String(e?.invoiceNumber??``).trim()||`invoice`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`invoice`}.pdf`}function C(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function w(e,t){let n=String(t??``).trim();return n===``?``:`<p><strong>${C(e)}</strong><br>${C(n).replaceAll(`
`,`<br>`)}</p>`}function T(e){let t=p(e),n=u(e.taxMode),r=e.currency||`USD`,i=e=>c(e,r),a=t.lines.map(e=>{let t=n?`<td>${C(e.hsn||``)}</td>`:``;return`<tr><td>${C(e.description||`—`)}</td>${t}<td>${C(e.quantity)}</td><td>${i(e.rate)}</td><td>${i(e.amount)}</td></tr>`}).join(``),o=t.taxes.map(e=>`<tr><td>${C(e.label)} (${e.rate}%)</td><td>${i(e.amount)}</td></tr>`).join(``),s=t.discount>0?`<tr><td>Discount (${t.discountRate}%)</td><td>-${i(t.discount)}</td></tr>`:``,d=e.taxMode===`none`?`Invoice`:`Tax invoice`;return`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>${C(e.invoiceNumber||`Invoice`)}</title>
<style>
  body { font-family: Georgia, serif; color: #111; margin: 32px; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; }
  th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
  .totals { width: 280px; margin-left: auto; }
  .totals td { border: none; padding: 4px 0; }
  .totals td:last-child { text-align: right; }
</style>
</head>
<body class="layout-${C(e.layout||`classic`)}">
  <h1>${C(d)}</h1>
  ${w(`From`,[e.sellerName,e.sellerAddress,e.sellerEmail,e.sellerPhone,e.sellerTaxId,e.sellerGstin?`GSTIN ${e.sellerGstin}`:``].filter(Boolean).join(`
`))}
  ${w(`Bill to`,[e.buyerName,e.buyerAddress,e.buyerEmail,e.buyerGstin?`GSTIN ${e.buyerGstin}`:``].filter(Boolean).join(`
`))}
  ${w(`Invoice number`,e.invoiceNumber)}
  ${w(`Invoice date`,l(e.invoiceDate))}
  ${w(`Due date`,l(e.dueDate))}
  ${w(`Payment terms`,e.paymentTerms)}
  ${w(`Place of supply`,e.placeOfSupply)}
  <table>
    <thead>
      <tr>
        <th>Description</th>
        ${n?`<th>HSN/SAC</th>`:``}
        <th>Qty</th>
        <th>Rate</th>
        <th>Amount</th>
      </tr>
    </thead>
    <tbody>${a}</tbody>
  </table>
  <table class="totals">
    <tr><td>Subtotal</td><td>${i(t.subtotal)}</td></tr>
    ${s}
    ${o}
    <tr><td><strong>Total</strong></td><td><strong>${i(t.total)}</strong></td></tr>
  </table>
  ${w(`Notes`,e.notes)}
</body>
</html>`}export{g as _,t as a,p as c,x as d,l as f,d as g,u as h,y as i,a as l,S as m,n,h as o,c as p,b as r,T as s,e as t,_ as u,i as v};