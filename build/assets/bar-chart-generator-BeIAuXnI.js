import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{t as s}from"./Select-XOYaq_7P.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";import{n as f}from"./useUrlSyncedState-DLqj5Qnw.js";import{a as p,g as m,h,m as g,o as _,r as v,u as y}from"./chart-CsQpunv5.js";import{t as b}from"./dist-cNmXhUoD.js";import{t as x}from"./chartjs-plugin-datalabels.esm-HB3Aq69a.js";var S=e(t(),1),C=n();_.register(p,y,v,h,m,g,x);var w={dataInput:{default:`January:12
February:19
March:3
April:5
May:2`,type:`string`},colors:{default:`#3B82F6`,type:`string`},title:{default:`Monthly Sales`,type:`string`},datasetLabel:{default:`Sales`,type:`string`},showDataLabels:{default:!1,type:`bool`},chartType:{default:`vertical`,type:`string`}};d(()=>{let{state:e,setField:t,reset:n}=f(w),{dataInput:d,colors:p,title:m,datasetLabel:h,showDataLabels:g,chartType:_}=e,[v,y]=(0,S.useState)({labels:[`January`,`February`,`March`,`April`,`May`],datasets:[{label:`Sales`,data:[12,19,3,5,2],backgroundColor:`#3B82F6`,borderColor:`#1E40AF`,borderWidth:1}]}),[x,T]=(0,S.useState)(``),E=(0,S.useRef)(null),D=e=>{let t=e.trim().split(`
`),n=[],r=[];return t.forEach(e=>{let[t,i]=e.split(`:`);t&&i&&(n.push(t.trim()),r.push(parseFloat(i.trim())||0))}),{labels:n,data:r}},O=e=>e.split(`,`).map(e=>e.trim()),k=(e,t)=>{let n=e[0]===`#`,r=n?e.slice(1):e,i=parseInt(r,16),a=(i>>16)+t,o=(i>>8&255)+t,s=(i&255)+t;return a=a>255?255:a<0?0:a,o=o>255?255:o<0?0:o,s=s>255?255:s<0?0:s,(n?`#`:``)+(a<<16|o<<8|s).toString(16).padStart(6,`0`)},A=()=>{let{labels:e,data:t}=D(d),n=O(p),r,i;n.length===1?(r=n[0],i=k(n[0],-20)):(r=n.map(e=>e),i=n.map(e=>k(e,-20))),y({labels:e,datasets:[{label:h,data:t,backgroundColor:r,borderColor:i,borderWidth:1}]})};(0,S.useEffect)(()=>{A()},[d,p,h]);let j={responsive:!0,maintainAspectRatio:!1,indexAxis:_===`horizontal`?`y`:`x`,plugins:{title:{display:!0,text:m,font:{size:16,weight:`bold`}},legend:{display:!0,position:`top`,labels:{padding:20,usePointStyle:!0}},tooltip:{callbacks:{label:function(e){let t=_===`horizontal`?e.parsed.x:e.parsed.y;return`${e.dataset.label}: ${t}`}}},datalabels:{display:g,anchor:`end`,align:_===`horizontal`?`right`:`top`,color:`black`,font:{weight:`bold`}}},scales:{[_===`horizontal`?`x`:`y`]:{beginAtZero:!0,grid:{display:!0}},[_===`horizontal`?`y`:`x`]:{grid:{display:!1}}}};return(0,C.jsxs)(l,{children:[(0,C.jsxs)(c,{children:[(0,C.jsx)(o,{label:`Chart Title`,value:m,onChange:e=>t(`title`,e.target.value),placeholder:`Enter chart title`}),(0,C.jsx)(o,{label:`Dataset Label`,value:h,onChange:e=>t(`datasetLabel`,e.target.value),placeholder:`Enter dataset label`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(r,{label:`Data (Format: Label:Value)`,value:d,onChange:e=>t(`dataInput`,e.target.value),placeholder:`January:12
February:19
March:3
April:5
May:2`,rows:6}),(0,C.jsx)(`p`,{className:`text-sm text-gray-600 mt-1`,children:`Enter each data point on a new line in the format: Label:Value`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(o,{label:`Colors (comma-separated hex codes)`,value:p,onChange:e=>t(`colors`,e.target.value),placeholder:`#3B82F6`}),(0,C.jsx)(`p`,{className:`text-sm text-gray-600 mt-1`,children:`Enter a single color for all bars, or multiple colors separated by commas`})]}),(0,C.jsx)(s,{label:`Chart Orientation`,value:_,onChange:e=>t(`chartType`,e.target.value),options:[{value:`vertical`,label:`Vertical Bars`},{value:`horizontal`,label:`Horizontal Bars`}]}),(0,C.jsx)(i,{label:`Show data labels on bars`,checked:g,onChange:e=>t(`showDataLabels`,e)}),(0,C.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,C.jsx)(a,{onClick:()=>{if(E.current){let e=E.current.canvas.toDataURL(`image/png`),t=document.createElement(`a`);t.download=`${m.replace(/\s+/g,`_`)}_bar_chart.png`,t.href=e,t.click()}},variant:`primary`,children:`Download PNG`}),(0,C.jsx)(a,{onClick:()=>{let{labels:e,data:t}=D(d),n=O(p),r,i;n.length===1?(r=n[0],i=k(n[0],-20)):(r=n,i=n.map(e=>k(e,-20)));let a=`<!-- Bar Chart Embed Code -->
<div id="bar-chart-container" style="width: 100%; max-width: 600px; margin: 0 auto;">
    <canvas id="bar-chart"></canvas>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2"><\/script>
<script>
    const ctx = document.getElementById('bar-chart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ${JSON.stringify(e)},
            datasets: [{
                label: '${h}',
                data: ${JSON.stringify(t)},
                backgroundColor: ${JSON.stringify(r)},
                borderColor: ${JSON.stringify(i)},
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            indexAxis: '${_===`horizontal`?`y`:`x`}',
            plugins: {
                title: { display: true, text: '${m}' },
                legend: { display: true, position: 'top' },
                datalabels: { display: ${g}, anchor: 'end', align: 'top', color: 'black', font: { weight: 'bold' } }
            },
            scales: { ${_===`horizontal`?`x`:`y`}: { beginAtZero: true } }
        },
        plugins: [ChartDataLabels]
    });
<\/script>`;T(a)},variant:`secondary`,children:`Generate Embed Code`}),(0,C.jsx)(a,{variant:`outline`,onClick:n,children:`Reset`})]})]}),(0,C.jsxs)(u,{children:[(0,C.jsx)(`div`,{className:`bg-white border border-gray-200 rounded-lg p-6 mb-6`,children:(0,C.jsx)(`div`,{style:{height:`400px`},children:(0,C.jsx)(b,{ref:E,data:v,options:j})})}),x&&(0,C.jsx)(r,{label:`Embed Code`,value:x,readOnly:!0,rows:10,language:`html`,showCopyButton:!0})]})]})});