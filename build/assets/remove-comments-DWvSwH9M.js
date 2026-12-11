import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{n as u}from"./useUrlSyncedState-DLqj5Qnw.js";import{t as d}from"./usePage-CvLxt7kk.js";var f=e(t(),1),p=n(),m={language:{default:`javascript`,type:`string`}},h=[{value:`c`,label:`C`},{value:`cpp`,label:`C++`},{value:`csharp`,label:`C#`},{value:`css`,label:`CSS`},{value:`html`,label:`HTML`},{value:`java`,label:`Java`},{value:`javascript`,label:`JavaScript`},{value:`matlab`,label:`MATLAB`},{value:`php`,label:`PHP`},{value:`python`,label:`Python`},{value:`ruby`,label:`Ruby`},{value:`sql`,label:`SQL`},{value:`swift`,label:`Swift`},{value:`typescript`,label:`TypeScript`},{value:`kotlin`,label:`Kotlin`},{value:`r`,label:`R`},{value:`go`,label:`Go`}],g={c:`// This is a single-line comment
/* 
This is a multi-line comment 
*/
int main() {
    // This is a comment inside a function
    printf("Hello, World!\\n");
    return 0;
}`,cpp:`// This is a single-line comment
/*
This is a multi-line comment
*/
#include <iostream>

int main() {
    // This is a comment inside a function
    std::cout << "Hello, World!" << std::endl;
    return 0;
}`,csharp:`// This is a single-line comment
/*
This is a multi-line comment
*/
using System;

class Program {
    // This is a comment inside a class
    static void Main() {
        // This is a comment inside a method
        Console.WriteLine("Hello, World!");
    }
}`,css:`/* This is a comment */
body {
    /* This is another comment */
    background-color: #fff;
}`,html:`<!-- This is a comment -->
<!DOCTYPE html>
<html>
<head>
    <title>Document</title>
</head>
<body>
    <!-- This is a comment inside body -->
    <p>Hello, World!</p>
</body>
</html>`,java:`// This is a single-line comment
/*
This is a multi-line comment
*/
public class HelloWorld {
    // This is a comment inside a class
    public static void main(String[] args) {
        // This is a comment inside a method
        System.out.println("Hello, World!");
    }
}`,javascript:`// This is a single-line comment
/*
This is a multi-line comment
*/
function greet(name) {
    // This is a comment inside a function
    console.log("Hello, " + name + "!");
}

greet("Alice");`,matlab:`% This is a single-line comment
%{
This is a multi-line comment
%}
disp('Hello, World!');`,php:`<?php
// This is a single-line comment
/*
This is a multi-line comment
*/
echo "Hello, World!";
?>`,python:`# This is a single-line comment
"""
This is a multi-line comment
"""
def greet(name):
    # This is a comment inside a function
    print(f"Hello, {name}!")

greet("Alice")`,ruby:`# This is a single-line comment
=begin
This is a multi-line comment
=end
puts 'Hello, World!'`,sql:`-- This is a single-line comment
/*
This is a multi-line comment
*/
SELECT * FROM users;`,swift:`// This is a single-line comment
/*
This is a multi-line comment
*/
func greet(name: String) {
    // This is a comment inside a function
    print("Hello, \\(name)!")
}

greet(name: "Alice")`,typescript:`// This is a single-line comment
/*
This is a multi-line comment
*/
function greet(name: string): void {
    // This is a comment inside a function
    console.log("Hello, " + name + "!");
}

greet("Alice");`,kotlin:`// This is a single-line comment
/*
This is a multi-line comment
*/
fun greet(name: String) {
    // This is a comment inside a function
    println("Hello, $name!")
}

greet("Alice")`,r:`# This is a single-line comment
"""
This is a multi-line comment
"""
print("Hello, World!")`,go:`// This is a single-line comment
/*
This is a multi-line comment
*/
package main

import "fmt"

func main() {
    // This is a comment inside a function
    fmt.Println("Hello, World!")
}`},_={c:[/\/\/.*|\/\*[\s\S]*?\*\//g],cpp:[/\/\/.*|\/\*[\s\S]*?\*\//g],csharp:[/\/\/.*|\/\*[\s\S]*?\*\//g],css:[/\/\*[\s\S]*?\*\//g],html:[/<!--[\s\S]*?-->/g],java:[/\/\/.*|\/\*[\s\S]*?\*\//g],javascript:[/\/\/.*|\/\*[\s\S]*?\*\//g],matlab:[/^%.*$|%{[\s\S]*?%}/gm],php:[/\/\/.*|#.*|\/\*[\s\S]*?\*\//g],python:[/#.*|'''[\s\S]*?'''|"""[\s\S]*?"""/g],ruby:[/#.*|=begin[\s\S]*?=end/g],sql:[/--.*|\/\*[\s\S]*?\*\//g],swift:[/\/\/.*|\/\*[\s\S]*?\*\//g],typescript:[/\/\/.*|\/\*[\s\S]*?\*\//g],kotlin:[/\/\/.*|\/\*[\s\S]*?\*\//g],r:[/#.*|"""[\s\S]*?"""/g],go:[/\/\/.*|\/\*[\s\S]*?\*\//g]};l(()=>{let{state:e,setField:t,hasUrlState:n}=u(m),{language:l}=e,[v,y]=(0,f.useState)(``),[b,x]=(0,f.useState)(``),{props:S}=d();return(0,f.useEffect)(()=>{!n&&S.currentVariation?.variation_props?.language&&t(`language`,S.currentVariation?.variation_props?.language)},[]),(0,f.useEffect)(()=>{if(!v.trim())x(``);else try{let e=v,t=_[l];if(!t)throw Error(`Unsupported language`);t.forEach(t=>{e=e.replace(t,``)}),e=e.replace(/^\s*[\r\n]/gm,``),e=e.trim(),x(e)}catch(e){r.error(`Error removing comments: `+e.message)}},[v,l]),(0,p.jsxs)(s,{children:[(0,p.jsxs)(o,{children:[(0,p.jsx)(a,{label:`Select Language`,options:h,value:l,onChange:e=>t(`language`,e.target.value)}),(0,p.jsx)(i,{showFileUploadButton:!0,showDownloadButton:!1,sample:g[l],label:`Input Code`,value:v,onChange:e=>y(e.target.value),language:l})]}),(0,p.jsx)(c,{children:(0,p.jsx)(i,{showClearButton:!1,label:`Result`,value:b,language:l,readOnly:!0})})]})});