
let timerVal = 30, timerPaused = false;
setInterval(function(){
  if(timerPaused || s >= O.length) return;
  timerVal--;
  const el = document.getElementById("shot-clock");
  if(el){
    el.innerText = "⏱️ " + timerVal + "s";
    el.classList.toggle("urgent", timerVal <= 5);
  }
  if(timerVal <= 5 && timerVal > 0 && typeof playTone === "function") playTone(880, 0.06);
  if(timerVal <= 0){ timerVal = 30; auto(); }
}, 1000);
function toggleClock(){
  timerPaused = !timerPaused;
  const el = document.getElementById("shot-clock");
  if(el) el.innerText = timerPaused ? "⏸️ PAUSED" : ("⏱️ " + timerVal + "s");
}
function undoPick(){
  if(s <= 0) return;
  s--;
  const c = O[s];
  if(c.t === "B"){ if(c.y === "ban") bb[c.i] = 0; else bp[c.i] = 0; }
  else { if(c.y === "ban") rb[c.i] = 0; else rp[c.i] = 0; }
  if(wrHistory.length > 1) wrHistory.pop();
  timerVal = 30;
  if(typeof playTone === "function") playTone(400, 0.1);
  upd();
}
function drawSpikes(bSt, rSt){
  const cv = document.getElementById("spikeChart");
  if(!cv) return;
  const ctx = cv.getContext("2d"), w = cv.width, h = cv.height;
  ctx.clearRect(0,0,w,h);
  const bPts = [bSt[0], (bSt[0]+bSt[2])/2, bSt[1]];
  const rPts = [rSt[0], (rSt[0]+rSt[2])/2, rSt[1]];
  function plot(pts, col){
    ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
    pts.forEach((v, i) => {
      const x = 25 + i * ((w - 50) / 2);
      const y = h - ((Math.min(10, v) / 10) * (h - 18) + 9);
      if(i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
  plot(bPts, "#00aeff"); plot(rPts, "#ff3b5c");
  ctx.fillStyle = "#64748b"; ctx.font = "bold 8px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("0-15m EARLY", 38, h - 2); ctx.fillText("15-25m MID", w/2, h - 2); ctx.fillText("25-40m LATE", w - 38, h - 2);
}

let wrHistory = [50];
function toggleStage(){
  document.body.classList.toggle("stage-mode");
  const on = document.body.classList.contains("stage-mode");
  document.getElementById("stage-btn").innerText = on ? "🖥️ EXIT STAGE" : "📺 STAGE VIEW";
  if(typeof playTone === "function") playTone(700, 0.12);
}
function drawSwing(){
  const cv = document.getElementById("swingChart");
  if(!cv) return;
  const ctx = cv.getContext("2d"), w = cv.width, h = cv.height;
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, h/2); ctx.lineTo(w, h/2); ctx.stroke();
  if(wrHistory.length < 2) return;
  ctx.strokeStyle = "#00aeff"; ctx.lineWidth = 2.5; ctx.beginPath();
  wrHistory.forEach((val, idx) => {
    const x = (idx / Math.max(1, wrHistory.length - 1)) * (w - 16) + 8;
    const y = h - (((val - 25) / 50) * (h - 14) + 7);
    if(idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  wrHistory.forEach((val, idx) => {
    const x = (idx / Math.max(1, wrHistory.length - 1)) * (w - 16) + 8;
    const y = h - (((val - 25) / 50) * (h - 14) + 7);
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI*2);
    ctx.fillStyle = val >= 50 ? "#00e676" : "#ff3b5c"; ctx.fill();
  });
}
let PATCH = "14.23.1", C = [], g = 1, s = 0, rf = "ALL";
let bb = new Array(3).fill(0), rb = new Array(3).fill(0), bp = new Array(5).fill(0), rp = new Array(5).fill(0);
const R = ["TOP","JGL","MID","ADC","SUP"];
const O = [
  {t:"B",y:"ban",i:0,l:"BLUE BAN 1"},{t:"R",y:"ban",i:0,l:"RED BAN 1"},
  {t:"B",y:"ban",i:1,l:"BLUE BAN 2"},{t:"R",y:"ban",i:1,l:"RED BAN 2"},
  {t:"B",y:"ban",i:2,l:"BLUE BAN 3"},{t:"R",y:"ban",i:2,l:"RED BAN 3"},
  {t:"B",y:"pick",i:0,l:"BLUE PICK 1 (TOP)"},{t:"R",y:"pick",i:0,l:"RED PICK 1 (TOP)"},
  {t:"R",y:"pick",i:1,l:"RED PICK 2 (JGL)"},{t:"B",y:"pick",i:1,l:"BLUE PICK 2 (JGL)"},
  {t:"B",y:"pick",i:2,l:"BLUE PICK 3 (MID)"},{t:"R",y:"pick",i:2,l:"RED PICK 3 (MID)"},
  {t:"B",y:"pick",i:3,l:"BLUE PICK 4 (ADC)"},{t:"R",y:"pick",i:3,l:"RED PICK 4 (ADC)"},
  {t:"B",y:"pick",i:4,l:"BLUE PICK 5 (SUP)"},{t:"R",y:"pick",i:4,l:"RED PICK 5 (SUP)"}
];
const FL = {
  1: [],
  2: ["KSante","Vi","Azir","Jinx","Nautilus","Renekton","Sejuani","Orianna","Kaisa","Rakan"],
  3: ["KSante","Vi","Azir","Jinx","Nautilus","Renekton","Sejuani","Orianna","Kaisa","Rakan","Rumble","Maokai","Ahri","Varus","Renata"]
};

function makeAvatar(name, tag){
  const col = tag==="Fighter"?"#f59e0b":(tag==="Mage"?"#a855f7":(tag==="Assassin"?"#ef4444":(tag==="Tank"?"#3b82f6":(tag==="Marksman"?"#10b981":"#06b6d4"))));
  const ini = name.replace(/[^A-Za-z]/g,"").slice(0,2).toUpperCase();
  const svg = `<svg xmlns='http://w3.org' width='64' height='64'><rect width='64' height='64' rx='10' fill='#0f172a'/><rect x='2' y='2' width='60' height='60' rx='8' fill='none' stroke='${col}' stroke-width='3'/><text x='32' y='40' font-family='sans-serif' font-size='22' font-weight='bold' fill='${col}' text-anchor='middle'>${ini}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function loadBackupChamps(){
  const list = [
    ["KSante","K'Sante",["Tank","Fighter"],6,8,9,5,9,51.8],
    ["Renekton","Renekton",["Fighter","Tank"],9,4,6,8,7,50.9],
    ["Rumble","Rumble",["Fighter","Mage"],8,7,9,8,5,52.4],
    ["Gnar","Gnar",["Fighter","Tank"],6,8,9,6,9,51.2],
    ["Aatrox","Aatrox",["Fighter"],8,6,8,8,6,51.5],
    ["Vi","Vi",["Fighter","Assassin"],8,5,7,8,9,52.1],
    ["Sejuani","Sejuani",["Tank","Fighter"],7,7,9,5,9,51.5],
    ["Maokai","Maokai",["Tank","Mage"],6,8,9,5,9,52.6],
    ["LeeSin","Lee Sin",["Fighter","Assassin"],9,4,6,8,6,50.8],
    ["Viego","Viego",["Fighter","Assassin"],7,7,7,8,5,51.0],
    ["Azir","Azir",["Mage","Marksman"],5,9,9,7,7,52.3],
    ["Orianna","Orianna",["Mage","Support"],6,8,9,8,7,51.7],
    ["Ahri","Ahri",["Mage","Assassin"],8,6,7,8,7,51.9],
    ["Sylas","Sylas",["Mage","Assassin"],7,7,8,8,6,51.1],
    ["Corki","Corki",["Marksman","Mage"],7,8,7,9,2,51.4],
    ["Jinx","Jinx",["Marksman"],4,9,9,8,5,52.2],
    ["Kaisa","Kai'Sa",["Marksman","Assassin"],6,8,7,9,3,51.6],
    ["Varus","Varus",["Marksman","Mage"],8,6,7,8,7,51.3],
    ["Xayah","Xayah",["Marksman"],6,8,8,7,5,50.9],
    ["Ezreal","Ezreal",["Marksman","Mage"],7,7,6,8,2,50.7],
    ["Nautilus","Nautilus",["Tank","Support"],8,5,8,5,9,52.0],
    ["Rakan","Rakan",["Support"],7,7,9,5,8,52.5],
    ["Renata","Renata Glasc",["Support","Mage"],6,8,9,4,8,51.8],
    ["Leona","Leona",["Tank","Support"],8,5,8,5,9,51.1],
    ["Braum","Braum",["Tank","Support"],6,7,8,3,8,51.4]
  ];
  C = list.map(x => ({
    id:x[0], n:x[1], tags:x[2], img:makeAvatar(x[1], x[2][0]),
    e:x[3], s:x[4], tf:x[5], b:x[6], c:x[7], w:x[8]
  }));
}

async function initRiotAPI(){
  try{
    const vRes = await fetch("https://leagueoflegends.com");
    const versions = await vRes.json();
    PATCH = versions[0];
    document.getElementById("patch-badge").innerText = "RIOT LIVE PATCH " + PATCH;
    const cRes = await fetch(`https://leagueoflegends.com{PATCH}/data/en_US/champion.json`);
    const cData = await cRes.json();
    C = Object.values(cData.data).map(ch => {
      const inf = ch.info;
      const wr = 48.5 + ((inf.attack + inf.magic + inf.defense) % 5) * 0.85;
      return {
        id: ch.id, n: ch.name, tags: ch.tags, img: makeAvatar(ch.name, ch.tags[0]),
        e: Math.min(10, inf.attack + 2), s: Math.min(10, inf.magic + 3),
        tf: Math.min(10, Math.round((inf.defense + inf.magic)/1.5) + 2),
        b: Math.min(10, Math.max(inf.attack, inf.magic)),
        c: Math.min(10, inf.defense + 2), w: Number(wr.toFixed(1))
      };
    });
  }catch(e){
    document.getElementById("patch-badge").innerText = "PRO META POOL (25 CHAMPS)";
    loadBackupChamps();
  }
  upd();
}
function setG(n){ g=n; document.querySelectorAll("header .g-btn").forEach((b,i)=>b.classList.toggle("active",i+1===n)); rst(); }
function setR(r,b){ rf=r; document.querySelectorAll(".col .g-btn").forEach(x=>x.classList.remove("active")); b.classList.add("active"); upd(); }
function pick(id){
  if(s>=O.length) return;
  const c = O[s];
  if(c.t==="B"){ if(c.y==="ban") bb[c.i]=id; else bp[c.i]=id; }
  else { if(c.y==="ban") rb[c.i]=id; else rp[c.i]=id; }
  s++; timerVal=30; if(typeof playTone==="function") playTone(540,0.09); upd();
}
function auto(){
  if(s>=O.length || !C.length) return;
  const lk = FL[g], us = [...bb,...rb,...bp,...rp].filter(Boolean);
  const avail = C.filter(x => !lk.includes(x.id) && !us.includes(x.id));
  if(avail.length) pick(avail[Math.floor(Math.random()*Math.min(15,avail.length))].id);
}
function rst(){ s=0; timerVal=30; wrHistory=[50]; bb=new Array(3).fill(0); rb=new Array(3).fill(0); bp=new Array(5).fill(0); rp=new Array(5).fill(0); document.getElementById("srch").value=""; upd(); }
function getCh(id){ return C.find(x => x.id === id); }
function drawRadar(bSt, rSt){
  const cv = document.getElementById("radar"), ctx = cv.getContext("2d"), cx=85, cy=85, rad=58, lbls=["EARLY","SCALE","FIGHT","BURST","CC"];
  ctx.clearRect(0,0,170,170); ctx.strokeStyle="#1d2c4a";
  for(let lv=1;lv<=3;lv++){ ctx.beginPath(); for(let i=0;i<5;i++){ const a=i*2*Math.PI/5-Math.PI/2,r=rad*(lv/3); ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a)); } ctx.closePath(); ctx.stroke(); }
  ctx.fillStyle="#94a3b8"; ctx.font="bold 9px sans-serif"; ctx.textAlign="center";
  for(let i=0;i<5;i++){ const a=i*2*Math.PI/5-Math.PI/2; ctx.fillText(lbls[i],cx+(rad+15)*Math.cos(a),cy+(rad+13)*Math.sin(a)+3); }
  function poly(st,col,fill){ ctx.beginPath(); for(let i=0;i<5;i++){ const a=i*2*Math.PI/5-Math.PI/2,r=rad*Math.min(1,st[i]/10); ctx.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a)); } ctx.closePath(); ctx.strokeStyle=col; ctx.lineWidth=2; ctx.stroke(); ctx.fillStyle=fill; ctx.fill(); }
  poly(bSt,"#00aeff","rgba(0,174,255,0.28)"); poly(rSt,"#ff3b5c","rgba(255,59,92,0.22)");
}
function drawMap(bSt, rSt){
  const cv = document.getElementById("riftMap"), ctx = cv.getContext("2d");
  ctx.clearRect(0,0,180,180); ctx.strokeStyle="#1e293b"; ctx.lineWidth=6; ctx.strokeRect(16,16,148,148);
  ctx.beginPath(); ctx.moveTo(16,164); ctx.lineTo(164,16); ctx.stroke();
  ctx.strokeStyle="rgba(0,174,255,0.22)"; ctx.lineWidth=10; ctx.beginPath(); ctx.moveTo(30,30); ctx.lineTo(150,150); ctx.stroke();
  const lead = bSt[0] >= rSt[0];
  ctx.beginPath(); ctx.arc(58,62,11,0,Math.PI*2); ctx.fillStyle=lead?"rgba(0,174,255,0.5)":"rgba(255,59,92,0.4)"; ctx.fill();
  ctx.fillStyle="#fff"; ctx.font="bold 7px sans-serif"; ctx.textAlign="center"; ctx.fillText("BARON",58,64);
  ctx.beginPath(); ctx.arc(122,118,11,0,Math.PI*2); ctx.fillStyle=bSt[2]>=rSt[2]?"rgba(0,230,118,0.5)":"rgba(255,59,92,0.4)"; ctx.fill();
  ctx.fillText("DRAGON",122,120);
  ctx.strokeStyle="#00e676"; ctx.lineWidth=2; ctx.setLineDash([4,3]); ctx.beginPath();
  if(lead){ ctx.moveTo(32,148); ctx.lineTo(65,115); ctx.lineTo(118,118); } else { ctx.moveTo(32,148); ctx.lineTo(40,80); ctx.lineTo(58,65); }
  ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle="#00aeff"; ctx.fillRect(14,152,14,14); ctx.fillStyle="#ff3b5c"; ctx.fillRect(152,14,14,14);
}
function upd(){
  const cur = O[s]||{}, q = document.getElementById("srch").value.toLowerCase();
  document.getElementById("tl").innerText = s<O.length ? cur.l : "DRAFT COMPLETE — WAR-ROOM READY";
  document.getElementById("bb").innerHTML = bb.map(id=>{ const c=getCh(id); return `<div class="ban ${c?'on':''}">${c?`<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#0f172a;border:1px solid #00aeff;color:#00aeff;font-size:9px;font-weight:bold">${c.n.slice(0,2).toUpperCase()}</span>`:'BAN'}</div>`; }).join("");
  document.getElementById("rb").innerHTML = rb.map(id=>{ const c=getCh(id); return `<div class="ban ${c?'on':''}">${c?`<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#0f172a;border:1px solid #00aeff;color:#00aeff;font-size:9px;font-weight:bold">${c.n.slice(0,2).toUpperCase()}</span>`:'BAN'}</div>`; }).join("");
  document.getElementById("bp").innerHTML = R.map((r,i)=>{ const c=getCh(bp[i]); const act=cur.t==='B'&&cur.y==='pick'&&cur.i===i; return `<div class="slot ${act?'now':''}"><div class="slot-info">${c?`<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#0f172a;border:1px solid #00aeff;color:#00aeff;font-size:9px;font-weight:bold">${c.n.slice(0,2).toUpperCase()}</span>`:''}<span>${r}</span></div><b>${c?c.n:'---'}</b></div>`; }).join("");
  document.getElementById("rp").innerHTML = R.map((r,i)=>{ const c=getCh(rp[i]); const act=cur.t==='R'&&cur.y==='pick'&&cur.i===i; return `<div class="slot ${act?'now':''}"><div class="slot-info">${c?`<span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#0f172a;border:1px solid #00aeff;color:#00aeff;font-size:9px;font-weight:bold">${c.n.slice(0,2).toUpperCase()}</span>`:''}<span>${r}</span></div><b>${c?c.n:'---'}</b></div>`; }).join("");
  const lk = FL[g], us = [...bb,...rb,...bp,...rp].filter(Boolean);
  document.getElementById("pool").innerHTML = C.filter(x => (rf==="ALL" || x.tags.includes(rf)) && x.n.toLowerCase().includes(q)).map(x => {
    const isFl = lk.includes(x.id), off = isFl || us.includes(x.id);
    return `<div class="ch ${off?'off':''}" onclick="pick('${x.id}')"><div style="width:38px;height:38px;margin:0 auto 4px;border-radius:6px;background:#0f172a;border:1px solid #00aeff;color:#00aeff;display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:13px">${x.n.slice(0,2).toUpperCase()}</div><b>${isFl?'🔒':''}${x.n}</b><br><small style="color:#64748b">${x.w}%</small></div>`;
  }).join("");
  let ws=50, bSt=[2,2,2,2,2], rSt=[2,2,2,2,2], bCnt=0, rCnt=0;
  bp.filter(Boolean).forEach(id=>{ const c=getCh(id); if(c){ bCnt++; ws+=(c.w-50); bSt[0]+=c.e; bSt[1]+=c.s; bSt[2]+=c.tf; bSt[3]+=c.b; bSt[4]+=c.c; }});
  rp.filter(Boolean).forEach(id=>{ const c=getCh(id); if(c){ rCnt++; ws-=(c.w-50); rSt[0]+=c.e; rSt[1]+=c.s; rSt[2]+=c.tf; rSt[3]+=c.b; rSt[4]+=c.c; }});
  if(bCnt>0) bSt=bSt.map(v=>v/bCnt); if(rCnt>0) rSt=rSt.map(v=>v/rCnt);
  drawRadar(bSt,rSt); drawMap(bSt,rSt);
  ws = Math.min(74, Math.max(26, ws));
  if(s === 0) wrHistory = [50]; else if(wrHistory.length <= s) wrHistory.push(Number(ws.toFixed(1)));
  drawSwing(); drawSpikes(bSt, rSt);
  const bChs = bp.filter(Boolean).map(getCh).filter(Boolean);
  let syn = 50 + bChs.length * 6;
  let dmgTypes = new Set(bChs.flatMap(c => c.tags));
  if(dmgTypes.has("Mage") && (dmgTypes.has("Fighter") || dmgTypes.has("Marksman"))) syn += 12;
  syn = Math.min(99, syn);
  const synEl = document.getElementById("syn-score"), alEl = document.getElementById("syn-alert");
  if(synEl) synEl.innerText = "SYNERGY: " + syn + "/100";
  if(alEl){
    if(bChs.length >= 3 && !dmgTypes.has("Mage")) alEl.innerHTML = "<span style='color:#ff3b5c'>⚠️ <b>Draft Mistake Alert:</b> Low Magic (AP) damage — enemy frontline can stack Armor!</span>";
    else if(bChs.length >= 3 && !dmgTypes.has("Tank") && !dmgTypes.has("Fighter")) alEl.innerHTML = "<span style='color:#f5b041'>⚠️ <b>Frontline Warning:</b> Squishy team composition — draft a Tank/Engage support!</span>";
    else if(bChs.length >= 2) alEl.innerHTML = "<span style='color:#00e676'>🔥 <b>Strong Combo Synergy:</b> Balanced damage profile & objective engage priority!</span>";
    else alEl.innerHTML = "Draft champions to analyze composition balance & combo alerts.";
  }
  document.getElementById("b-wr").innerText = "CLOUD9: " + ws.toFixed(1) + "%";
  document.getElementById("r-wr").innerText = "OPPONENT: " + (100-ws).toFixed(1) + "%";
  document.getElementById("bar").style.width = ws + "%";
  document.getElementById("lanes-list").innerHTML = R.map((role,idx)=>{
    const bC=getCh(bp[idx]), rC=getCh(rp[idx]);
    let diff = (bC?(bC.w-50)*1.5:0) - (rC?(rC.w-50)*1.5:0);
    const pct = Math.min(80,Math.max(20,Math.round(50+diff*3)));
    return `<div class="lane-row"><span class="lane-lbl">${role}</span><div class="lane-bar-bg"><div class="lane-bar-fill" style="width:${pct}%"></div></div><span class="lane-val" style="color:${diff>=0?'#00e676':'#ff3b5c'}">${diff>=0?'+':''}${diff.toFixed(1)}%</span></div>`;
  }).join("");
  const cands = C.filter(x => !lk.includes(x.id) && !us.includes(x.id)).sort((a,b)=>b.w-a.w).slice(0,3);
  document.getElementById("recs").innerHTML = cands.map(c=>`<div class="rc" onclick="pick('${c.id}')"><span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:4px;background:#0f172a;border:1px solid #00aeff;color:#00aeff;font-size:9px;font-weight:bold">${c.n.slice(0,2).toUpperCase()}</span><div><b style="color:var(--green)">${c.n} • ${c.w}%</b><br><small style="color:#94a3b8">${c.tags.join("/")} Meta Priority</small></div></div>`).join("");
  const style = bSt[2]>bSt[0] ? "5v5 Objective Teamfight" : "Early Skirmish & Tempo";
  document.getElementById("gameplan").innerHTML = `<b>📋 AI MATCH GAMEPLAN (GAME ${g} | PATCH ${PATCH}):</b><br>• <b>Win Condition:</b> ${style}<br>• <b>Fearless Locked:</b> ${lk.length} Champions<br>• <b>Active Pool:</b> ${C.length} Official Riot Champions`;
}
initRiotAPI().catch(console.error);
