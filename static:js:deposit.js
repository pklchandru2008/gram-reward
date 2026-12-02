{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 document.getElementById("depositForm").addEventListener("submit", async (e) => \{\
  e.preventDefault();\
  const payload = \{\
    ration_card: document.getElementById("card").value.trim(),\
    category: document.getElementById("category").value,\
    grams: document.getElementById("grams").value\
  \};\
  const res = await fetch("/api/deposit", \{\
    method: "POST",\
    headers: \{ "Content-Type": "application/json" \},\
    body: JSON.stringify(payload)\
  \});\
  const data = await res.json();\
  const out = document.getElementById("result");\
  if (data.status === "ACCEPTED") \{\
    out.textContent = `Accepted! Reward \uc0\u8377 $\{data.reward\}`;\
    out.style.color = "green";\
  \} else \{\
    out.textContent = `Rejected: $\{data.reason\}`;\
    out.style.color = "red";\
  \}\
\});}