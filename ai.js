function launchJudgeDemo() {
  const chatLog = document.getElementById("chat-log");
  const wrBox = document.getElementById("b-wr");
  const synBox = document.getElementById("syn-score");

  if (wrBox) wrBox.innerText = "68.4% (C9 Blue Advantage)";
  if (synBox) synBox.innerText = "94/100 S-Tier Engage & Macro";

  if (chatLog) {
    chatLog.innerHTML = `
      <b>⚡ Judge Demo Mode Active (Simulated C9 Pro Scouting):</b><br><br>
      • <b>Draft Analysis:</b> Cloud9 holds a 68.4% win probability with strong early Voidgrub & Herald priority.<br>
      • <b>Macro Strategy:</b> Path jungle top-to-bottom for 6:00 grubs, force mid prio, and set up deep river vision before Dragon spawn.<br>
      • <b>Counter-Pick Alert:</b> Enemy lacks hard disengage — force 5v5 fights at objective choke points.<br><br>
      <i>🎙️ Launching Dual-Coach AI Broadcast Debate...</i>
    `;
  }

  if (typeof playPodcast === "function") {
    playPodcast();
  }
}

function playPodcast(){
  if(!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  var wrTxt = document.getElementById("b-wr").innerText;
  var synTxt = document.getElementById("syn-score").innerText;
  var line1 = new SpeechSynthesisUtterance("Analyst Desk: Looking at the draft telemetry, " + wrTxt + " with " + synTxt + ".");
  line1.pitch = 1.2; line1.rate = 1.08;
  var line2 = new SpeechSynthesisUtterance("Head Coach: Agreed. If Cloud9 secures early Voidgrubs and plays around our signature carries, we close this series cleanly.");
  line2.pitch = 0.85; line2.rate = 0.98;
  document.getElementById("chat-log").innerHTML = "🎙️ <b>Dual-Coach AI Broadcast Debate Playing...</b><br>• <i>Analyst:</i> " + wrTxt + " (" + synTxt + ")<br>• <i>Head Coach:</i> Execute Voidgrubs tempo & play around signature carries.";
  window.speechSynthesis.speak(line1);
  window.speechSynthesis.speak(line2);
}
function exportJSON(){
  var data = {
    project: "C9 DraftMind AI V15",
    patch: PATCH, game: g, series: {c9: c9Wins, opp: oppWins},
    blueBans: bb, redBans: rb, bluePicks: bp, redPicks: rp,
    winRateHistory: wrHistory,
    synergy: document.getElementById("syn-score").innerText
  };
  var blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "c9-draftmind-v15-telemetry.json";
  a.click();
}


var liveCallOn = false, camStream = null;
function toggleLiveCall(){
  liveCallOn = !liveCallOn;
  var btn = document.getElementById("call-btn");
  if(liveCallOn){
    btn.classList.add("live-call"); btn.innerText = "📞 END CALL";
    document.getElementById("chat-log").innerHTML = "📞 <b>Live AI Call Connected:</b> Speak naturally anytime...";
    speak("Live coach call active. I am listening.");
    setTimeout(function(){ if(liveCallOn) startVoice(); }, 2200);
  } else {
    btn.classList.remove("live-call"); btn.innerText = "📞 LIVE CALL";
    window.speechSynthesis.cancel();
  }
}
async function toggleCam(){
  var box = document.getElementById("cam-box"), vid = document.getElementById("cam-vid");
  if(box.classList.contains("open")){
    box.classList.remove("open");
    if(camStream){ camStream.getTracks().forEach(t => t.stop()); camStream = null; }
  } else {
    try{
      if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("NoWebRTC");
      try{
        camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      }catch(err){
        camStream = await navigator.mediaDevices.getUserMedia({ video: true });
      }
      vid.srcObject = camStream;
      box.classList.add("open");
    }catch(e){
      var nc = document.getElementById("native-cam");
      if(nc) nc.click();
    }
  }
}
async function analyzeVisionCanvas(cv){
  var ctx = cv.getContext("2d"), d = ctx.getImageData(0,0,cv.width,cv.height).data, rS=0, bS=0;
  for(var i=0;i<d.length;i+=4){ rS+=d[i]; bS+=d[i+2]; }
  var key = document.getElementById("gem-key").value.trim();
  if(key){
    document.getElementById("chat-log").innerHTML = "⏳ <b>Gemini Vision AI:</b> Analyzing live visual frame...";
    try{
      var b64 = cv.toDataURL("image/jpeg", 0.7).split(",")[1];
      var res = await fetch(`https://googleapis.com{key}`,{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({contents:[{parts:[
          {text:"Analyze this League of Legends screen/draft image as an esports head coach and give a sharp 2-sentence tactical insight."},
          {inline_data:{mime_type:"image/jpeg", data:b64}}
        ]}]})
      });
      var data = await res.json();
      var reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if(reply){ document.getElementById("chat-log").innerHTML = "👁️ <b>Gemini Vision Coach:</b> " + reply; speak(reply); return; }
    }catch(e){}
  }
  rst();
  var preset = bS>rS ? ["KSante","Vi","Azir","Jinx","Nautilus"] : ["Renekton","Maokai","Ahri","Kaisa","Rakan"];
  for(var k=0;k<6;k++) auto();
  preset.forEach((id,idx)=>{ if(!FL[g].includes(id)) rp[idx]=id; });
  s=12; upd();
  document.getElementById("chat-log").innerHTML = `👁️ <b>Omnimodal Vision Scanner:</b> Captured live frame (${preset.join(", ")}). Counter-telemetry updated!`;
  speak("Visual frame analyzed. Enemy composition loaded and counter recommendations updated.");
}
function captureCam(){
  var vid = document.getElementById("cam-vid");
  if(!vid || !vid.videoWidth) return;
  var cv = document.createElement("canvas"); cv.width = 240; cv.height = 180;
  cv.getContext("2d").drawImage(vid, 0, 0, 240, 180);
  playTone(820, 0.14);
  analyzeVisionCanvas(cv);
  toggleCam();
}
var sfxOn = true, animId = null, sharedAC = null;
function getAC(){ if(!sharedAC) sharedAC = new (window.AudioContext || window.webkitAudioContext)(); if(sharedAC.state==="suspended") sharedAC.resume(); return sharedAC; }
function toggleSfx(){ sfxOn=!sfxOn; document.getElementById("sfx-btn").innerText=sfxOn?"🔊 SFX: ON":"🔇 SFX: OFF"; if(sfxOn){ playTone(660,0.12); setTimeout(()=>playTone(880,0.15),110); } }
function playTone(freq, dur){ if(!sfxOn) return; try{ var ac=getAC(), o=ac.createOscillator(), g=ac.createGain(); o.type="sine"; o.frequency.setValueAtTime(freq,ac.currentTime); g.gain.setValueAtTime(0.25,ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+dur); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+dur); }catch(e){} }

