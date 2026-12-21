(() => {
'use strict';
const DATA_FILE='academy_plus.json';
const STORE_KEY='stagepulse.academyPlus.v1';
let catalog=null;
let state={completedLessons:[],doneTasks:{},evidence:{},attempts:[]};
let selected='';
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr=v=>Array.isArray(v)?v:[];
const modules=()=>arr(catalog&&catalog.modules);
const tasks=()=>modules().flatMap(m=>arr(m.tasks).map(t=>Object.assign({},t,{moduleId:m.id,moduleTitle:m.title})));
const questions=()=>modules().flatMap(m=>arr(m.questions).map(q=>Object.assign({},q,{moduleId:m.id,moduleTitle:m.title})));
function readState(){
 let s={};
 try{s=(typeof studentData!=='undefined'&&studentData.academyPlus)||JSON.parse(localStorage.getItem(STORE_KEY)||'{}');}catch(_){}
 state={completedLessons:arr(s.completedLessons),doneTasks:s.doneTasks&&typeof s.doneTasks==='object'?s.doneTasks:{},evidence:s.evidence&&typeof s.evidence==='object'?s.evidence:{},attempts:arr(s.attempts).slice(-20)};
}
function saveState(msg){
 const copy=JSON.parse(JSON.stringify(state));
 try{localStorage.setItem(STORE_KEY,JSON.stringify(copy));}catch(_){}
 try{
  if(typeof studentData!=='undefined'){
   studentData.academyPlus=copy;
   if(typeof activeStudent!=='undefined'&&activeStudent&&typeof saveStudentProfile==='function')saveStudentProfile(false).catch(e=>console.warn('Akademi profil kaydı:',e));
  }
 }catch(e){console.warn('Akademi kişisel kayıt bağlantısı:',e);}
 metrics();
 if(msg&&$('apxStatus'))$('apxStatus').textContent=msg;
}
function addStyles(){
 if($('apxStyle'))return;
 const s=document.createElement('style');s.id='apxStyle';
 s.textContent='.apx-hero{display:grid;grid-template-columns:1.4fr .6fr;gap:16px;padding:22px;border:1px solid rgba(216,180,93,.25);border-radius:15px;background:linear-gradient(120deg,rgba(216,180,93,.09),rgba(18,25,35,.88))}.apx-hero h2{font-size:clamp(24px,3vw,36px);margin:7px 0}.apx-hero p,.apx-muted{color:var(--muted);line-height:1.6}.apx-hero-art{display:grid;place-items:center;min-height:130px;border:1px solid var(--line);border-radius:12px}.apx-wave{display:flex;align-items:center;gap:4px;height:90px}.apx-wave i{width:5px;border-radius:5px;background:var(--gold2)}.apx-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:15px 0}.apx-metric,.apx-panel,.apx-card,.apx-task{padding:14px;border:1px solid var(--line);border-radius:11px;background:var(--panel);min-width:0}.apx-metric small{display:block;color:var(--muted);font-size:10px}.apx-metric strong{display:block;font-size:23px;margin-top:4px}.apx-bar{height:7px;border-radius:10px;background:rgba(255,255,255,.08);overflow:hidden;margin:8px 0 15px}.apx-bar i{display:block;height:100%;width:0;background:var(--gold2)}.apx-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:15px 0}.apx-tab{border:1px solid var(--line);border-radius:8px;padding:9px 13px;background:var(--panel);color:var(--text);cursor:pointer}.apx-tab.active{border-color:var(--gold2);color:var(--gold2)}.apx-view{display:none}.apx-view.active{display:block}.apx-layout{display:grid;grid-template-columns:minmax(220px,.34fr) minmax(0,.66fr);gap:12px;align-items:start}.apx-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.apx-tools input,.apx-tools select,.apx-calc input,.apx-evidence{min-width:0;width:100%;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--text)}.apx-tools .apx-search{flex:1 1 190px}.apx-list{display:grid;gap:7px;max-height:640px;overflow:auto}.apx-lesson{width:100%;text-align:left;padding:10px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--text);cursor:pointer}.apx-lesson.active{border-color:var(--gold2);background:rgba(216,180,93,.08)}.apx-lesson strong,.apx-lesson small{display:block}.apx-lesson small{font-size:10px;color:var(--muted);margin-top:4px}.apx-detail h3{font-size:22px;margin:5px 0 10px}.apx-detail p{line-height:1.55}.apx-pill{display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border-radius:20px;background:rgba(216,180,93,.1);color:var(--gold2);font-size:10px}.apx-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0}.apx-flow span{padding:11px 7px;text-align:center;border:1px solid rgba(216,180,93,.25);border-radius:8px;background:rgba(216,180,93,.05);font-size:11px}.apx-facts{display:grid;gap:7px;margin:12px 0}.apx-fact{padding:10px;border-left:3px solid var(--gold2);background:rgba(255,255,255,.025);font-size:12px;line-height:1.5}.apx-example{padding:12px;border:1px solid rgba(216,180,93,.25);border-radius:9px;background:rgba(216,180,93,.045);margin:12px 0}.apx-example strong{color:var(--gold2)}.apx-warning{padding:11px;border:1px solid rgba(235,166,91,.3);border-radius:8px;background:rgba(235,166,91,.06);font-size:12px;line-height:1.5}.apx-actions{display:flex;gap:7px;flex-wrap:wrap;margin:12px 0}.apx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.apx-card h4,.apx-task h4{margin:6px 0;font-size:14px}.apx-card p,.apx-task p{font-size:12px;line-height:1.5}.apx-card small{color:var(--muted)}.apx-task label{display:flex;gap:7px;align-items:flex-start;font-size:12px;margin:9px 0}.apx-task input[type=checkbox]{accent-color:var(--gold2);margin-top:3px}.apx-evidence{min-height:70px;resize:vertical;font:inherit;font-size:12px}.apx-question{padding:13px;border:1px solid var(--line);border-radius:9px;margin:9px 0;background:var(--panel)}.apx-option{display:flex;gap:8px;align-items:flex-start;font-size:12px;margin:8px 0;line-height:1.5}.apx-option input{margin-top:3px}.apx-answer{padding:9px;border-radius:7px;margin-top:7px;font-size:12px;line-height:1.5;background:rgba(255,255,255,.04)}.apx-answer.ok{border-left:3px solid #5ea982}.apx-answer.bad{border-left:3px solid #d58b5a}.apx-calcs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:14px}.apx-calc{padding:12px;border:1px solid var(--line);border-radius:9px;background:var(--panel)}.apx-calc label{display:block;color:var(--muted);font-size:11px;margin-bottom:7px}.apx-calc output{display:block;color:var(--gold2);font-weight:700;margin-top:7px}.apx-empty{padding:18px;border:1px dashed var(--line);border-radius:8px;text-align:center;color:var(--muted)}@media(max-width:900px){.apx-layout{grid-template-columns:1fr}.apx-list{grid-template-columns:repeat(2,minmax(0,1fr));max-height:300px}.apx-hero{grid-template-columns:1fr}.apx-hero-art{min-height:90px}}@media(max-width:560px){.apx-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.apx-grid,.apx-calcs{grid-template-columns:1fr}.apx-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.apx-list{grid-template-columns:1fr}.apx-hero{padding:16px}}@media print{body *{visibility:hidden!important}.academy-plus-page.active,.academy-plus-page.active *{visibility:visible!important}.sidebar,.topbar,.app-footer,.apx-tabs,.apx-actions,.apx-tools,.apx-hero-art,.apx-noprint{display:none!important}.academy-plus-page.active{position:absolute!important;inset:0!important;background:white!important;color:black!important}.academy-plus-page .apx-panel,.academy-plus-page .apx-card,.academy-plus-page .apx-task{background:white!important;color:black!important}.academy-plus-page .apx-view{display:block!important}.academy-plus-page .apx-layout{display:block!important}.academy-plus-page .apx-list{display:none!important}}';
 s.textContent += '.apx-print-book{display:none}@media print{body *{visibility:hidden!important}.academy-plus-page.active.apx-print-mode #apxPrintBook,.academy-plus-page.active.apx-print-mode #apxPrintBook *{visibility:visible!important}.academy-plus-page.active.apx-print-mode #apxPrintBook{display:block!important;position:absolute!important;left:0!important;top:0!important;width:100%!important;padding:10mm!important;background:#fff!important;color:#111!important}.academy-plus-page.active.apx-print-mode>:not(#apxPrintBook){display:none!important}.apx-print-cover,.apx-print-page,.apx-print-reference{color:#111!important;break-after:page;page-break-after:always;font:11pt/1.5 Arial,sans-serif}.apx-print-cover{text-align:center;padding-top:30mm}.apx-print-book h1{font-size:25pt;color:#111!important}.apx-print-book h2{font-size:15pt;margin:14px 0 6px;color:#111!important}.apx-print-book p,.apx-print-book li,.apx-print-book strong{color:#111!important}.apx-print-kicker{font-size:10pt;letter-spacing:2px;font-weight:bold}.apx-print-formula{font:16pt/1.4 monospace;background:#eee;padding:9px}.apx-print-box{border:1px solid #bbb;padding:8px;margin:8px 0;break-inside:avoid}.apx-print-foot{font-size:8pt;color:#444!important;margin-top:16px}.apx-print-card-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.apx-print-card{border:1px solid #bbb;padding:8px;break-inside:avoid}.apx-print-card h3{margin:4px 0;color:#111!important}.apx-print-card p{font-size:9pt;margin:4px 0}.apx-print-reference{break-after:auto;page-break-after:auto}}';
 document.head.appendChild(s);
}
function mount(){
 if($('apxRoot'))return;
 if(typeof routes!=='undefined')routes.academyplus='Resimli Ses Mühendisliği';
 const nav=$('mainNav'),v=nav&&nav.querySelector('[data-route="videoacademy"]');
 if(nav&&v&&!nav.querySelector('[data-route="academyplus"]')){
  const b=document.createElement('button');b.className='nav-item';b.type='button';b.dataset.route='academyplus';b.innerHTML='<span>▧</span> Resimli Ses Mühendisliği';v.after(b);
 }
 const main=document.querySelector('.main-area'),footer=main&&main.querySelector('.app-footer');
 if(!main||!footer)return;
 const page=document.createElement('section');page.id='apxRoot';page.className='page academy-plus-page';page.dataset.page='academyplus';
 page.innerHTML='<div class="apx-hero"><div><span class="eyebrow">STAGEPULSE AKADEMİ · GÖRSEL ÖĞRENME</span><h2>Resimli Ses Mühendisliği Atlası</h2><p>Görsel sinyal akışları, çözümlü teknik örnekler, saha görevleri, açıklamalı testler ve hızlı referans kartları tek çalışma alanında. Kayıtlar kişisel çalışma takibidir; öğretmen onayı veya resmî yeterlilik değildir.</p><div class="apx-actions apx-noprint"><button class="btn btn-gold" id="apxPrint">Görünümü yazdır / PDF</button><button class="btn btn-secondary" id="apxVideos">Video akademi</button><button class="btn btn-secondary" id="apxPdfs">PDF kitaplığı</button></div></div><div class="apx-hero-art"><div class="apx-wave">'+Array.from({length:29},(_,i)=>'<i style="height:'+(12+Math.round(Math.abs(Math.sin(i*.57)*Math.cos(i*.21))*67))+'px"></i>').join('')+'</div></div></div><div class="apx-metrics"><div class="apx-metric"><small>GÖRSEL MODÜL</small><strong id="apxModules">—</strong></div><div class="apx-metric"><small>UYGULAMA GÖREVİ</small><strong id="apxTasksCount">—</strong></div><div class="apx-metric"><small>AÇIKLAMALI SORU</small><strong id="apxQuestionsCount">—</strong></div><div class="apx-metric"><small>KİŞİSEL TAMAMLAMA</small><strong id="apxProgress">0%</strong></div></div><div class="apx-bar"><i id="apxBar"></i></div><div class="apx-tabs apx-noprint"><button class="apx-tab active" data-apx-tab="atlas">Görsel atlas</button><button class="apx-tab" data-apx-tab="cards">Hızlı referans kartları</button><button class="apx-tab" data-apx-tab="workbook">Uygulama defteri</button><button class="apx-tab" data-apx-tab="quiz">Soru bankası</button><button class="apx-tab" data-apx-tab="official">Yayımlanmış sınavlar</button></div><div id="apxAtlas" class="apx-view active"><div class="apx-layout"><aside class="apx-panel apx-noprint"><div class="apx-tools"><input id="apxLessonSearch" class="apx-search" type="search" placeholder="Modül veya konu ara…"></div><div id="apxList" class="apx-list"><div class="apx-empty">İçerik yükleniyor…</div></div></aside><article id="apxDetail" class="apx-panel apx-detail"><div class="apx-empty">Atlas yükleniyor…</div></article></div><div class="apx-calcs apx-noprint"><div class="apx-calc"><label for="apxFreq">Dalga boyu · Frekans (Hz)</label><input id="apxFreq" type="number" min="1" max="20000" value="1000"><output id="apxWaveOut">0,343 m</output></div><div class="apx-calc"><label for="apxDist">Geometrik delay · Yol farkı (m)</label><input id="apxDist" type="number" min="0" max="1000" step=".01" value="3.43"><output id="apxDelayOut">10,00 ms</output></div><div class="apx-calc"><label for="apxDb">Gerilim oranı · Seviye farkı (dB)</label><input id="apxDb" type="number" min="-120" max="120" step=".1" value="6.02"><output id="apxDbOut">2,000 ×</output></div></div><p class="apx-muted apx-noprint" style="font-size:11px">343 m/s ses hızıyla eğitim amaçlı ilk kestirimler. Gerçek sistem ayarı ölçüm, üretici verisi ve saha koşullarıyla doğrulanır.</p></div><div id="apxCardsView" class="apx-view"><div class="apx-tools apx-noprint"><input id="apxCardSearch" class="apx-search" type="search" placeholder="Kart, kategori veya teknik terim ara…"></div><div id="apxCards" class="apx-grid"></div></div><div id="apxWorkbookView" class="apx-view"><div class="apx-tools apx-noprint"><input id="apxTaskSearch" class="apx-search" type="search" placeholder="Görev veya modül ara…"></div><p class="apx-muted">Görevleri tamamla ve kanıtını kaydet. Bu kişisel çalışma kaydıdır; resmî öğretmen onayı değildir.</p><div id="apxTaskList" class="apx-grid"></div></div><div id="apxQuizView" class="apx-view"><div class="apx-panel"><div class="apx-tools apx-noprint"><select id="apxQuizModule" aria-label="Sınav modülü"><option value="all">Tüm modüller</option></select><button class="btn btn-gold" id="apxStartQuiz">10 soruluk test başlat</button></div><div class="apx-warning">Bu soru bankası kişisel tekrar içindir. Puanlar resmî sınav veya sertifika sonucu değildir.</div><div id="apxQuizHost"><div class="apx-empty">Bir modül seçip testi başlat.</div></div></div></div>
 <div id="apxOfficialView" class="apx-view"><div class="apx-panel"><div class="apx-tools apx-noprint"><div><h3>Yayımlanmış öğrenci sınavları</h3><p class="apx-muted">Bu sınavlar yönetici tarafından yayımlanır ve sunucuda puanlanır. Stagepulse içi değerlendirmedir; resmî mesleki yeterlilik veya akreditasyon belgesi değildir.</p></div><button class="btn btn-secondary" id="apxOfficialRefresh">Sınavları yenile</button></div><div id="apxOfficialStatus" class="report-box" role="status" aria-live="polite">Sınav listesi henüz yüklenmedi.</div><div id="apxOfficialHost"><div class="apx-empty">Sınavları görmek için yenile düğmesine bas.</div></div></div></div>
 <div id="apxPrintBook" class="apx-print-book" aria-hidden="true"></div><div id="apxStatus" class="report-box" role="status" aria-live="polite">Eğitim kataloğu yükleniyor…</div>';
 footer.before(page);addStyles();
}
function metrics(){
 if(!catalog)return;
 const m=modules(),t=tasks(),q=questions();
 const doneM=state.completedLessons.filter(id=>m.some(x=>x.id===id)).length;
 const doneT=Object.values(state.doneTasks).filter(Boolean).length;
 const percent=m.length+t.length?Math.round((doneM+doneT)*100/(m.length+t.length)):0;
 $('apxModules').textContent=m.length;$('apxTasksCount').textContent=t.length;$('apxQuestionsCount').textContent=q.length;$('apxProgress').textContent=percent+'%';$('apxBar').style.width=percent+'%';
}
function renderList(){
 const query=($('apxLessonSearch').value||'').toLocaleLowerCase('tr-TR');
 const found=modules().filter(m=>(m.title+' '+m.level+' '+m.objective).toLocaleLowerCase('tr-TR').includes(query));
 $('apxList').innerHTML=found.length?found.map(m=>'<button class="apx-lesson '+(m.id===selected?'active':'')+'" data-apx-lesson="'+esc(m.id)+'"><strong>'+esc(m.order)+'. '+esc(m.title)+'</strong><small>'+esc(m.level)+' · '+(state.completedLessons.includes(m.id)?'Çalışıldı':'Bekliyor')+'</small></button>').join(''):'<div class="apx-empty">Eşleşen modül bulunamadı.</div>';
}
function renderLesson(id){
 const m=modules().find(x=>x.id===id);if(!m)return;selected=id;renderList();
 $('apxDetail').innerHTML='<span class="apx-pill">'+esc(m.level)+'</span><span class="apx-pill">'+arr(m.tasks).length+' uygulama görevi</span><span class="apx-pill">'+arr(m.questions).length+' kontrol sorusu</span><h3>'+esc(m.title)+'</h3><p>'+esc(m.objective)+'</p><strong>Görsel sinyal / iş akışı</strong><div class="apx-flow">'+arr(m.flow).map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><div class="apx-facts">'+arr(m.points).map(x=>'<div class="apx-fact">'+esc(x)+'</div>').join('')+'</div><div class="apx-example"><strong>'+esc(m.formula.label)+'</strong><p><code>'+esc(m.formula.expression)+'</code></p><p>'+esc(m.formula.note)+'</p><hr><strong>Çözümlü örnek</strong><p>'+esc(m.worked_example.scenario)+'</p><p><b>Sonuç:</b> '+esc(m.worked_example.answer)+'</p><ol>'+arr(m.worked_example.steps).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div><div class="apx-warning"><strong>Teknik sınır / güvenlik:</strong> '+esc(m.caution)+'</div><div class="apx-actions apx-noprint"><button class="btn btn-gold" data-apx-done="'+esc(m.id)+'">'+(state.completedLessons.includes(m.id)?'Çalışıldı işaretini kaldır':'Modülü çalışıldı işaretle')+'</button><button class="btn btn-secondary" data-apx-video="'+esc(m.video_id||'')+'">İlgili video</button><button class="btn btn-secondary" data-apx-pdf="'+esc(m.pdf_file||'')+'">İlgili PDF</button><button class="btn btn-secondary" data-apx-modquiz="'+esc(m.id)+'">Bu modülden soru çöz</button></div><p class="apx-muted" style="font-size:11px">Video ve PDF düğmeleri mevcut Stagepulse kütüphanelerini açar. Video dosyasının ayrıca yayımlanmış olması gerekir.</p>';
}
function renderCards(){
 const query=($('apxCardSearch').value||'').toLocaleLowerCase('tr-TR');
 const found=arr(catalog.reference_cards).filter(c=>(c.category+' '+c.title+' '+c.principle+' '+c.check+' '+c.limit).toLocaleLowerCase('tr-TR').includes(query));
 $('apxCards').innerHTML=found.length?found.map(c=>'<article class="apx-card"><span class="apx-pill">'+esc(c.category)+'</span><h4>'+esc(c.title)+'</h4><p>'+esc(c.principle)+'</p><p><strong>Kontrol:</strong> '+esc(c.check)+'</p><small>Teknik sınır: '+esc(c.limit)+'</small></article>').join(''):'<div class="apx-empty">Kart bulunamadı.</div>';
}
function renderTasks(){
 const query=($('apxTaskSearch').value||'').toLocaleLowerCase('tr-TR');
 const found=tasks().filter(t=>(t.title+' '+t.moduleTitle+' '+t.scenario+' '+t.deliverable).toLocaleLowerCase('tr-TR').includes(query));
 $('apxTaskList').innerHTML=found.length?found.map(t=>'<article class="apx-task"><span class="apx-pill">'+esc(t.moduleTitle)+'</span><h4>'+esc(t.title)+'</h4><p><strong>Görev:</strong> '+esc(t.scenario)+'</p><p><strong>Beklenen kanıt:</strong> '+esc(t.deliverable)+'</p><p><strong>Kontrol ölçütü:</strong> '+esc(t.rubric)+'</p><label><input type="checkbox" data-apx-task="'+esc(t.id)+'" '+(state.doneTasks[t.id]?'checked':'')+'> Bu görevi tamamladım</label><textarea class="apx-evidence" rows="3" maxlength="1200" data-apx-evidence="'+esc(t.id)+'" placeholder="Kanıt, ölçüm, dosya adı veya saha notu…">'+esc(state.evidence[t.id]||'')+'</textarea></article>').join(''):'<div class="apx-empty">Görev bulunamadı.</div>';
}
function shuffle(a){const x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function renderQuizSelect(){$('apxQuizModule').innerHTML='<option value="all">Tüm modüller</option>'+modules().map(m=>'<option value="'+esc(m.id)+'">'+esc(m.title)+'</option>').join('');}
function startQuiz(id){
 const pool=questions().filter(q=>!id||id==='all'||q.moduleId===id),set=shuffle(pool).slice(0,Math.min(10,pool.length)),host=$('apxQuizHost');
 if(!set.length){host.innerHTML='<div class="apx-empty">Soru bulunamadı.</div>';return;}
 host.innerHTML='<form id="apxQuizForm"><h3>'+esc(id&&id!=='all'?modules().find(m=>m.id===id).title:'Genel tekrar')+' · '+set.length+' soru</h3>'+set.map((q,i)=>'<fieldset class="apx-question"><legend>'+(i+1)+'. '+esc(q.prompt)+'</legend>'+arr(q.options).map((o,j)=>'<label class="apx-option"><input type="radio" name="apxq'+i+'" value="'+j+'" required><span>'+esc(o)+'</span></label>').join('')+'</fieldset>').join('')+'<button class="btn btn-gold" type="submit">Yanıtları değerlendir</button></form>';
 $('apxQuizForm').addEventListener('submit',e=>{
  e.preventDefault();let score=0;
  const result=set.map((q,i)=>{const selectedAnswer=host.querySelector('input[name="apxq'+i+'"]:checked');const answer=selectedAnswer?Number(selectedAnswer.value):-1;const ok=answer===Number(q.answer_index);if(ok)score++;return {q:q,ok:ok};});
  const attempt={at:new Date().toISOString(),moduleId:id||'all',score:score,total:set.length,percent:Math.round(score*100/set.length)};
  state.attempts.push(attempt);state.attempts=state.attempts.slice(-20);saveState('Test sonucu kişisel çalışma geçmişine kaydedildi.');
  host.innerHTML='<div class="apx-example"><strong>Sonuç: '+score+'/'+set.length+' · %'+attempt.percent+'</strong><p>'+(attempt.percent>=70?'Tekrar testi hedef seviyede tamamlandı.':'Yanlış maddeleri inceleyip atlas konularını tekrar et.')+'</p></div>'+result.map((r,i)=>'<article class="apx-question"><strong>'+(i+1)+'. '+esc(r.q.prompt)+'</strong><div class="apx-answer '+(r.ok?'ok':'bad')+'">'+(r.ok?'Doğru':'Yanlış · Doğru yanıt: '+esc(r.q.options[r.q.answer_index])+' · ')+esc(r.q.explanation)+'</div></article>').join('')+'<div class="apx-actions"><button class="btn btn-gold" id="apxAgain">Yeni soru seti</button></div>';
  $('apxAgain').addEventListener('click',()=>startQuiz(id||'all'));
 });
}
let activeOfficialExam=null;
function officialHostStatus(message){
 const el=$('apxOfficialStatus');if(el)el.textContent=message;
}
async function refreshOfficialExams(){
 const host=$('apxOfficialHost');if(!host)return;
 if(typeof currentRole==='undefined'||currentRole!=='student'){
  host.innerHTML='<div class="apx-empty">Yayımlanmış sınavlara öğrenci hesabıyla erişilir. Yönetici sınavları yönetim panelinden hazırlar.</div>';
  officialHostStatus('Öğrenci hesabı ile giriş yap.');
  return;
 }
 if(typeof appAuthorized!=='undefined'&&!appAuthorized){
  host.innerHTML='<div class="apx-empty">Sınav erişimi için etkin öğrenci lisansı ve onaylı kayıt gerekir.</div>';
  officialHostStatus('Lisans ve öğrenci kaydı doğrulanmalı.');
  return;
 }
 if(!window.StagepulseEducationApi){
  host.innerHTML='<div class="apx-empty">Eğitim sunucusu bağlantısı bu platformda kullanılamıyor.</div>';
  officialHostStatus('Yerel uygulama köprüsü bulunamadı.');
  return;
 }
 host.innerHTML='<div class="apx-empty">Yayımlanmış sınavlar sunucudan alınıyor…</div>';
 try{
  const result=await window.StagepulseEducationApi.request('published_exams');
  const exams=Array.isArray(result.exams)?result.exams:[];
  host.innerHTML=exams.length?exams.map(exam=>'<article class="apx-task"><h3>'+esc(exam.title)+'</h3><p>'+esc(exam.description||'Stagepulse içi öğrenci değerlendirmesi')+'</p><p class="apx-muted">'+(exam.duration_minutes?esc(exam.duration_minutes)+' dakika':'Süre sınırı yok')+' · '+esc(exam.attempts_allowed)+' deneme hakkı</p><button class="btn btn-gold" data-official-exam="'+esc(exam.id)+'">Sınava başla</button></article>').join(''):'<div class="apx-empty">Şu anda yayımlanmış sınav bulunmuyor.</div>';
  officialHostStatus(exams.length+' yayımlanmış sınav listelendi. Sorular ve sonuçlar sunucuda yönetilir.');
 }catch(error){
  host.innerHTML='<div class="apx-warning">Sınavlar yüklenemedi: '+esc(error.message||String(error))+'</div>';
  officialHostStatus('Eğitim sunucusu isteği başarısız.');
 }
}
async function beginOfficialExam(examId){
 const host=$('apxOfficialHost');if(!host)return;
 if(activeOfficialExam){officialHostStatus('Önce açık sınavı tamamla.');return;}
 host.innerHTML='<div class="apx-empty">Sınav başlatılıyor…</div>';
 try{
  const result=await window.StagepulseEducationApi.request('exam_begin',{exam_id:examId});
  if(!result.attempt?.id||!Array.isArray(result.questions)||!result.questions.length)throw new Error('Sunucu geçerli sınav/deneme verisi döndürmedi.');
  activeOfficialExam={attemptId:result.attempt.id,exam:result.exam,questions:result.questions};
  const fields=result.questions.map((q,index)=>{
   const id=esc(q.id),type=String(q.question_type||'single_choice'),question=esc(q.question_text);
   let controls='';
   if(type==='true_false'){
    controls='<label class="apx-option"><input type="radio" name="q_'+id+'" value="true" required><span>Doğru</span></label><label class="apx-option"><input type="radio" name="q_'+id+'" value="false" required><span>Yanlış</span></label>';
   }else if(type==='short_answer'){
    controls='<textarea class="apx-evidence" name="q_'+id+'" rows="3" maxlength="2000" required aria-label="Yanıt"></textarea>';
   }else if(type==='multiple_choice'){
    controls=arr(q.options).map(option=>'<label class="apx-option"><input type="checkbox" name="q_'+id+'" value="'+esc(option)+'"><span>'+esc(option)+'</span></label>').join('');
   }else{
    controls=arr(q.options).map(option=>'<label class="apx-option"><input type="radio" name="q_'+id+'" value="'+esc(option)+'" required><span>'+esc(option)+'</span></label>').join('');
   }
   return '<fieldset class="apx-question" data-official-question="'+id+'" data-question-type="'+esc(type)+'"><legend>'+(index+1)+'. '+question+'</legend><small class="apx-muted">'+esc(q.points)+' puan</small>'+controls+'</fieldset>';
  }).join('');
  host.innerHTML='<form id="apxOfficialExamForm"><div class="apx-warning"><strong>'+esc(result.exam.title)+'</strong><p>Yanıtlar sunucuya gönderilir. Doğru cevaplar istemciye verilmez; puan ve süre sunucuda hesaplanır.</p>'+(result.exam.duration_minutes?'<p>Süre sınırı: '+esc(result.exam.duration_minutes)+' dakika.</p>':'')+'</div>'+fields+'<button class="btn btn-gold" type="submit">Sınavı bitir ve gönder</button></form>';
  officialHostStatus('Sınav başladı. Yanıtları tamamlayıp gönder.');
 }catch(error){
  activeOfficialExam=null;
  host.innerHTML='<div class="apx-warning">Sınav başlatılamadı: '+esc(error.message||String(error))+'</div>';
  officialHostStatus('Sınav başlatma isteği başarısız.');
 }
}
async function submitOfficialExam(form){
 if(!activeOfficialExam)return;
 const submit=form.querySelector('button[type="submit"]');if(submit)submit.disabled=true;
 const answers={};
 try{
  form.querySelectorAll('[data-official-question]').forEach(group=>{
   const id=group.dataset.officialQuestion,type=group.dataset.questionType;
   if(type==='true_false'){
    const selected=group.querySelector('input[type="radio"]:checked');
    if(selected)answers[id]=selected.value==='true';
   }else if(type==='multiple_choice'){
    answers[id]=Array.from(group.querySelectorAll('input[type="checkbox"]:checked')).map(x=>x.value);
   }else if(type==='short_answer'){
    answers[id]=(group.querySelector('textarea')?.value||'').trim();
   }else{
    const selected=group.querySelector('input[type="radio"]:checked');
    if(selected)answers[id]=selected.value;
   }
  });
  const result=await window.StagepulseEducationApi.request('exam_submit',{attempt_id:activeOfficialExam.attemptId,answers});
  const r=result.result||{};
  activeOfficialExam=null;
  $('apxOfficialHost').innerHTML='<div class="apx-example"><strong>Sunucu sonucu: '+esc(r.score)+' / '+esc(r.max_score)+' puan · %'+esc(r.percent)+'</strong><p>'+(r.passed?'Başarılı':'Başarısız')+' · '+esc(r.correct_count)+' / '+esc(r.question_count)+' doğru · '+esc(r.status)+'</p><p>Sonuç '+esc(r.submitted_at||'')+' tarihinde kaydedildi. Puanlama sunucuda yapıldı.</p></div><button class="btn btn-secondary" id="apxOfficialRefreshAfterSubmit">Sınav listesini yenile</button>';
  $('apxOfficialRefreshAfterSubmit')?.addEventListener('click',refreshOfficialExams);
  officialHostStatus('Sınav sunucuya teslim edildi ve notlandırıldı.');
 }catch(error){
  if(submit)submit.disabled=false;
  officialHostStatus('Sınav gönderilemedi: '+(error.message||String(error)));
  const note=document.createElement('div');note.className='apx-warning';note.textContent='Yanıtlar henüz sunucu tarafından teslim alındı olarak doğrulanmadı. Bağlantıyı kontrol edip yeniden gönder.';form.prepend(note);
 }
}
function updateCalcs(){
 const f=Number($('apxFreq').value),d=Number($('apxDist').value),db=Number($('apxDb').value);
 $('apxWaveOut').textContent=f>0?(343/f).toLocaleString('tr-TR',{maximumFractionDigits:4})+' m':'Geçerli frekans gir';
 $('apxDelayOut').textContent=d>=0?(d/343*1000).toLocaleString('tr-TR',{maximumFractionDigits:2})+' ms':'Geçerli mesafe gir';
 $('apxDbOut').textContent=Number.isFinite(db)?Math.pow(10,db/20).toLocaleString('tr-TR',{maximumFractionDigits:4})+' ×':'Geçerli dB gir';
}
function view(name){
 document.querySelectorAll('[data-apx-tab]').forEach(b=>b.classList.toggle('active',b.dataset.apxTab===name));
 ['atlas','cards','workbook','quiz','official'].forEach(v=>$('apx'+v[0].toUpperCase()+v.slice(1)+(v==='atlas'?'':'View')).classList.toggle('active',v===name));
}
function printBook(){
 const root=$('apxRoot'),host=$('apxPrintBook');
 if(!catalog||!root||!host)return;
 const pages=modules().map(m=>{
  const flow=arr(m.flow).map(x=>'<span>'+esc(x)+'</span>').join('');
  const points=arr(m.points).map(x=>'<li>'+esc(x)+'</li>').join('');
  const steps=arr(m.worked_example.steps).map(x=>'<li>'+esc(x)+'</li>').join('');
  const practice=arr(m.tasks).map((t,i)=>'<article class="apx-print-box"><strong>Uygulama '+(i+1)+': '+esc(t.title)+'</strong><p>'+esc(t.scenario)+'</p><p><b>Beklenen kanıt:</b> '+esc(t.deliverable)+'</p><p><b>Kontrol:</b> '+esc(t.rubric)+'</p></article>').join('');
  const check=arr(m.questions).map((q,i)=>'<article class="apx-print-box"><strong>Soru '+(i+1)+': '+esc(q.prompt)+'</strong><ol type="A">'+arr(q.options).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p><b>Yanıt:</b> '+esc(q.options[q.answer_index])+'</p><p>'+esc(q.explanation)+'</p></article>').join('');
  return '<section class="apx-print-page"><div class="apx-print-kicker">STAGEPULSE AKADEMİ · MODÜL '+esc(m.order)+'</div><h1>'+esc(m.title)+'</h1><p><b>Seviye:</b> '+esc(m.level)+'</p><p><b>Öğrenme hedefi:</b> '+esc(m.objective)+'</p><h2>İş akışı</h2><div class="apx-flow">'+flow+'</div><h2>Temel teknik bilgiler</h2><ul>'+points+'</ul><div class="apx-print-box"><h2>'+esc(m.formula.label)+'</h2><p class="apx-print-formula">'+esc(m.formula.expression)+'</p><p>'+esc(m.formula.note)+'</p></div><div class="apx-print-box"><h2>Çözümlü örnek</h2><p>'+esc(m.worked_example.scenario)+'</p><p><b>Sonuç:</b> '+esc(m.worked_example.answer)+'</p><ol>'+steps+'</ol></div><h2>Uygulama görevleri</h2>'+practice+'<h2>Bilgi kontrolü ve açıklamalar</h2>'+check+'<div class="apx-warning"><b>Teknik sınır / güvenlik:</b> '+esc(m.caution)+'</div><p class="apx-print-foot">Stagepulse Ses Merkezi · Kişisel eğitim materyali. Resmî yeterlilik veya akreditasyon belgesi değildir.</p></section>';
 }).join('');
 const cards=arr(catalog.reference_cards).map(c=>'<article class="apx-print-card"><small>'+esc(c.category)+'</small><h3>'+esc(c.title)+'</h3><p>'+esc(c.principle)+'</p><p><b>Kontrol:</b> '+esc(c.check)+'</p><p><b>Sınır:</b> '+esc(c.limit)+'</p></article>').join('');
 host.innerHTML='<section class="apx-print-cover"><div class="apx-print-kicker">STAGEPULSE AKADEMİ</div><h1>RESİMLİ SES MÜHENDİSLİĞİ</h1><h2>Görsel eğitim atlası ve saha çalışma kitabı</h2><p>'+modules().length+' modül · '+tasks().length+' uygulama görevi · '+questions().length+' açıklamalı soru · '+arr(catalog.reference_cards).length+' hızlı referans kartı</p><p>Ses fiziğinden canlı ses operasyonuna, dijital mikserlerden akustik ölçüme kadar özgün Stagepulse çalışma materyali.</p><p class="apx-print-foot">Teknik varsayımlar, ölçüm sınırları ve güvenlik uyarıları konu içinde belirtilmiştir.</p></section>'+pages+'<section class="apx-print-reference"><h1>HIZLI REFERANS KARTLARI</h1><div class="apx-print-card-grid">'+cards+'</div></section>';
 root.classList.add('apx-print-mode');
 const cleanup=()=>{root.classList.remove('apx-print-mode');window.removeEventListener('afterprint',cleanup);};
 window.addEventListener('afterprint',cleanup);
 window.setTimeout(()=>window.print(),80);
}

function bind(){
 $('apxPrint').addEventListener('click',printBook);
 $('apxVideos').addEventListener('click',()=>typeof setPage==='function'&&setPage('videoacademy'));
 $('apxPdfs').addEventListener('click',()=>typeof setPage==='function'&&setPage('pdf'));
 document.querySelectorAll('[data-apx-tab]').forEach(b=>b.addEventListener('click',()=>{
  view(b.dataset.apxTab);
  if(b.dataset.apxTab==='official')refreshOfficialExams();
 }));
 $('apxLessonSearch').addEventListener('input',renderList);$('apxCardSearch').addEventListener('input',renderCards);$('apxTaskSearch').addEventListener('input',renderTasks);
 ['apxFreq','apxDist','apxDb'].forEach(id=>$(id).addEventListener('input',updateCalcs));
 $('apxStartQuiz').addEventListener('click',()=>startQuiz($('apxQuizModule').value));
 $('apxOfficialRefresh')?.addEventListener('click',refreshOfficialExams);
 $('apxOfficialHost')?.addEventListener('click',e=>{
  const button=e.target.closest('[data-official-exam]');
  if(button)beginOfficialExam(button.dataset.officialExam);
 });
 $('apxOfficialHost')?.addEventListener('submit',e=>{
  const form=e.target.closest('#apxOfficialExamForm');
  if(form){e.preventDefault();submitOfficialExam(form);}
 });
 $('apxList').addEventListener('click',e=>{const b=e.target.closest('[data-apx-lesson]');if(b)renderLesson(b.dataset.apxLesson);});
 $('apxDetail').addEventListener('click',e=>{
  const done=e.target.closest('[data-apx-done]');if(done){const id=done.dataset.apxDone;state.completedLessons=state.completedLessons.includes(id)?state.completedLessons.filter(x=>x!==id):state.completedLessons.concat(id);saveState('Modül durumu kişisel kayda işlendi.');renderLesson(id);return;}
  const video=e.target.closest('[data-apx-video]');if(video){if(typeof setPage==='function')setPage('videoacademy');window.setTimeout(()=>{if(typeof stagepulseSelectVideoLesson==='function'&&video.dataset.apxVideo)stagepulseSelectVideoLesson(video.dataset.apxVideo);},100);return;}
  const pdf=e.target.closest('[data-apx-pdf]');if(pdf){if(typeof setPage==='function')setPage('pdf');if(pdf.dataset.apxPdf&&typeof openStudentPdf==='function')window.setTimeout(()=>openStudentPdf(pdf.dataset.apxPdf),100);return;}
  const quiz=e.target.closest('[data-apx-modquiz]');if(quiz){$('apxQuizModule').value=quiz.dataset.apxModquiz;view('quiz');startQuiz(quiz.dataset.apxModquiz);}
 });
 $('apxTaskList').addEventListener('change',e=>{
  const check=e.target.closest('[data-apx-task]');if(check){state.doneTasks[check.dataset.apxTask]=check.checked;saveState('Uygulama görevi kişisel kayda işlendi.');}
  const evidence=e.target.closest('[data-apx-evidence]');if(evidence)saveState('Görev kanıtı kişisel kayda kaydedildi.');
 });
 $('apxTaskList').addEventListener('input',e=>{
  const field=e.target.closest('[data-apx-evidence]');if(!field)return;
  state.evidence[field.dataset.apxEvidence]=field.value.slice(0,1200);
  try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(_){}
 });
}
async function load(){
 const response=await fetch(DATA_FILE,{cache:'no-store'});if(!response.ok)throw new Error('Eğitim kataloğu HTTP '+response.status);
 const data=await response.json();
 if(!data||data.schema_version!=='1.0.0'||!Array.isArray(data.modules)||data.modules.length<20||!Array.isArray(data.reference_cards))throw new Error('Eğitim kataloğu şeması geçersiz.');
 const ids=new Set();
 data.modules.forEach(m=>{if(!m.id||ids.has(m.id)||!Array.isArray(m.tasks)||!m.tasks.length||!Array.isArray(m.questions)||!m.questions.length||!Array.isArray(m.flow)||!m.formula||!m.worked_example)throw new Error('Modülde yinelenen kimlik veya eksik eğitim içeriği: '+m.id);ids.add(m.id);});
 catalog=data;readState();renderQuizSelect();renderList();renderCards();renderTasks();updateCalcs();metrics();renderLesson(modules()[0].id);
 $('apxStatus').textContent=modules().length+' modül · '+tasks().length+' görev · '+questions().length+' açıklamalı soru · '+catalog.reference_cards.length+' referans kartı yüklendi.';
}
function init(){
 mount();bind();
 load().catch(e=>{if($('apxStatus'))$('apxStatus').textContent='Eğitim atlası yüklenemedi: '+e.message;console.error('Stagepulse Academy Plus:',e);});
}
window.addEventListener('DOMContentLoaded',init,{once:true});
})();