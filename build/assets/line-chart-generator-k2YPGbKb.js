import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{t as s}from"./Select-XOYaq_7P.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";import{n as f}from"./useUrlSyncedState-DLqj5Qnw.js";import{a as p,f as m,g as h,h as g,l as _,m as v,o as y,u as b}from"./chart-CsQpunv5.js";import{i as x}from"./dist-cNmXhUoD.js";import{t as S}from"./chartjs-plugin-datalabels.esm-HB3Aq69a.js";var C=e(t(),1),w=n();y.register(p,b,m,_,g,h,v,S);var T={dataInput:{default:`January:12
February:19
March:3
April:5
May:2
June:3`,type:`string`},colors:{default:`#3B82F6`,type:`string`},title:{default:`Monthly Sales Trend`,type:`string`},datasetLabel:{default:`Sales`,type:`string`},showDataLabels:{default:!1,type:`bool`},showPoints:{default:!0,type:`bool`},fillArea:{default:!1,type:`bool`},lineStyle:{default:`smooth`,type:`string`}},E=[`#3B82F6`,`#10B981`,`#F59E0B`,`#EF4444`,`#8B5CF6`,`#06B6D4`,`#84CC16`,`#F97316`,`#EC4899`,`#6366F1`];d(()=>{let{state:e,setField:t,reset:n}=f(T),{dataInput:d,colors:p,title:m,datasetLabel:h,showDataLabels:g,showPoints:_,fillArea:v,lineStyle:y}=e,[b,S]=(0,C.useState)({labels:[`January`,`February`,`March`,`April`,`May`,`June`],datasets:[{label:`Sales`,data:[12,19,3,5,2,3],borderColor:`#3B82F6`,backgroundColor:`rgba(59, 130, 246, 0.1)`,borderWidth:2,fill:!1,tension:.1}]}),[D,O]=(0,C.useState)(``),k=(0,C.useRef)(null),A=e=>{let t=e.trim().split(`
`),n=[],r=[];return t.forEach(e=>{let[t,i]=e.split(`:`);t&&i&&(n.push(t.trim()),r.push(parseFloat(i.trim())||0))}),{labels:n,data:r}},j=e=>e.split(`,`).map(e=>e.trim()),M=(e,t=.1)=>`rgba(${parseInt(e.slice(1,3),16)}, ${parseInt(e.slice(3,5),16)}, ${parseInt(e.slice(5,7),16)}, ${t})`,N=()=>{let{labels:e,data:t}=A(d),n=j(p)[0]||E[0],r=v?M(n):`transparent`;S({labels:e,datasets:[{label:h,data:t,borderColor:n,backgroundColor:r,borderWidth:2,fill:v,tension:y===`smooth`?.1:0,pointRadius:_?4:0,pointHoverRadius:_?6:0,pointBackgroundColor:n,pointBorderColor:n,pointBorderWidth:2}]})};(0,C.useEffect)(()=>{N()},[d,p,h,_,v,y]);let P={responsive:!0,maintainAspectRatio:!1,plugins:{title:{display:!0,text:m,font:{size:16,weight:`bold`}},legend:{display:!0,position:`top`,labels:{padding:20,usePointStyle:!0}},tooltip:{callbacks:{label:function(e){return`${e.dataset.label}: ${e.parsed.y}`}}},datalabels:{display:g,anchor:`end`,align:`top`,color:`black`,font:{weight:`bold`}}},scales:{y:{beginAtZero:!0,grid:{display:!0}},x:{grid:{display:!1}}}};return(0,w.jsxs)(l,{children:[(0,w.jsxs)(c,{children:[(0,w.jsx)(o,{label:`Chart Title`,value:m,onChange:e=>t(`title`,e.target.value),placeholder:`Enter chart title`}),(0,w.jsx)(o,{label:`Dataset Label`,value:h,onChange:e=>t(`datasetLabel`,e.target.value),placeholder:`Enter dataset label`}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(r,{label:`Data (Format: Label:Value)`,value:d,onChange:e=>t(`dataInput`,e.target.value),placeholder:`January:12
February:19
March:3
April:5
May:2
June:3`,rows:6}),(0,w.jsx)(`p`,{className:`text-sm text-gray-600 mt-1`,children:`Enter each data point on a new line in the format: Label:Value`})]}),(0,w.jsx)(o,{label:`Line Color (hex code)`,value:p,onChange:e=>t(`colors`,e.target.value),placeholder:`#3B82F6`}),(0,w.jsx)(s,{label:`Line Style`,value:y,onChange:e=>t(`lineStyle`,e.target.value),options:[{value:`smooth`,label:`Smooth Curved Line`},{value:`straight`,label:`Straight Line`}]}),(0,w.jsx)(i,{label:`Show data points`,checked:_,onChange:e=>t(`showPoints`,e)}),(0,w.jsx)(i,{label:`Fill area under line`,checked:v,onChange:e=>t(`fillArea`,e)}),(0,w.jsx)(i,{label:`Show data labels on points`,checked:g,onChange:e=>t(`showDataLabels`,e)}),(0,w.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,w.jsx)(a,{onClick:()=>{if(k.current){let e=k.current.canvas.toDataURL(`image/png`),t=document.createElement(`a`);t.download=`${m.replace(/\s+/g,`_`)}_line_chart.png`,t.href=e,t.click()}},variant:`primary`,children:`Download PNG`}),(0,w.jsx)(a,{onClick:()=>{let{labels:e,data:t}=A(d),n=j(p)[0]||E[0],r=v?M(n):`transparent`,i=`<!-- Line Chart Embed Code -->
<div id="line-chart-container" style="width: 100%; max-width: 600px; margin: 0 auto;">
    <canvas id="line-chart"></canvas>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2"><\/script>
<script>
    const ctx = document.getElementById('line-chart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: ${JSON.stringify({labels:e,datasets:[{label:h,data:t,borderColor:n,backgroundColor:r,borderWidth:2,fill:v,tension:y===`smooth`?.1:0,pointRadius:_?4:0,pointHoverRadius:_?6:0}]})},
        options: {
            responsive: true,
            plugins: {
                title: { display: true, text: '${m}' },
                legend: { display: true, position: 'top' },
                datalabels: { display: ${g}, anchor: 'end', align: 'top', color: 'black', font: { weight: 'bold' } }
            },
            scales: { y: { beginAtZero: true } }
        },
        plugins: [ChartDataLabels]
    });
<\/script>`;O(i)},variant:`secondary`,children:`Generate Embed Code`}),(0,w.jsx)(a,{variant:`outline`,onClick:n,children:`Reset`})]})]}),(0,w.jsxs)(u,{children:[(0,w.jsx)(`div`,{className:`bg-white border border-gray-200 rounded-lg p-6 mb-6`,children:(0,w.jsx)(`div`,{style:{height:`400px`},children:(0,w.jsx)(x,{ref:k,data:b,options:P})})}),D&&(0,w.jsx)(r,{label:`Embed Code`,value:D,readOnly:!0,rows:10,language:`html`,showCopyButton:!0})]})]})});