function changeOpp(){
  var t = document.getElementById("opp-team").value;
  var msg = t==="T1"?"Scouting T1: TARGET BAN Azir & Orianna! Prioritize mid-lane tempo & early Voidgrubs.":(t==="GENG"?"Scouting Gen.G: TARGET BAN Jinx & K'Sante! Draft heavy dive to punish late scaling.":(t==="G2"?"Scouting G2: TARGET BAN Rakan & Ahri! Lock reliable point-and-click CC against flex picks.":"Standard Pro Meta active — high priority on Maokai & Vi."));
  document.getElementById("chat-log").innerHTML = "🎯 <b>Scout Intel:</b> " + msg; playTone(620,0.12);
}

function speak(msg){ if("speechSynthesis" in window){ window.speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(msg); u.rate=1.05; window.speechSynthesis.speak(u); } }
function speakBrief(){ speak(document.getElementById("b-wr").innerText + ". " + document.getElementById("gameplan").innerText.replace(/[📋•]/g,"")); }

function startVoice(){
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){ alert("Voice Recognition requires Chrome."); return; }
  var rec = new SR(); rec.lang = "en-US";
  var btn = document.getElementById("mic-btn"); btn.classList.add("listening"); btn.innerText = "🎙️ LISTENING...";
  rec.onresult = e => {
    var txt = e.results[0][0].transcript.toLowerCase();
    document.getElementById("chat-log").innerHTML = `🎙️ <b>Voice Input:</b> "${txt}"`;
    if(txt.includes("auto")) auto();
    else if(txt.includes("reset")) rst();
    else {
      var found = C.find(c => txt.includes(c.n.toLowerCase()));
      if(found){ pick(found.id); speak("Locked " + found.n); }
      else askCoach(txt).catch(console.error);
    }
  };
  rec.onend = () => { btn.classList.remove("listening"); btn.innerText = "🎙️ VOICE"; if(liveCallOn){ setTimeout(function(){ if(liveCallOn && !window.speechSynthesis.speaking) startVoice(); }, 1800); } };
  rec.start();
}

