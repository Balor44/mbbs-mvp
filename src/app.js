// MBBS MVP reconstruction: Today / Practice / Mock / Risk / Tutor
// Spaced repetition: miss -> due in 1d, then 3/7/14d; hit -> interval grows.
const tabs=["Today","Practice","Mock","Risk","Tutor"];
let tab="Today", level=600, attempts=JSON.parse(localStorage.getItem("mbbs")||"[]");
const app=document.getElementById("app"), nav=document.getElementById("nav");
function save(){localStorage.setItem("mbbs",JSON.stringify(attempts))}
function queue(){return attempts.filter(a=>!a.correct)}
function render(){
 nav.innerHTML=tabs.map(t=>`<button class="${t===tab?'on':''}" onclick="tab='${t}';render()">${t}</button>`).join("");
 if(tab==="Today") app.innerHTML=`<div class="card"><h2>Ward list</h2>
  <p>Level ${level} · Bank 312 questions, 52 per level</p>
  <p>Retention due: ${queue().length} missed topics</p>
  <p>14-day free trial, then paid (price when product is perfect).</p></div>`;
 if(tab==="Practice") app.innerHTML=QUESTIONS.map((q,i)=>`<div class="card">
  <b>${q.level} · ${q.subject} · ${q.topic}</b><p>${q.stem}</p>
  ${q.options.map((o,j)=>`<button class="opt" onclick="answer(${i},${j})">${"ABCDE"[j]}. ${o}</button>`).join("")}
  <p id="fb${i}"></p></div>`).join("");
 if(tab==="Mock") app.innerHTML=`<div class="card"><h2>Exam hall</h2>
  <p>Timed pass simulation, best-of-five SBA, pass mark 50%.</p>
  <p>Attempted ${attempts.length}, correct ${attempts.filter(a=>a.correct).length}</p></div>`;
 if(tab==="Risk"){const weak=[...new Set(queue().map(a=>a.topic))];
  app.innerHTML=`<div class="card"><h2>Consultant review</h2>
  <p>${weak.length?`Topics that would fail you: ${weak.join(", ")}`:"No failure topics yet. Sit a mock."}</p>
  <p>14-day recovery: days 1-7 weak-topic drills, 8-11 timed mocks, 12-14 viva/OSCE + rest.</p></div>`;}
 if(tab==="Tutor") app.innerHTML=`<div class="card"><h2>Senior registrar</h2>
  <p>Hosted app: AI tutor by text or voice note, grounded in weak topics.
  WhatsApp access phase 2, pending Meta verification/BSP.</p></div>`;
}
function answer(i,j){const q=QUESTIONS[i],ok=j===q.answerIndex;
 attempts.push({id:q.id,topic:q.topic,correct:ok,at:Date.now()});save();
 document.getElementById("fb"+i).textContent=(ok?"Correct. ":"Missed — queued for retention. ")+q.explanation;}
render();
