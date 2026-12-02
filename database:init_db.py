{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import sqlite3\
import os\
\
BASE = os.path.dirname(os.path.abspath(__file__))\
DB = os.path.join(BASE, "waste.db")\
SCHEMA = os.path.join(BASE, "..", "schema.sql")\
\
conn = sqlite3.connect(DB)\
with open(SCHEMA) as f:\
    conn.executescript(f.read())\
conn.executemany(\
    "INSERT OR IGNORE INTO households (ration_card, name, mobile, ward) VALUES (?,?,?,?)",\
    [\
        ("RC-1001", "Lakshmi", "9000000001", "Ward 1"),\
        ("RC-1002", "Murugan", "9000000002", "Ward 2"),\
    ],\
)\
conn.commit()\
conn.close()\
print("Database ready:", DB)}