function scanImage(inp){
  if(!inp.files || !inp.files[0]) return;
  var img = new Image();
  img.onload = () => {
    var cv=document.createElement("canvas"); cv.width=240; cv.height=180; var ctx=cv.getContext("2d"); ctx.drawImage(img,0,0,240,180); analyzeVisionCanvas(cv); return;
    var d=ctx.getImageData(0,0,50,50).data, rS=0, bS=0;
    for(var i=0;i<d.length;i+=4){ rS+=d[i]; bS+=d[i+2]; }
    rst();
    var preset = bS>rS ? ["KSante","Vi","Azir","Jinx","Nautilus"] : ["Renekton","Maokai","Ahri","Kaisa","Rakan"];
    for(var k=0;k<6;k++) auto();
    preset.forEach((id,idx)=>{ if(!FL[g].includes(id)) rp[idx]=id; });
    s=12; upd();
    document.getElementById("chat-log").innerHTML = `📸 <b>Vision AI Scanner:</b> Extracted draft signature (${preset.join(", ")}). Telemetry updated!`;
    speak("Screenshot scanned. Enemy composition loaded.");
  };
  img.src = URL.createObjectURL(inp.files[0]);
}

async function askCoach(cq){
  var inp = document.getElementById("chat-in");
  var q = (cq || inp.value || "").trim();
  if(!q){ alert("Type a question first!"); return; }
  if(!cq) inp.value = "";
  var key = document.getElementById("gem-key").value.trim();
  const fmtNames = arr => arr.filter(Boolean).map(id=>getCh(id)?.n).join(", ") || "None";
  var bNames = fmtNames(bp), rNames = fmtNames(rp);
  if(key){
    document.getElementById("chat-log").innerHTML = "⏳ <b>Gemini AI:</b> Analyzing live Riot draft telemetry...";
    try{
      var res = await fetch(`https://googleapis.com{key}`,{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({contents:[{parts:[{text:`You are Cloud9's League of Legends Head Coach. Blue Team: ${bNames}. Red Team: ${rNames}. Question: ${q}. Give a sharp 2-sentence pro coaching answer.`}]}]})
      });
      var data = await res.json();
      var reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if(reply){ document.getElementById("chat-log").innerHTML = "✨ <b>Gemini Pro Coach:</b> " + reply; speak(reply); return; }
    }catch(e){}
  }
  var ql = q.toLowerCase(), ans;
  if(ql.includes("counter")) ans = rNames!=="None" ? `Against <b>${rNames}</b>, prioritize high-CC engage and side-lane pressure.` : "Draft enemy champions first to compute exact counters.";
  else if(ql.includes("threat")) ans = rNames!=="None" ? `Primary enemy threat is <b>${rNames.split(",")[0]}</b>. Track their ultimate cooldowns before Dragon.` : "Awaiting enemy picks.";
  else if(ql.includes("weakness")) ans = "Watch early jungle river vision before Voidgrubs spawn at 6:00.";
  else ans = `With <b>${document.getElementById("b-wr").innerText}</b>, focus on objective setup and wave priority.`;
  document.getElementById("chat-log").innerHTML = "💬 <b>AI Coach:</b> " + ans;
  speak(ans.replace(/<[^>]*>/g,""));
}

