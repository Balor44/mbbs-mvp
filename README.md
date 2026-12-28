# MBBS MVP

Study platform for Nigerian medical students, levels 100-600.
Ward round design: warm, human, patient chart.

Live app: https://muse.ai/s/mbbs-mvp-rxy6z65wxuxlfv/rMNwIDSCShQRX1mrSxvUcyAvwLaUtD0GeluzVMAsIgI

## What it does
- Today: ward list, retention queue due, trial state (14-day free trial)
- Practice: best-of-five SBA, SAQ, OSCE, viva by level and subject
- Mock: timed pass simulation in real MB format, 50% pass mark
- Risk: failure simulation, topics that would fail you, 14-day recovery plan
- Tutor: AI senior registrar, text and voice note, grounded in weak topics
- Spaced repetition on every missed question

## Bank
312 original best-of-five questions in the hosted app, 52 per level:
100 Biology/Chemistry/Physics; 200 Anatomy/Physiology/Biochemistry;
300 Anatomy/Physiology/Biochemistry/Pathology/Pharmacology;
400 Pathology/Microbiology/Haematology/Chemical Pathology/Pharmacology;
500 Obstetrics & Gynaecology/Paediatrics;
600 Internal Medicine/Surgery/Community Health.
Original questions modelled on past-question topic frequency. No scraped
or verbatim compilations. WhatsApp access is phase 2, not live yet.

## This repo
Source reconstruction of the hosted Muse artifact (slug mbbs-mvp).
The hosted app is canonical: its full 312-question bank, AI tutor server
actions and saved progress live there and are not exported here.
This repo carries the app logic, UI, seed questions and product plan so
the project can be rebuilt standalone. See docs/plan-2026-12-27.txt.

## Run seed demo
Open index.html in a browser. No build step, no dependencies.
