// Seed questions extracted via hosted app practice action (600 SBA sample).
// Full 312-question bank lives in hosted artifact; schema: id, level,
// subject, topic, format, freq, stem, options, answerIndex, explanation.
window.QUESTIONS=[
{id:"600-med-7",level:600,subject:"Internal Medicine",topic:"Respiratory",format:"sba",freq:"2011-2025 recurring",stem:"A 41-year-old woman develops sudden pleuritic chest pain and breathlessness 5 days after a long flight. Pulse 118/min, SpO2 93% on air, BP normal, one calf swollen, haemodynamically stable. Investigation of choice to confirm likely diagnosis?",options:["D-dimer alone","CT pulmonary angiography","Ventilation-perfusion scan","Echocardiography","Chest X-ray"],answerIndex:1,explanation:"Stable suspected PE: CTPA confirms."},
{id:"600-sur-6",level:600,subject:"Surgery",topic:"Acute abdomen",format:"sba",freq:"2009-2025 recurring",stem:"19-year-old, pain began periumbilical then moved to right iliac fossa, anorexia, nausea, low-grade fever. Most reliable early feature supporting appendicitis?",options:["High fever","Migration of pain to right iliac fossa","Diarrhoea","Jaundice","Leukocytosis"],answerIndex:1,explanation:"Pain migration is classic."},
{id:"100-bio-8",level:100,subject:"Biology",topic:"Cell division",format:"sba",freq:"2009-2025 recurring",stem:"Crossing over between homologous chromosomes occurs during:",options:["Prophase I","Telophase I","Metaphase I","Metaphase II","Anaphase I"],answerIndex:0,explanation:"Pachytene of prophase I."}
];
window.BANK_COUNTS=[100,200,300,400,500,600].map(level=>({level,count:52}));
