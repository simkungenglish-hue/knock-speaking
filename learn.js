/* 새 학습(Day 1~5): 복습 → 듣기 → 따라 말하기 → 바꿔 말하기 → 대화 → 보내기. 한 화면에 한 가지 일만 한다.
   문장 자료(rows)에 tail이 있는 Day만 이 화면으로 열린다. 문장·소리는 서버에서 받고, 그림(p/dNN/)만 이 폴더에 있다.
   진도는 P.heard(선생님 현황판이 읽는 값: 듣기 1, 따라 말하기 2, 대화 3)와 P.swap["Day-step"], P.swap["Day-rev"]에 남긴다.
   선생님이 「학습 지우기」를 누르면 "Day-"로 시작하는 값이 모두 지워져서 처음부터 다시 하게 된다. */
const Learn = (() => {
const STEP=[["듣기","따라 말하기","바꿔 말하기","대화","보내기"],["그림 고르기","짝 찾기","보고 말하기"]];
const app=()=>$("#app");
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a4 4 0 0 0 4-4V6a4 4 0 0 0-8 0v5a4 4 0 0 0 4 4zm7-4a7 7 0 0 1-6 6.9V22h-2v-4.1A7 7 0 0 1 5 11h2a5 5 0 0 0 10 0h2z"/></svg>';

/* 문장 하나 = {d: Day, i: 0~6, r: 자료, u: 소리 주소} */
const items=(d,c)=>c.rows.map((r,i)=>({d,i,r,u:c.audio}));
const src=(x,k)=>x.u[pad(x.i+1)+k];
const img=(x,k="")=>`p/d${pad(x.d)}/${pad(x.i+1)}${k}.jpg`;
const ko=t=>esc(t.replace(/ \/ .*/,""));   // 뜻에 "/" 뒤 설명이 붙어 있으면 앞부분만 쓴다
const isNew=c=>!!(c&&c.rows&&c.rows[0]&&c.rows[0].tail);

/* 화면을 나가거나 다른 단계로 가면 하던 흐름을 모두 멈춘다 */
let run=0,on=false,pickOff=[]; const STOP=Symbol("stop");
const guard=(id,p)=>p.then(v=>{if(id!==run)throw STOP;return v;});

/* ---------- 소리: 아이폰에서도 이어서 나오도록 오디오 하나를 계속 쓴다 ---------- */
const au=new Audio(); let auDone=null,auT=null,bad=0;
function hush(){clearInterval(auT);au.onended=au.onerror=null;au.pause();if(auDone){const d=auDone;auDone=null;d();}}
function playSrc(url,{rate=1,until=0}={}){hush();return new Promise(res=>{auDone=res;const end=()=>{if(auDone===res)hush();};
  if(!url){end();return;}
  au.onended=end;au.onerror=()=>{if(auDone!==res)return;if(!bad++)toast("소리를 불러오지 못했어요. 인터넷을 확인해 주세요.");end();};
  au.src=url;au.defaultPlaybackRate=au.playbackRate=rate;
  if(until)auT=setInterval(()=>{if(au.currentTime>=until)end();},15);
  au.play().catch(e=>{if(e.name!=="AbortError")end();});});}
const play=(x,k,o)=>playSrc(src(x,k),o);
const SILENT="data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==";

/* ---------- 마이크: 말소리가 나면 듣고, 말이 끝나면 알아서 멈춘다 ---------- */
let ms=null,ac=null,an=null,noMic=false,takes={},stopTurn=null;
async function micOn(){
  if(ms||noMic)return;
  try{ms=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    ac=new (window.AudioContext||window.webkitAudioContext)();await ac.resume();an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(ms).connect(an);}
  catch(e){micOff();noMic=true;if(part||step<4)toast("마이크가 꺼져 있어서 녹음 없이 해 볼게요.");}
}
function micOff(){if(ms){ms.getTracks().forEach(t=>t.stop());ms=null;}if(ac){ac.close().catch(()=>{});ac=null;an=null;}}
const vol=()=>{const b=new Float32Array(an.fftSize);an.getFloatTimeDomainData(b);let s=0;for(const x of b)s+=x*x;return Math.sqrt(s/b.length);};
// 말할 차례 한 번. rec=true면 녹음도 한다 → {heard, take:{blob,url}}
function turn({rec=false,max=6000}={}){
  if(noMic||!ms)return sleep(2600).then(()=>({heard:true,take:null}));
  return new Promise(res=>{const t0=performance.now(),my=run;let heard=0,last=0,mr=null,ch=[],peak=0;
    if(rec){const mime=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(m=>MediaRecorder.isTypeSupported(m))||"";
      mr=new MediaRecorder(ms,mime?{mimeType:mime}:{});mr.ondataavailable=e=>e.data.size&&ch.push(e.data);mr.start();}
    const done=()=>{if(!stopTurn)return;clearInterval(iv);stopTurn=null;const h=heard>=120||peak>.05;
      if(!mr){res({heard:h,take:null});return;}
      mr.onstop=()=>{const blob=new Blob(ch,{type:mr.mimeType||"audio/webm"}),ok=h&&blob.size>=800;res({heard:ok,take:ok?{blob,url:URL.createObjectURL(blob),path:null}:null});};mr.stop();};
    stopTurn=done;
    const iv=setInterval(()=>{if(my!==run){done();return;}const v=vol(),now=performance.now();peak=Math.max(peak,v);
      const m=$(".lmic");if(m)m.style.setProperty("--v",Math.min(1,v*9).toFixed(2));
      if(v>.018){heard+=50;last=now;}
      if((heard>=120&&now-last>1100)||now-t0>max+(heard?3000:0))done();},50);});
}

/* ---------- 틀 ---------- */
let part=0,step=0;
const reached=()=>tests[day]?4:(P.swap[day+"-step"]||0);
function frame(guide,body,foot,frac=0){
  const open=i=>i<step||(part===0&&i<=reached())||!!lsGet("nk-trial");   // 아직 안 배운 단계로는 건너뛰지 못한다(선생님 체험은 어디든)
  app().className="nl";
  app().innerHTML=`<header class="lbar"><button class="lx" data-lx aria-label="나가기">✕</button><nav class="lsteps" aria-label="학습 순서">${STEP[part].map((n,i)=>`<button data-ls="${i}" ${open(i)?"":"disabled"} class="${i===step?"now":""}" style="--w:${i<step?100:i===step?Math.round(frac*100):0}%"><i></i>${n}</button>`).join("")}</nav></header>
  <div class="lguide"><img src="p/guide.jpg" alt=""><p id="lg" aria-live="polite">${guide}</p></div><main class="lstage">${body}</main><div class="lfoot" id="lft">${foot||""}</div>`;
}
const say=t=>{$("#lg").innerHTML=t;}, foot=h=>{$("#lft").innerHTML=h;};
const NEXT=`<button class="lbtn go" data-a="n">다음</button>`;
const pick=sel=>new Promise(r=>{const el=app(),h=e=>{const b=e.target.closest(sel);if(b&&!b.disabled){el.removeEventListener("click",h);r(b);}};el.addEventListener("click",h);pickOff.push(()=>el.removeEventListener("click",h));});
const sentence=(r,n)=>{const w=r.en.split(" "),k=Math.max(0,w.length-n);return (k?`<span class="off">${esc(w.slice(0,k).join(" "))}</span> `:"")+`<span class="on">${esc(w.slice(k).join(" "))}</span>`;};
const slotted=t=>esc(t).replace(/\{(.+?)\}/,(_,w)=>`<span class="lslot">${w}</span>`);
const live=label=>`<div class="lturn"><button class="lmic live" data-stop aria-label="다 말했어요">${MIC}</button>${label}</div>`;
const pic=(x,c="")=>`<img class="lpic ${c}" src="${img(x)}" alt="${ko(x.r.ko)}">`;
const bump=(x,n)=>{const k=x.d+"-"+x.i;if((P.heard[k]||0)<n){P.heard[k]=n;saveSoon();}};
/* 힌트: 첫 소리 → 첫 단어 → 전체 */
function hints(x){const w=x.r.en.split(" "),t=x.r.times[0],H=[];
  if(t[1]-t[0]>.28)H.push([w[0][0]+" …",t[0]+(t[1]-t[0])*.5]);
  if(w.length>1)H.push([w[0]+" …",t[1]]);H.push([x.r.en,0]);return H;}

/* 영어로 말하고 녹음하기. 힌트는 눌러야 나온다 */
async function speak(id,x,kind,onHint){
  const H=hints(x);let h=0;
  for(;;){
    foot(`<button class="lbtn sub" data-a="hint">힌트 듣기 ${h+1>H.length?"":`${h}/${H.length}`}</button><button class="lmic" data-a="rec" aria-label="말하기">${MIC}</button>`);
    const b=await guard(id,pick("[data-a]"));
    if(b.dataset.a==="hint"){const y=H[Math.min(h,H.length-1)];h=Math.min(h+1,H.length);onHint(y[0]);await guard(id,play(x,"s",{until:y[1]}));continue;}
    hush();foot(live("지금 말해요!"));
    const r=await guard(id,turn({rec:true}));
    if(!r.heard){say("소리가 안 들렸어요. 조금 더 크게 말해 볼까요?");continue;}
    if(r.take&&kind)(takes[x.i]=takes[x.i]||{})[kind]=r.take;
    return r;
  }
}

/* ---------- 복습: 바로 앞에 배운 Day 전부 + 3일 전 2개 + 7일 전 2개를 놀이 셋에 나눠 담는다 ---------- */
let miss=[],rev=null;
const learned=d=>d>0&&days.includes(d)&&(!!tests[d]||[0,1,2,3,4,5,6].every(i=>P.heard[d+"-"+i]>0));
function revDays(){let y=day-1;while(y>0&&!learned(y))y--;return y?[y,...[day-3,day-7].filter(d=>d<y&&learned(d))]:[];}
async function revLoad(){
  const [y,...o]=revDays(),C=await Promise.all([y,...o].map(d=>dayData(d,15)));
  const Y=shuffle(items(y,C[0])),O=shuffle(o.flatMap((d,k)=>shuffle(items(d,C[k+1])).slice(0,2)));
  const all=[...Y,...O],a=[...Y.splice(0,3),...O.splice(0,1)],b=[...Y.splice(0,O.length?2:3),...O.splice(0,1)];
  rev={all,pick:shuffle(a),pair:b,say:[...Y,...O]};
}
const from=x=>`Day ${x.d} 문장이에요.`;
async function revPick(id){
  const L=rev.pick;for(let n=0;n<L.length;n++)if(await quiz(id,L[n],rev.all,(n+.2)/L.length,from(L[n])+" 맞는 그림을 눌러요"))miss.push(L[n]);
}
async function revPair(id){
  const C=shuffle(rev.pair.flatMap(x=>[[x,"s"],[x,"p"]])),N=rev.pair.length;
  const back=b=>{const t=C[b.dataset.c][1];b.className=t;b.disabled=false;b.innerHTML=t==="s"?SPK:"?";b.setAttribute("aria-label",t==="s"?"소리 카드":"그림 카드");};
  frame("소리와 그림의 짝을 찾아요",`<div class="lcards">${C.map((_,k)=>`<button data-c="${k}"></button>`).join("")}</div>`,"",.05);
  document.querySelectorAll("[data-c]").forEach(back);
  for(let got=0;got<N;){const open=[];
    while(open.length<2){const b=await guard(id,pick("[data-c]")),[x,t]=C[b.dataset.c];b.disabled=true;b.classList.add("up");
      b.innerHTML=t==="s"?`<b>${esc(x.r.en)}</b>`:`<img src="${img(x)}" alt="${ko(x.r.ko)}">`;open.push([b,x]);
      if(t==="s")await guard(id,play(x,"s"));}
    if(open[0][1]===open[1][1]){got++;open.forEach(o=>o[0].classList.add("good"));
      say("짝을 찾았어요!");await guard(id,play(open[0][1],"s"));say(got<N?"좋아요! 다음 짝도 찾아요":"짝을 다 찾았어요!");}
    else{say("짝이 아니에요. 다시 찾아봐요");await guard(id,sleep(1200));open.forEach(o=>back(o[0]));}
  }
  foot(NEXT);await guard(id,pick("[data-a]"));
}
async function revSay(id){
  let L=[...new Set([...rev.say,...miss.slice(0,2)])];if(L.length<3)L=[...new Set([...L,...shuffle(rev.all)])].slice(0,3);
  for(let n=0;n<L.length;n++){const x=L[n];
    frame(from(x)+" 영어로 말해요",`${pic(x)}<p class="en" id="le">?</p><p class="ko">${ko(x.r.ko)}</p>`,"",(n+.2)/L.length);
    await speak(id,x,"",t=>{$("#le").textContent=t;});
    say("이렇게 말해요. 잘했어요!");$("#le").innerHTML=`<span class="on">${esc(x.r.en)}</span>`;foot("");
    await guard(id,play(x,"s"));foot(NEXT);await guard(id,pick("[data-a]"));}
}

/* ---------- 1 듣기: 먼저 배우고(그림+소리+뜻), 배운 문장 안에서만 그림을 고른다 ---------- */
async function listen(id,L){
  const G=[L.slice(0,2),L.slice(2,4),L.slice(4)],known=[];let n=0;const total=L.length*2;
  for(const g of G){
    for(const x of g){await meet(id,x,(n+.2)/total);known.push(x);bump(x,1);n++;}
    for(const x of shuffle(g)){await quiz(id,x,known,(n+.2)/total);n++;}
  }
}
async function meet(id,x,frac){
  const W=x.r.en.split(" "),T=x.r.times;
  const read=async rate=>{const p=play(x,"s",{rate}),E=[...document.querySelectorAll("#le span")];
    const t=setInterval(()=>{E.forEach((e,j)=>{e.className=au.currentTime>=T[j][0]?"on":"";});},40);
    try{await guard(id,p);}finally{clearInterval(t);E.forEach(e=>{e.className="";});}};
  frame("새 문장이에요. 그림을 보면서 들어요",`${pic(x)}<p class="en" id="le">${W.map(w=>`<span>${esc(w)}</span>`).join(" ")}</p><p class="ko">${ko(x.r.ko)}</p>`,"",frac);
  for(;;){
    foot("");await guard(id,sleep(400));await read(1);await guard(id,sleep(300));
    await guard(id,play(x,"k"));await guard(id,sleep(300));
    say("천천히 한 번 더 들어요");await read(.75);
    say("무슨 뜻인지 알겠나요?");foot(`<button class="lbtn sub" data-a="re">다시 듣기</button><button class="lbtn go" data-a="n">알겠어요</button>`);
    if((await guard(id,pick("[data-a]"))).dataset.a==="n")return;
    say("그림을 보면서 다시 들어요");}
}
// 한 번이라도 틀리면 true
async function quiz(id,x,known,frac,guide="방금 배운 문장이에요. 맞는 그림을 눌러요"){
  let wrong=false;const opt=shuffle([x,...shuffle(known.filter(k=>k!==x)).slice(0,2)]);
  frame(guide,`<div class="lthree">${opt.map((k,n)=>`<button data-o="${n}" aria-label="그림 ${n+1}"><img src="${img(k)}" alt=""></button>`).join("")}</div><div id="lt" style="min-height:76px"></div>`,`<button class="lbig" data-again aria-label="다시 듣기">${SPK}</button>`,frac);
  const again=()=>{const b=$(".lbig");b&&b.classList.add("on");return play(x,"s").then(()=>{const c=$(".lbig");c&&c.classList.remove("on");});};
  again();
  for(;;){const b=await guard(id,pick("[data-o],[data-again]"));
    if(b.dataset.o===undefined){again();continue;}
    if(opt[b.dataset.o]===x){b.classList.add("good");break;}
    wrong=true;b.classList.add("bad");b.disabled=true;say("한 번 더 들어 볼까요?");again();}
  say("맞았어요!");$("#lt").innerHTML=`<p class="en"><span class="on">${esc(x.r.en)}</span></p><p class="ko">${ko(x.r.ko)}</p>`;
  await guard(id,play(x,"s"));foot(NEXT);await guard(id,pick("[data-a]"));
  return wrong;
}

/* ---------- 2 조금씩 따라 말하기 ---------- */
async function repeat(id,L){
  for(let n=0;n<L.length;n++){const x=L[n],r=x.r,T=r.tail;
    for(let k=0;k<T.length-1;k++){
      frame("듣고 조금씩 따라 말해요",`${pic(x)}<p class="en">${sentence(r,T[k])}</p><p class="ko">${ko(r.ko)}</p>`,"",(n+k/T.length)/L.length);
      if(!k&&!n)await guard(id,sleep(500));
      for(let tr=0;tr<2;tr++){say("잘 들어요");foot("");await guard(id,play(x,"t"+T[k]));
        say("따라 말해요!");foot(live("지금 말해요!"));const y=await guard(id,turn({max:3500}));if(y.heard)break;if(!tr){say("한 번 더 들려줄게요");await guard(id,sleep(600));}}
      say("좋아요!");foot("");await guard(id,sleep(450));}
    for(let first=true;;first=false){
      frame(!first?"다시 들어 봐요":T.length>1?"이제 끝까지! 잘 들어요":"잘 듣고 따라 말해요",`${pic(x)}<p class="en">${sentence(r,99)}</p><p class="ko">${ko(r.ko)}</p>`,"",(n+.8)/L.length);
      await guard(id,play(x,"s"));
      let y;for(;;){say("마이크를 누르고 말해요");foot(`<button class="lbtn sub" data-a="slow">천천히 듣기</button><button class="lmic" data-a="rec" aria-label="말하기">${MIC}</button>`);
        const b=await guard(id,pick("[data-a]"));if(b.dataset.a==="slow"){await guard(id,play(x,"s",{rate:.7}));continue;}
        hush();foot(live("지금 말해요!"));y=await guard(id,turn({rec:true}));if(y.heard)break;say("소리가 안 들렸어요. 조금 더 크게!");await guard(id,sleep(900));}
      if(y.take){(takes[x.i]=takes[x.i]||{}).say=y.take;foot("");say("선생님 소리");await guard(id,play(x,"s"));say("내 소리");await guard(id,playSrc(y.take.url));}
      say(y.take?"두 소리가 비슷했나요?":"잘했어요!");foot(`<button class="lbtn sub" data-a="re">한 번 더</button>${NEXT}`);
      if((await guard(id,pick("[data-a]"))).dataset.a==="n")break;}
    bump(x,2);}
}

/* ---------- 3 한 단어 바꾸기 ---------- */
async function swap(id,L){
  for(let n=0;n<L.length;n++){const x=L[n],r=x.r,did=new Set(),B=()=>document.querySelectorAll(".lwords button");
    frame("하나 골라서 바꿔 말해요",`<p class="en" id="le">${slotted(r.base)}</p><p class="ko" id="lk">${ko(r.ko)}</p><div class="lwords">${r.swaps.map((s,k)=>`<button data-w="${k}"><img src="${img(x,"abc"[k])}" alt=""><b>${esc(slotWord(s[0]))}</b><span>${esc(s[2])}</span></button>`).join("")}</div>`,"",(n+.2)/L.length);
    for(;;){
      foot(did.size?NEXT:"");
      const b=await guard(id,pick("[data-w],[data-a]"));if(b.dataset.a)break;
      const k=+b.dataset.w,s=r.swaps[k];B().forEach(e=>{e.classList.toggle("sel",e===b);e.disabled=true;});
      $("#le").innerHTML=slotted(s[0]);$("#lk").innerHTML=ko(s[1]);foot("");say("잘 들어요");await guard(id,play(x,"abc"[k]));
      say("바꿔서 말해요!");foot(live("지금 말해요!"));const y=await guard(id,turn());
      if(y.heard){did.add(k);b.classList.add("did");say(did.size===3?"세 개 다 했어요!":"잘했어요! 더 해도 되고 넘어가도 돼요");}else say("소리가 안 들렸어요. 다시 골라 볼까요?");
      B().forEach(e=>{e.disabled=false;e.classList.remove("sel");});}
  }
}

/* ---------- 4 병아리와 대화 ---------- */
async function talk(id,L){
  for(let n=0;n<L.length;n++){const x=L[n],r=x.r;
    for(;;){
      frame("병아리가 말을 걸어요",`${pic(x,"mini")}<div class="ltalk"><div class="lb you"><p class="en">${esc(r.ask[0])}</p><p class="ko">${esc(r.ask[1])}</p></div><div class="lb me wait" id="lme"><p class="en">?</p><p class="ko">${ko(r.ko)}</p></div><div class="lb you" id="lre" style="visibility:hidden"><p class="en">${esc(r.re[0])}</p><p class="ko">${esc(r.re[1])}</p></div></div>`,"",(n+.2)/L.length);
      await guard(id,play(x,"q"));say("영어로 대답해 봐요!");
      const y=await speak(id,x,"talk",t=>{$("#lme .en").textContent=t;});
      $("#lme").classList.remove("wait");$("#lme .en").textContent=r.en;foot("");
      if(y.take)await guard(id,playSrc(y.take.url));else await guard(id,play(x,"s"));
      $("#lre").style.visibility="";say("대화가 됐어요!");await guard(id,play(x,"r"));
      foot(`<button class="lbtn sub" data-a="re">한 번 더</button>${NEXT}`);
      if((await guard(id,pick("[data-a]"))).dataset.a==="n")break;}
    bump(x,3);}
}

/* ---------- 5 보내기: 문장마다 가장 좋은 녹음을 골라 선생님께 낸다. 녹음이 없으면 그 자리에서 녹음한다 ---------- */
async function send(id,L){
  const N={now:"새 녹음",talk:"대화",say:"따라 말하기"},K=["now","talk","say"],sel={};
  L.forEach(x=>{sel[x.i]=K.find(k=>(takes[x.i]||{})[k])||null;});
  const left=()=>L.filter(x=>!sel[x.i]).length;
  const cell=x=>{const t=takes[x.i]||{},H=K.filter(k=>t[k]);
    return H.map(k=>`<button data-t="${x.i}-${k}" aria-pressed="${sel[x.i]===k}">▶ ${N[k]}</button>`).join("")+`<button data-r="${x.i}" class="${H.length?"":"need"}">● ${H.length?"다시":"녹음하기"}</button>`;};
  const btn=()=>noMic?`<button class="lbtn go" data-a="mic">마이크 켜기</button>`:`<button class="lbtn go" data-a="go" ${left()?"disabled":""}>${left()?`${left()}문장 더 녹음해요`:"선생님께 보내기"}</button>`;
  const guide=()=>noMic?"마이크를 켜야 보낼 수 있어요. 주소창 옆 자물쇠에서 마이크를 허용해 주세요":left()?"녹음이 없는 문장을 녹음해요":"가장 잘한 녹음을 골라요";
  frame(guide(),`<div class="lrows">${L.map(x=>`<div class="lrow"><img src="${img(x)}" alt=""><b>${esc(x.r.en)}</b><div class="ltakes" id="tk${x.i}">${cell(x)}</div></div>`).join("")}</div>`,btn(),.5);
  for(;;){const b=await guard(id,pick("[data-t],[data-r],[data-a]"));
    if(b.dataset.a==="mic"){noMic=false;await guard(id,micOn());say(guide());foot(btn());continue;}
    if(b.dataset.t){const [i,k]=b.dataset.t.split("-");sel[i]=k;b.parentNode.querySelectorAll("[data-t]").forEach(e=>e.setAttribute("aria-pressed",e===b));playSrc(takes[i][k].url);continue;}
    if(b.dataset.r){const x=L[b.dataset.r];if(noMic){say(guide());continue;}
      hush();document.querySelectorAll(".lrow button").forEach(e=>{e.disabled=true;});b.closest(".lrow").classList.add("sel");
      say(`「${esc(x.r.en)}」 말해요!`);foot(live("지금 말해요!"));
      const y=await guard(id,turn({rec:true}));if(y.take){(takes[x.i]=takes[x.i]||{}).now=y.take;sel[x.i]="now";$("#tk"+x.i).innerHTML=cell(x);}
      document.querySelectorAll(".lrow button").forEach(e=>{e.disabled=false;});b.closest?.(".lrow")?.classList.remove("sel");document.querySelectorAll(".lrow.sel").forEach(e=>e.classList.remove("sel"));
      say(y.take?guide():"소리가 안 들렸어요. 조금 더 크게 말해 볼까요?");foot(btn());continue;}
    // 보내기
    hush();document.querySelectorAll(".lrow button").forEach(e=>{e.disabled=true;});foot(`<button class="lbtn go" disabled>보내는 중…</button>`);
    try{recs={};L.forEach(x=>{recs[x.i]=takes[x.i][sel[x.i]];});
      for(const x of L)if(!(await guard(id,upload(x.i))))throw new Error("upload");
      await api("submit",{token,day,paths:L.map(x=>recs[x.i].path)});
    }catch(e){if(e===STOP)throw e;document.querySelectorAll(".lrow button").forEach(b=>{b.disabled=false;});say("보내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요");foot(btn());continue;}
    const first=!tests[day];tests[day]={day,status:"submitted",note:""};recs={};takes={};
    if(id!==run)return;
    stop();render();if(first)hatch();else toast("선생님께 다시 보냈어요.");return;}
}

/* ---------- 흐름 ---------- */
let takesDay=0;
async function lesson(p,s){
  halt();on=true;const id=run;part=p;step=s;bad=0;
  if(takesDay!==day){takes={};takesDay=day;}
  au.src=SILENT;au.play().catch(()=>{});            // 누른 순간에 한 번 틀어 두어야 아이폰에서 소리가 이어진다
  try{
    app().className="nl";if(p&&!rev)app().innerHTML=`<p class="hint">불러오는 중…</p>`;
    await guard(id,Promise.all([micOn(),dayData(day,15).then(c=>{D=c;}),p&&!rev?revLoad():null]));
    if(p===0){const L=items(day,D);L.forEach(x=>["","a","b","c"].forEach(k=>{new Image().src=img(x,k);}));
      for(step=s;step<5;step++){if(!tests[day]&&reached()<step){P.swap[day+"-step"]=step;saveSoon();}await [listen,repeat,swap,talk,send][step](id,L);if(id!==run)return;}}
    else{if(!s)miss=[];for(step=s;step<3;step++)await [revPick,revPair,revSay][step](id);
      P.swap[day+"-rev"]=1;saveSoon();rev=null;revEnd();}
  }catch(e){if(e===STOP)return;if(id===run){stop();render();toast("불러오지 못했어요. 인터넷을 확인해 주세요.");}}
}
function halt(){run++;pickOff.forEach(f=>f());pickOff=[];hush();if(stopTurn)stopTurn();}
function stop(){if(!on)return;halt();on=false;micOff();noMic=false;}
function revEnd(){
  const s=P.swap[day+"-step"]||0;hush();
  app().innerHTML=`<main class="lstage lhome"><h1>복습 끝!</h1><div class="lnest"><img class="pop" src="p/born.jpg" alt="기뻐하는 병아리"><h2>지난 문장이 또 생각났어요!</h2><p>${tests[day]?"정말 잘했어요!":`이제 Day ${day} 새 문장을 배우러 가요`}</p></div>${tests[day]?`<button class="lbtn go" data-lx>돌아가기</button>`:`<button class="lbtn go big" data-lp="0" data-from="${s}">Day ${day} 시작</button>`}</main>`;
}
const EGG=n=>`<svg viewBox="0 0 100 110" class="${n?"wob":""}" role="img" aria-label="알"><use href="#egg"/>${n?`<path d="M14 56 L26 48 L38 60 L50 46 L62 60 L74 48 L86 56" fill="none" stroke="#3A2A1F" stroke-width="3" stroke-linejoin="round"/>`:""}</svg>`;
/* Day 첫 화면 */
function home(){
  const t=tests[day],s=P.swap[day+"-step"]||0,mid=!t&&s>0,R=revDays().length>0,needRev=R&&!t&&!s&&!P.swap[day+"-rev"];
  const main=t?(t.status==="retry"?`<button class="lbtn go big" data-lp="0" data-from="4">다시 녹음하기</button>`:"")
    :needRev?`<button class="lbtn go big" data-lp="1">복습하고 시작하기</button>`
    :`<button class="lbtn go big" data-lp="0" data-from="${s}">${mid?"이어서 하기":"오늘의 학습 시작"}</button>`;
  const sub=[t?`<button class="lbtn sub" data-lp="0" data-from="0">처음부터 다시</button>`:"",R&&!needRev?`<button class="lbtn sub" data-lp="1">복습 놀이</button>`:"",t||s>0?`<button class="lbtn sub" data-mode="quiz">랜덤 퀴즈</button>`:""].join("");
  app().className="nl";
  app().innerHTML=`<header class="lbar"><button class="lbtn sub" data-home>← 울타리</button></header><main class="lstage lhome"><h1>Day ${day}</h1>
    <div class="lnest">${t?`<img src="p/born.jpg" alt="알에서 태어난 병아리">`:EGG(mid)}
    <h2>${t?(t.status==="pass"?"통과했어요!":t.status==="retry"?"선생님이 다시 녹음해 달래요":"선생님께 보냈어요!"):mid?"알에 금이 갔어요!":"오늘의 알이에요"}</h2>
    <p>${t?esc(t.note||(t.status==="submitted"?"선생님이 곧 들어 볼 거예요":t.status==="pass"?"정말 잘했어요!":"녹음하고 다시 보내 주세요")):mid?`${STEP[0][s]}부터 이어서 해요`:needRev?"지난 문장으로 놀고 나서 새 문장을 배워요":"7문장을 배우고 말하면 병아리가 태어나요"}</p></div>
    ${main}${sub?`<div class="lsub">${sub}</div>`:""}</main>`;
}
document.addEventListener("click",e=>{const q=s=>e.target.closest(s);let b;
  if(q("[data-lx]")){stop();render();}
  else if(b=q("[data-lp]")){if(b.dataset.lp==="1")rev=null;lesson(+b.dataset.lp,+(b.dataset.from||0));}
  else if((b=q("[data-ls]"))&&!b.disabled)lesson(part,+b.dataset.ls);
  else if(q("[data-stop]")&&stopTurn)stopTurn();
});
return {home,stop,isNew,get on(){return on;}};
})();
