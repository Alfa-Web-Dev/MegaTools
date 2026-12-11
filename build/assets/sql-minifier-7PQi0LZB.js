import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Button-DIFakc1b.js";import{t as a}from"./RenderTool-CqGg35qI.js";var o=e(t(),1),s=n(),c=`SELECT
    u.id,
    u.name,
    u.email,
    COUNT(o.id) AS order_count,
    SUM(o.total) AS total_spent
FROM
    users u
    LEFT JOIN orders o ON u.id = o.user_id
WHERE
    u.status = 'active'
    AND u.created_at >= '2024-01-01'
GROUP BY
    u.id,
    u.name,
    u.email
HAVING
    COUNT(o.id) > 0
ORDER BY
    total_spent DESC
LIMIT 10;`;function l(e){return e.replace(/\/\*[\s\S]*?\*\//g,``).replace(/--.*$/gm,``).replace(/\s+/g,` `).replace(/\s*([,;()])\s*/g,`$1`).replace(/\s*([=<>!]+)\s*/g,` $1 `).replace(/\s{2,}/g,` `).trim()}a(()=>{let[e,t]=(0,o.useState)(``),[n,a]=(0,o.useState)(``);return(0,s.jsxs)(`div`,{className:`container max-w-4xl mx-auto`,children:[(0,s.jsxs)(`div`,{className:`flex items-center gap-3 mb-4`,children:[(0,s.jsx)(i,{onClick:()=>{if(!e.trim()){a(``);return}let t=l(e);a(t)},variant:`primary`,children:`Minify`}),(0,s.jsx)(i,{onClick:()=>{t(``),a(``)},variant:`secondary`,children:`Clear`})]}),(0,s.jsxs)(`div`,{className:`grid gap-4 md:grid-cols-2`,children:[(0,s.jsx)(`div`,{children:(0,s.jsx)(r,{value:e,onChange:e=>{t(e.target.value)},placeholder:`Paste your SQL code here...`,rows:16,language:`sql`,sample:c,showFileUploadButton:!0,fileUploadAccepts:`.sql,.txt`,downloadFileName:`input.sql`})}),(0,s.jsx)(`div`,{children:(0,s.jsx)(r,{value:n,placeholder:`Minified SQL will appear here...`,rows:16,language:`sql`,readOnly:!0,showClearButton:!1,downloadFileName:`minified.sql`})})]})]})});