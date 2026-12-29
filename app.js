(()=>{
const KEY='dreamhome-course-v1';
const st=JSON.parse(localStorage.getItem(KEY)||'{}');
const save=()=>localStorage.setItem(KEY,JSON.stringify(st));
const app=document.getElementById('app');
const F=x=>String(x).split('310').join(SITE.cls);
document.title=`我理想中的家｜${SITE.term} ${SITE.cls} ${SITE.subject} 課程資源網`;
document.querySelectorAll('[data-cfg]').forEach(e=>e.textContent=e.dataset.cfg.replace(/\{(\w+)\}/g,(m,k)=>SITE[k]||''));
document.getElementById('padletLink').href=PADLET;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const toast=t=>{let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=t;el.style.opacity=1;clearTimeout(el._t);el._t=setTimeout(()=>el.style.opacity=0,1600)};
const zoom=document.createElement('div');zoom.className='zoom';zoom.innerHTML='<img alt="">';zoom.onclick=()=>zoom.style.display='none';document.body.appendChild(zoom);
const isDone=n=>!!st['done'+n];
function stepItems(s){return [...(s.upload||[]).map((t,i)=>'u'+i),...(s.check||[]).map((t,i)=>'c'+i)]}
function home(){
  const done=STEPS.filter(s=>isDone(s.n)).length;
  app.innerHTML=`
  <section class="hero"><div>
    <h1>從現在的生活，<br>想像未來的家</h1>
    <p>11 個步驟，從選一塊地開始，用 AI 把你的家畫出來、做成模型、拍成影片、放上網站。每一步都有任務、可以直接複製的提示詞、老師的示範和檢查清單。</p>
    <div class="row"><a class="btn" href="#/step/0">從這裡開始</a><a class="btn ghost" href="demo/">看示範網站</a></div>
  </div><img src="img/03_interiors.jpg?v=shanlan52" alt="示範作品山嵐靜居的五個室內空間"></section>
  <div class="progress"><b>我的進度：${done} / ${STEPS.length} 步</b><div class="bar"><i style="width:${done/STEPS.length*100}%"></i></div>
  <div class="note">進度和勾選只存在這台裝置的瀏覽器裡，換手機或清除瀏覽紀錄就會不見；老師看不到。作品交 Padlet，具名 PDF 只交 Google Classroom 的 L3。</div></div>
  <div class="grid">${STEPS.map(s=>`<a class="card" href="#/step/${s.n}">${isDone(s.n)?'<span class="done">完成</span>':''}<span class="num">第 ${s.n} 步</span><h3>${s.icon} ${esc(s.title)}</h3><p>${esc(s.short)}</p></a>`).join('')}</div>
  <h2 class="sec">三個一定要記得的事</h2>
  <div class="grid">
   <div class="card"><h3>💬 同一個對話</h3><p>第 2 步開始都在同一個 AI 對話裡做，AI 才會記得你的房子。</p></div>
   <div class="card"><h3>🔍 一定會畫錯</h3><p>AI 常把左右畫反、多畫陽台。每次都拿平面圖對照，錯了就一條一條請它改。</p></div>
   <div class="card"><h3>✍️ 你決定、你來寫</h3><p>設計是你的。只貼你下的提示詞，不要貼 AI 的長篇回覆。</p></div>
  </div>`;app.innerHTML=F(app.innerHTML);
}
function promptBox(p,i){return `<div class="prompt"><div class="lab"><span>${esc(p.label)}</span><button class="btn small" data-copy="${i}">複製</button></div><pre>${esc(p.text)}</pre></div>`}
function imgTag(src,alt){return `<img src="${src}" alt="${esc(alt)}" loading="lazy" data-zoom onerror="this.outerHTML='<div class=imgfail>圖片暫時無法顯示，請到 <a href=${PADLET} target=_blank>班級 Padlet</a> 這一欄查看。</div>'">`}
function step(n){
  const s=STEPS.find(x=>x.n==n);if(!s)return home();
  const prev=STEPS.find(x=>x.n==n-1),next=STEPS.find(x=>x.n==n+1);
  const items=stepItems(s);
  let h=`<div class="step-head"><div class="ic">${s.icon}</div><div><div class="k">第 ${s.n} 步</div><h1>${esc(s.title)}</h1></div></div>
  <div class="goal">🎯 ${s.goal}</div>
  <div class="box"><h2>📝 怎麼做</h2><ol class="steps">${s.todo.map(t=>`<li>${t}</li>`).join('')}</ol></div>`;
  if(n===10)h+=`<div class="row"><a class="btn" href="${SITE.portfolio}" target="_blank" rel="noopener">① 製作並下載 PDF ↗</a><a class="btn ghost" href="https://classroom.google.com/w/ODc2NDU4NDY4NDQ1/t/all" target="_blank" rel="noopener">② 到課堂作業找 L3 繳交 ↗</a></div>`;
  if(s.prompts)h+=`<div class="box"><h2>🤖 提示詞（按「複製」貼給 Gemini 或 ChatGPT，有空格再填寫）</h2>${s.prompts.map(promptBox).join('')}
   <div class="row"><a class="btn small ghost" href="https://gemini.google.com/app" target="_blank" rel="noopener">開啟 Gemini</a><a class="btn small ghost" href="https://chatgpt.com/" target="_blank" rel="noopener">開啟 ChatGPT</a></div></div>`;
  if(s.qa)h+=`<div class="box"><h2>🔰 AI 會這樣一題一題問你（示範的回答）</h2><ul class="qa">${s.qa.map(q=>`<li>${esc(q)}</li>`).join('')}</ul></div>`;
  if(s.viewer)h+=`<div class="box"><h2>🌐 試試看：示範的 360 環景（拖曳轉動）</h2><div class="vtabs" id="vtabs"></div><div class="viewer" id="viewer"></div><p class="note">面向落地窗時，平台在右手邊、廚房和玄關在左手邊，跟平面圖一致。AI 原本把客廳和平台這兩張畫成左右相反，已經修正；Padlet 第 4 欄留著畫反的原圖可以對照。</p></div>`;
  if(s.demo)h+=`<div class="box"><h2>✏️ 老師示範｜山嵐靜居</h2><div class="demo"><div>${imgTag(s.demo.img,s.title+' 示範')}${s.demo.img2?'<div style="height:10px"></div>'+imgTag(s.demo.img2,s.title+' 示範 2'):''}</div><div><span class="tag">只參考做法，不要照抄</span><p>${s.demo.text}</p></div></div></div>`;
  if(s.upload||s.check)h+=`<div class="box checks"><h2>${n===10?'具名 PDF 只交 Google Classroom → L3，請勿上傳 Padlet':`交到 Padlet 第 ${s.n} 欄（標題「310-座號」）`}</h2>
   ${(s.upload||[]).map((t,i)=>`<label><input type="checkbox" data-k="${n}-u${i}" ${st[n+'-u'+i]?'checked':''}><span>${t}</span></label>`).join('')}
   ${s.check?`<h2 style="margin-top:12px">✅ 交之前檢查</h2>`+s.check.map((t,i)=>`<label><input type="checkbox" data-k="${n}-c${i}" ${st[n+'-c'+i]?'checked':''}><span>${t}</span></label>`).join(''):''}
   <p class="note">勾選只存在這台裝置。</p></div>`;
  if(s.tips)h+=`<div class="box"><h2>💡 小提醒</h2><ul>${s.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`;
  if(s.links&&n!==10)h+=`<div class="box"><h2>🔗 相關連結</h2><ul>${s.links.map(l=>`<li><a href="${l.u}" ${/^http/.test(l.u)?'target="_blank" rel="noopener"':''}>${esc(l.t)}</a></li>`).join('')}</ul></div>`;
  h+=`<div class="row"><button class="btn" id="doneBtn">${isDone(n)?'✔ 已完成這一步（再按一次取消）':'我完成這一步了'}</button></div>
  <div class="pager">${prev?`<a class="btn ghost" href="#/step/${prev.n}">← ${prev.n}. ${esc(prev.title)}</a>`:'<span></span>'}${next?`<a class="btn ghost" href="#/step/${next.n}">${next.n}. ${esc(next.title)} →</a>`:''}</div>`;
  app.innerHTML=F(h);
  app.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const t=s.prompts[+b.dataset.copy].text;try{await navigator.clipboard.writeText(t);toast('已複製，貼到 AI 對話框')}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast('已複製')}});
  app.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{st[c.dataset.k]=c.checked;save()});
  document.getElementById('doneBtn').onclick=()=>{st['done'+n]=!isDone(n);save();document.getElementById("doneBtn").textContent=isDone(n)?"✔ 已完成這一步（再按一次取消）":"我完成這一步了";toast(isDone(n)?'太好了！':'已取消')};
  if(s.viewer)initViewer();
}
function tools(){
  app.innerHTML=`<h1>工具與示範</h1>
  <div class="grid">
   <a class="card" href="demo/"><span class="num">第 9 步示範</span><h3>🌐 山嵐靜居 360 互動展間</h3><p>老師的示範網站：設計過程、五個空間的 360 導覽、發布教學。</p></a>
   <a class="card" href="tools/flow-video/"><span class="num">第 8 步</span><h3>🎬 Flow 空間介紹影片教學</h3><p>16 步截圖，50 點以內做完 36 秒影片。</p></a>
   <a class="card" href="tools/layout.html"><span class="num">第 3 步（挑戰）</span><h3>📐 空間配置小幫手</h3><p>點選方位、樓層、房間，自動畫方塊配置圖並產生提示詞。</p></a>
   <a class="card" href="${GUIDE}" target="_blank" rel="noopener"><span class="num">第 2、3 步</span><h3>🔎 雙語設計圖鑑</h3><p>比較建築外觀與室內風格，整理選擇給 AI。</p></a>
   <a class="card" href="${SITE.portfolio}" target="_blank" rel="noopener"><span class="num">第 10 步</span><h3>📁 學習成果檔案</h3><p>填完五個部分，下載 PDF 繳交。</p></a>
   <a class="card" href="${PADLET}" target="_blank" rel="noopener"><span class="num">繳交</span><h3>📮 班級 Padlet</h3><p>第 0～9 步依各欄說明繳交，標題「310-座號」，不寫姓名。</p></a>
  </div>`;app.innerHTML=F(app.innerHTML);
}
let three=null;
async function initViewer(){
  const rooms=[['客廳＋閱讀區','360_living'],['觀景平台','360_terrace'],['廚餐與玄關','360_kitchen'],['臥室','360_bedroom'],['工作室','360_studio']];
  const tabs=document.getElementById('vtabs'),box=document.getElementById('viewer');
  try{ if(!three) three=await import('https://unpkg.com/three@0.160.0/build/three.module.js'); }catch(e){box.innerHTML='<div class="imgfail" style="color:#ccc">360 檢視器載入失敗，請檢查網路。</div>';return}
  const T=three, r=new T.WebGLRenderer({antialias:true}); r.setPixelRatio(Math.min(devicePixelRatio,2)); box.appendChild(r.domElement);
  const scene=new T.Scene(), cam=new T.PerspectiveCamera(75,16/9,.1,100);
  const geo=new T.SphereGeometry(10,60,40); geo.scale(-1,1,1);
  const mat=new T.MeshBasicMaterial(); const mesh=new T.Mesh(geo,mat); scene.add(mesh);
  const loader=new T.TextureLoader(); let lon=0,lat=0,drag=null;
  const views=[180,137,113,61,323];let roomIndex=0;let ticket=0;const load=i=>{const id=++ticket;roomIndex=i;lon=views[i];lat=0;loader.load('img/'+rooms[i][1]+'.jpg?v=3',tx=>{if(id!==ticket){tx.dispose();return}mat.map?.dispose();tx.colorSpace=T.SRGBColorSpace;mat.map=tx;mat.needsUpdate=true});[...tabs.children].forEach((b,j)=>b.classList.toggle('on',i==j))};
  rooms.forEach((rm,i)=>{const b=document.createElement('button');b.textContent=rm[0];b.onclick=()=>load(i);tabs.appendChild(b)});
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  new ResizeObserver(size).observe(box);size();
  box.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,lon,lat};box.setPointerCapture(e.pointerId)});
  box.addEventListener('pointermove',e=>{if(!drag)return;lon=drag.lon-(e.clientX-drag.x)*.15;lat=Math.max(-80,Math.min(80,drag.lat+(e.clientY-drag.y)*.15))});
  box.addEventListener('pointerup',()=>drag=null);
  box.style.touchAction='none';
  for(const type of ['pointercancel','lostpointercapture'])box.addEventListener(type,()=>drag=null);
  const controls=document.createElement('div');controls.className='row';box.after(controls);
  let auto=false;
  for(const [label,action] of [['向左看',()=>lon-=30],['回正',()=>{lon=views[roomIndex];lat=0}],['向右看',()=>lon+=30],['自動旋轉',b=>{auto=!auto;b.textContent=auto?'停止旋轉':'自動旋轉'}]]){
    const b=document.createElement('button');b.className='btn ghost';b.textContent=label;b.onclick=()=>action(b);controls.append(b)
  }
  load(0);
  const loop=()=>{if(!document.body.contains(box)){r.dispose();return}if(auto&&!drag)lon+=.03;const p=T.MathUtils.degToRad(90-lat),t=T.MathUtils.degToRad(lon);cam.lookAt(Math.sin(p)*Math.cos(t),Math.cos(p),Math.sin(p)*Math.sin(t));r.render(scene,cam);requestAnimationFrame(loop)};loop();
}
document.addEventListener('click',e=>{const im=e.target.closest('[data-zoom]');if(im){zoom.querySelector('img').src=im.src;zoom.style.display='grid'}});
function route(){const h=location.hash;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h||(h===''&&a.getAttribute('href')==='#/')));
  const m=h.match(/^#\/step\/(\d+)/); if(m)step(+m[1]); else if(h==='#/tools')tools(); else home(); window.scrollTo(0,0)}
addEventListener('hashchange',route);route();
})();
