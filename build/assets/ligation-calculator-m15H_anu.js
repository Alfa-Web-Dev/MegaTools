import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n();function f(){let[e,t]=(0,u.useState)(`insert-mass`),[n,l]=(0,u.useState)(`1.5`),[f,p]=(0,u.useState)(`kb`),[m,h]=(0,u.useState)(`4.0`),[g,_]=(0,u.useState)(`kb`),[v,y]=(0,u.useState)(`100`),[b,x]=(0,u.useState)(`ng`),[S,C]=(0,u.useState)(`50`),[w,T]=(0,u.useState)(`ng`),[E,D]=(0,u.useState)(`3`),O=[{value:`insert-mass`,label:`Find Insert Mass`},{value:`vector-mass`,label:`Find Vector Mass`}],k=[{value:`1`,label:`1:1`},{value:`2`,label:`2:1`},{value:`3`,label:`3:1 (Recommended)`},{value:`5`,label:`5:1`},{value:`7`,label:`7:1`}],A=[{value:`bp`,label:`bp`},{value:`kb`,label:`kb`}],j=[{value:`ng`,label:`ng`},{value:`ug`,label:`µg`}],[M,N]=(0,u.useState)({mass:null,massNg:null,massUg:null,vectorCopyCount:null,insertCopyCount:null,ratioActual:null,recommendation:``,report:``});return(0,u.useEffect)(()=>{let t=parseFloat(n),r=parseFloat(m);if(isNaN(t)||isNaN(r)||t<=0||r<=0){N({mass:null,massNg:null,massUg:null,vectorCopyCount:null,insertCopyCount:null,ratioActual:null,recommendation:`Please enter valid positive lengths.`,report:``});return}f===`bp`&&(t/=1e3),g===`bp`&&(r/=1e3);let i=parseFloat(E);if(e===`insert-mass`){let e=parseFloat(v);if(isNaN(e)||e<=0){N({mass:null,massNg:null,massUg:null,vectorCopyCount:null,insertCopyCount:null,ratioActual:null,recommendation:`Please enter a valid vector mass.`,report:``});return}b===`ug`&&(e*=1e3);let a=e*t/r*i,o=a/1e3,s=e/(r*650)*1e3,c=a/(t*650)*1e3,l=``;l=a<50?`The calculated insert mass is below 50 ng. It is recommended to use at least 50 ng of insert for reliable ligation. Consider increasing the vector mass or adjusting the molar ratio.`:a>1e3?`The calculated insert mass is relatively high. You may want to reduce the vector mass or molar ratio to conserve insert DNA.`:`The calculated insert mass is within a suitable range for ligation.`;let u=b===`ug`?e/1e3:e,d=b===`ug`?`µg`:`ng`,p=`LIGATION CALCULATION REPORT
==================================
Mode: Find Required Insert Mass

INPUTS:
Insert Length: ${n} ${f} (${t.toFixed(4)} kb)
Vector Length: ${m} ${g} (${r.toFixed(4)} kb)
Vector Mass: ${u} ${d}
Molar Ratio (Insert:Vector): ${i}:1

RESULTS:
Required Insert Mass: ${a.toFixed(2)} ng (${o.toFixed(4)} µg)
Vector Copy Number: ${s.toFixed(2)} fmol
Insert Copy Number: ${c.toFixed(2)} fmol
Actual Insert:Vector Ratio: ${i}:1

RECOMMENDATION:
${l}

FORMULA:
Required Insert Mass = (Vector Mass × Insert Length ÷ Vector Length) × Molar Ratio
                      = (${e} ng × ${t.toFixed(4)} kb ÷ ${r.toFixed(4)} kb) × ${i}
                      = ${a.toFixed(2)} ng`;N({mass:a,massNg:a,massUg:o,vectorCopyCount:s,insertCopyCount:c,ratioActual:i,recommendation:l,report:p})}else{let e=parseFloat(S);if(isNaN(e)||e<=0){N({mass:null,massNg:null,massUg:null,vectorCopyCount:null,insertCopyCount:null,ratioActual:null,recommendation:`Please enter a valid insert mass.`,report:``});return}w===`ug`&&(e*=1e3);let a=e*r/(t*i),o=a/(r*650)*1e3,s=e/(t*650)*1e3,c=``;c=a<50?`The calculated vector mass is below 50 ng. Consider using more insert DNA or adjusting the molar ratio.`:`The calculated vector mass is within a suitable range for ligation.`;let l=w===`ug`?e/1e3:e,u=w===`ug`?`µg`:`ng`,d=`LIGATION CALCULATION REPORT
==================================
Mode: Find Required Vector Mass

INPUTS:
Insert Length: ${n} ${f} (${t.toFixed(4)} kb)
Vector Length: ${m} ${g} (${r.toFixed(4)} kb)
Insert Mass: ${l} ${u}
Molar Ratio (Insert:Vector): ${i}:1

RESULTS:
Required Vector Mass: ${a.toFixed(2)} ng (${(a/1e3).toFixed(4)} µg)
Vector Copy Number: ${o.toFixed(2)} fmol
Insert Copy Number: ${s.toFixed(2)} fmol
Actual Insert:Vector Ratio: ${i}:1

RECOMMENDATION:
${c}

FORMULA:
Required Vector Mass = (Insert Mass × Vector Length) ÷ (Insert Length × Molar Ratio)
                      = (${e} ng × ${r.toFixed(4)} kb) ÷ (${t.toFixed(4)} kb × ${i})
                      = ${a.toFixed(2)} ng`;N({mass:a,massNg:a,massUg:a/1e3,vectorCopyCount:o,insertCopyCount:s,ratioActual:i,recommendation:c,report:d})}},[e,n,f,m,g,v,b,S,w,E]),(0,d.jsx)(`div`,{className:`container max-w-6xl px-4 mx-auto`,children:(0,d.jsxs)(s,{children:[(0,d.jsx)(o,{children:(0,d.jsx)(`div`,{className:`space-y-6`,children:(0,d.jsxs)(`div`,{children:[(0,d.jsxs)(`div`,{className:`flex justify-between items-center mb-4`,children:[(0,d.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Ligation Parameters`}),(0,d.jsx)(`button`,{onClick:()=>{t(`insert-mass`),l(`1.5`),p(`kb`),h(`4.0`),_(`kb`),y(`100`),x(`ng`),D(`3`)},className:`text-xs font-medium text-primary-600 hover:text-primary-800 transition-colors`,children:`Load Sample`})]}),(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsx)(a,{name:`calculation-mode`,label:`Calculation Mode`,options:O,value:e,onChange:e=>t(e.target.value)}),(0,d.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,d.jsx)(i,{name:`insert-length`,type:`number`,label:`Insert Length`,value:n,onChange:e=>l(e.target.value),min:`0.001`,step:`0.1`}),(0,d.jsx)(a,{name:`insert-length-unit`,label:`Unit`,options:A,value:f,onChange:e=>p(e.target.value)})]}),(0,d.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,d.jsx)(i,{name:`vector-length`,type:`number`,label:`Vector Length`,value:m,onChange:e=>h(e.target.value),min:`0.001`,step:`0.1`}),(0,d.jsx)(a,{name:`vector-length-unit`,label:`Unit`,options:A,value:g,onChange:e=>_(e.target.value)})]}),e===`insert-mass`?(0,d.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,d.jsx)(i,{name:`vector-mass`,type:`number`,label:`Vector Mass`,value:v,onChange:e=>y(e.target.value),min:`1`,step:`10`}),(0,d.jsx)(a,{name:`vector-mass-unit`,label:`Unit`,options:j,value:b,onChange:e=>x(e.target.value)})]}):(0,d.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,d.jsx)(i,{name:`insert-mass-input`,type:`number`,label:`Insert Mass`,value:S,onChange:e=>C(e.target.value),min:`1`,step:`10`}),(0,d.jsx)(a,{name:`insert-mass-unit`,label:`Unit`,options:j,value:w,onChange:e=>T(e.target.value)})]}),(0,d.jsx)(a,{name:`molar-ratio`,label:`Insert:Vector Molar Ratio`,options:k,value:E,onChange:e=>D(e.target.value)})]})]})})}),(0,d.jsx)(c,{children:(0,d.jsxs)(`div`,{className:`space-y-6`,children:[M.mass!==null&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(`div`,{className:`p-5 bg-blue-50 rounded-lg text-center border border-blue-100`,children:[(0,d.jsx)(`p`,{className:`text-sm font-medium text-blue-800 mb-1`,children:e===`insert-mass`?`Required Insert Mass`:`Required Vector Mass`}),(0,d.jsx)(`p`,{className:`text-3xl font-extrabold text-primary-600`,children:(e=>e===null?`---`:e>=1e3?`${(e/1e3).toFixed(2)} µg`:`${e.toFixed(2)} ng`)(M.massNg)}),(0,d.jsxs)(`div`,{className:`mt-3 grid grid-cols-2 gap-2`,children:[(0,d.jsxs)(`div`,{className:`bg-white rounded p-2`,children:[(0,d.jsx)(`p`,{className:`text-xs text-gray-500`,children:`Vector Copies`}),(0,d.jsx)(`p`,{className:`text-sm font-semibold text-gray-800`,children:M.vectorCopyCount===null?`---`:`${M.vectorCopyCount.toFixed(2)} fmol`})]}),(0,d.jsxs)(`div`,{className:`bg-white rounded p-2`,children:[(0,d.jsx)(`p`,{className:`text-xs text-gray-500`,children:`Insert Copies`}),(0,d.jsx)(`p`,{className:`text-sm font-semibold text-gray-800`,children:M.insertCopyCount===null?`---`:`${M.insertCopyCount.toFixed(2)} fmol`})]})]})]}),(0,d.jsx)(`div`,{className:`p-3 bg-green-50 rounded-lg text-center text-sm font-medium text-green-800 border border-green-100`,children:M.recommendation})]}),(0,d.jsx)(r,{name:`ligation-output`,label:`Detailed Calculation Report`,value:M.report,readOnly:!0,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`ligation-calculation.txt`})]})})]})})}l(f);