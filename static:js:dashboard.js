{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 async function loadDashboard() \{\
  const res = await fetch("/api/dashboard");\
  const data = await res.json();\
  document.getElementById("deposits").textContent = data.totals.deposits;\
  document.getElementById("grams").textContent = Math.round(data.totals.grams);\
  document.getElementById("rewards").textContent = data.totals.rewards.toFixed(2);\
\
  const table = document.getElementById("catTable");\
  data.by_category.forEach(row => \{\
    const tr = document.createElement("tr");\
    tr.innerHTML = `<td>$\{row.category\}</td><td>$\{Math.round(row.grams)\}</td>`;\
    table.appendChild(table.lastChild ? table : table);\
    table.appendChild(tr);\
  \});\
\}\
loadDashboard();}