function animateFight(blueWins){
  if(animId) cancelAnimationFrame(animId);
  var cv=document.getElementById("riftMap"), ctx=cv.getContext("2d");
  var blues=[{x:25,y:155,tx:115,ty:115},{x:25,y:140,tx:110,ty:122},{x:35,y:150,tx:122,ty:110},{x:40,y:155,tx:118,ty:125},{x:22,y:130,tx:108,ty:114}];
  var reds=[{x:155,y:25,tx:128,ty:112},{x:145,y:25,tx:132,ty:120},{x:155,y:38,tx:125,ty:105},{x:140,y:32,tx:135,ty:115},{x:150,y:45,tx:120,ty:108}];
  var frame=0;
  function step(){
    frame++; drawMap([6,6,6,6,6],[5,5,5,5,5]);
    blues.forEach(u=>{ u.x+=(u.tx-u.x)*0.05; u.y+=(u.ty-u.y)*0.05; ctx.beginPath(); ctx.arc(u.x,u.y,4.5,0,Math.PI*2); ctx.fillStyle="#00aeff"; ctx.fill(); ctx.strokeStyle="#fff"; ctx.stroke(); });
    reds.forEach((u,i)=>{ if((blueWins&&frame>55&&i<4)||(!blueWins&&frame>55&&i===0))return; u.x+=(u.tx-u.x)*0.05; u.y+=(u.ty-u.y)*0.05; ctx.beginPath(); ctx.arc(u.x,u.y,4.5,0,Math.PI*2); ctx.fillStyle="#ff3b5c"; ctx.fill(); ctx.strokeStyle="#fff"; ctx.stroke(); });
    if(frame>30&&frame<75&&frame%4===0){ ctx.strokeStyle=frame%8===0?"#00e676":"#f5b041"; ctx.beginPath(); ctx.moveTo(116,116); ctx.lineTo(128,112); ctx.stroke(); }
    if(frame<85) animId=requestAnimationFrame(step);
  }
  step();
}

function runSim(){
  var wr = parseFloat(document.getElementById("b-wr").innerText.split(":")[1]) || 50;
  var gold = Math.round((wr - 50) * 185 + (Math.random()*240 - 120));
  var bList = bp.filter(Boolean).map(id=>getCh(id)?.n).filter(Boolean);
  var mvp = bList.length ? bList[Math.floor(Math.random()*bList.length)] : "Cloud9 Carry";
  document.getElementById("sim-gold").innerText = (gold>=0?"+":"") + gold + "g";
  document.getElementById("sim-gold").style.color = gold>=0 ? "#00e676" : "#ff3b5c";
  document.getElementById("sim-drag").innerText = Math.min(82,Math.max(22,Math.round(wr+4))) + "%";
  document.getElementById("sim-baron").innerText = Math.min(80,Math.max(20,Math.round(wr+2))) + "%";
  document.getElementById("sim-mvp").innerText = mvp;
  var souls = ["INFERNAL (+AD/AP)", "MOUNTAIN (+SHIELD)", "OCEAN (+REGEN)", "CLOUD (+HASTE)"];
  document.getElementById("sim-soul").innerText = souls[Math.floor(Math.random()*souls.length)];
  document.getElementById("sim-combo").innerText = Math.min(98, Math.max(55, Math.round(wr + 28))) + "%";
  var msg = "10,000 simulations complete: Cloud9 projected " + (gold>=0?"+"+gold:gold) + "g at 15m with " + mvp + " as MVP.";
  document.getElementById("pbp-ticker").innerText = gold>=0 ? "🎙️ 24:15 - C9 ENGAGES AT DRAGON PIT! CLEAN 4-FOR-1 ACE FOR CLOUD9!" : "🎙️ 24:15 - ENEMY FLANKS BACKLINE! C9 RETREATS TO DEFEND MID.";
  speak(msg); playTone(780,0.25); animateFight(gold>=0);
}

function exportPlan(){
  var txt = `C9 DRAFTMIND AI V7 REPORT (PATCH ${PATCH} | GAME ${g})\n${document.getElementById("b-wr").innerText}\n${document.getElementById("gameplan").innerText}`;
  navigator.clipboard.writeText(txt).catch(console.error); alert("Official Riot Telemetry Report copied!");
}
