/* QHSSE fix 2027-01-02 */
(function(){
var OLIVE=[['01','cuwo_to60YQ'],['02','1AR-gu0plwc'],['03','FEQmf5gKnOQ'],['04','YCif6vVae-Y'],['05','z7YrucLB1Pw'],['06','Pq-7rUwfqQ0'],['07','6gm2FpjU9PY'],['08','Tt-ZR2IwAEQ'],['09','Y83_bdQDInU'],['10','QZ-lDeh0I_8'],['11','lrY3jzze2CA'],['12','Yb1Mvo0KPJI']];
var TITLES=['مقدمة ومصطلحات','استلام الزيتون والفرز','الغسل والطحن والعجن','الطرد المركزي وفصل الزيت','التخزين والتعبئة والترشيح','تصنيف زيت الزيتون ومعايير الجودة','ثفل الزيتون Pomace: تركيبه ورطوبته','استخلاص زيت الثفل بالمذيبات وسلامة الهكسان','ثفل الزيتون وقودًا حيويًا وطاقة','السماد العضوي والتخمير من الثفل','مياه العصر Vegetation Water ومعالجتها بيئيًا','سلامة المعصرة QHSE والجودة والتحسين DMAIC'];
function rep(s){return s.replace(/مخططًا/g,'مضمّنًا').replace(/اختبار نهائي من 18 سؤالًا/g,'متابعة تقدم').replace(/اختبار 60 دقيقة/g,'متابعة تقدم').replace(/واختبار وشهادة إتمام قيد الإعداد/g,'ومتابعة تقدم').replace(/حفظ التقدم والشهادات/g,'حفظ التقدم').replace(/save progress and certificates/g,'save progress').replace(/إحدى عشرة دورة/g,'اثنتا عشرة دورة').replace(/132/g,'144').replace(/تأسيسي إلى متوسط/g,'أساسي').replace(/تأسيسي/g,'أساسي').replace(/مبتدئ/g,'أساسي').replace(/متوسط/g,'متقدم').replace(/اختبار وشهادة إتمام قيد الإعداد/g,'متابعة التقدم داخل المنصة').replace(/، ثم اختبار نهائي من 18 سؤالًا/g,'').replace(/ \+ اختبار 60 دقيقة/g,'').replace(/حفظ التقدم والشهادات/g,'حفظ التقدم').replace(/save progress and certificates/g,'save progress');}
function walk(n){if(n.nodeType===3){var v=rep(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return;}if(n.nodeType!==1||/SCRIPT|STYLE|TEXTAREA/.test(n.tagName))return;[].slice.call(n.childNodes).forEach(walk);}
function olive(){var cards=[].slice.call(document.querySelectorAll('article'));var card=cards.filter(function(c){var h=c.querySelector('h3');return h&&h.textContent.indexOf('عصر زيت الزيتون وثفل الزيتون')>-1;})[0];if(!card)return;var ps=card.querySelectorAll('p');if(ps[0])ps[0].textContent='متاحة الآن · متقدم · 12 درسًا مضمّنًا';if(ps[1])ps[1].textContent='12 درسًا: من الاستلام والعصر إلى تصنيف الجودة وثفل الزيتون ومياه العصر وسلامة المعصرة QHSE وDMAIC.';if(ps[2])ps[2].textContent='متابعة التقدم داخل المنصة';[].slice.call(card.querySelectorAll('*')).forEach(function(n){if(n.children.length===0&&n.textContent.trim()==='قيد الإعداد')n.textContent='متاحة الآن';});var btns=card.querySelectorAll('button');if(btns[0]){btns[0].disabled=false;btns[0].textContent='افتح تفاصيل الكورس';btns[0].onclick=function(){var d=document.getElementById('olive-course-detail');if(d){d.hidden=false;d.scrollIntoView({behavior:'smooth'});}};}if(btns[1]){btns[1].disabled=false;btns[1].textContent='تابع من آخر درس';btns[1].onclick=function(){window.open('https://www.youtube.com/playlist?list=PLMzjC7saLzi0','_blank');};}
if(!document.getElementById('olive-course-detail')){var d=document.createElement('section');d.id='olive-course-detail';d.hidden=true;var items=OLIVE.map(function(v,i){return '<li>'+(i===0?'▶ ':'🔒 ')+'<a href="https://www.youtube.com/watch?v='+v[1]+'&list=PLMzjC7saLzi0" target="_blank" rel="noopener">الدرس '+v[0]+': '+TITLES[i]+'</a>'+(i===0?'':' — يُفتح بعد إكمال الدرس السابق')+'</li>';}).join('');d.innerHTML='<h3>عصر زيت الزيتون وثفل الزيتون | Olive Oil Pressing &amp; Pomace</h3><p>متاحة الآن · متقدم · 12 درسًا مضمّنًا · متابعة التقدم داخل المنصة</p><p><a href="https://www.youtube.com/playlist?list=PLMzjC7saLzi0" target="_blank" rel="noopener">فتح قائمة التشغيل على YouTube</a></p><div style="aspect-ratio:16/9;max-width:900px"><iframe title="مشغل دروس عصر زيت الزيتون وثفل الزيتون" src="https://www.youtube.com/embed/cuwo_to60YQ?list=PLMzjC7saLzi0" style="width:100%;height:100%;border:0" allowfullscreen loading="lazy"></iframe></div><ol>'+items+'</ol>';card.parentNode.insertBefore(d,card.nextSibling);}}
function consult(){if(document.getElementById('consultations'))return;var faq=[].slice.call(document.querySelectorAll('h2')).filter(function(h){return h.textContent.indexOf('الأسئلة')>-1;})[0];var s=document.createElement('section');s.id='consultations';s.innerHTML='<h2>الاستشارات</h2><p>إرشاد مهني عام في الجودة والسلامة والصحة والبيئة QHSSE: مراجعة خطط السلامة وتقييم المخاطر، الجودة وISO 9001، خطط الطوارئ، والتدريب المهني. الاستشارة إرشادية ولا تعني اعتمادًا أو ترخيصًا رسميًا.</p><p><a href="mailto:eng.kusainj@gmail.com">طلب استشارة عبر البريد</a></p>';if(faq&&faq.parentNode)faq.parentNode.insertBefore(s,faq);else document.body.appendChild(s);var nav=document.querySelector('nav');if(nav&&!nav.querySelector('a[href="#consultations"]')){var a=document.createElement('a');a.href='#consultations';a.textContent='الاستشارات';nav.appendChild(a);}}
function certs(){var ex=document.getElementById('examPanel');if(ex)ex.style.display='none';[].slice.call(document.querySelectorAll('h2,h3')).forEach(function(h){if(h.textContent.indexOf('التحقق من شهادة')>-1){h.style.display='none';var ci=document.getElementById('certSerial');if(ci){ci.style.display='none';}}});[].slice.call(document.querySelectorAll('p,li')).forEach(function(n){var t=n.textContent;if(/شهادة إلكترونية|شهادة مدفوعة|اختبار\+شهادة|قيد التفعيل|الشهادات: التصميم/.test(t)&&t.indexOf('لا تُمنح')<0&&n.children.length<3)n.textContent='لا تُمنح شهادات حاليًا، ولا توجد اختبارات مفعلة أو شهادات للبيع، ولا اعتماد أو ترخيص رسمي.';});}
function apply(){walk(document.body);olive();consult();certs();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);else apply();
setInterval(apply,1000);
})();

(function(){var C=[['السوائل القابلة للاشتعال','PLE0_YO8Oidzc','متقدم'],['دليل OSHA','PLbxRTSYlNaO8','أساسي'],['تدريب المتدربين مع الذكاء الاصطناعي','PLA0w8BuGapO4','احترافي'],['الهندسة الزراعية مع الذكاء الاصطناعي','PLAumRTXlxmI0','متقدم'],['عصر زيت الزيتون وثفل الزيتون','PLMzjC7saLzi0','متقدم']];function fb(){if(document.getElementById('qhsseFive'))return;if(document.querySelectorAll('#academy article').length>0)return;var h=[].slice.call(document.querySelectorAll('h3')).filter(function(x){return x.textContent.indexOf('الدورات التدريبية')>-1;})[0];if(!h)return;var html='<div id="qhsseFive">';C.forEach(function(c){html+='<article><h3>'+c[0]+'</h3><p>المستوى: '+c[2]+' · 12 درسًا بالترتيب · متاحة الآن</p><p><a href="https://www.youtube.com/playlist?list='+c[1]+'" target="_blank" rel="noopener">قائمة التشغيل الرسمية على يوتيوب</a></p><iframe title="'+c[0]+'" width="560" height="315" style="max-width:100%" src="https://www.youtube.com/embed/videoseries?list='+c[1]+'" allowfullscreen loading="lazy"></iframe><ol>';for(var i=1;i<=12;i++){var n=(i<10?'0':'')+i;html+='<li>'+(i===1?'▶ ':'🔒 ')+'<a href="https://www.youtube.com/watch?list='+c[1]+'&index='+i+'" target="_blank" rel="noopener">الدرس '+n+'</a>'+(i===1?'':' — يُفتح بعد إكمال الدرس السابق')+'</li>';}html+='</ol></article>';});html+='<p>لا شهادات تُمنح حاليًا، ولا اختبارات مفعلة، ولا بيع شهادات، ولا ادعاء اعتماد أو ترخيص رسمي. العلامة QHSSE.</p></div>';h.insertAdjacentHTML('afterend',html);}setTimeout(fb,6000);setTimeout(fb,10000);})();

document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var card=b.closest('article');if(card&&card.textContent.indexOf('عصر زيت الزيتون وثفل الزيتون')>-1&&(b.textContent.indexOf('تفاصيل')>-1||b.textContent.indexOf('متابعة')>-1)){e.preventDefault();e.stopPropagation();var d=document.getElementById('olive-course-detail');if(d){d.hidden=false;d.scrollIntoView();}}},true);
setInterval(function(){[].slice.call(document.querySelectorAll('h4')).forEach(function(h){if(h.textContent.indexOf('تحقق سريع')>-1&&h.parentElement&&h.parentElement.textContent.length<600)h.parentElement.style.display='none';if(h.textContent.indexOf('شروط الحصول على الشهادة')>-1)h.textContent='سياسة الشهادات والاختبارات';});},1000);
setInterval(function(){[].slice.call(document.querySelectorAll('button')).forEach(function(b){if(b.textContent.trim()==='تحقق')b.style.display='none';});[].slice.call(document.querySelectorAll('details')).forEach(function(d){var s=d.querySelector('summary');if(s&&!s.textContent.trim())d.style.display='none';});},1000);
setInterval(function(){[].slice.call(document.querySelectorAll('details')).forEach(function(d){if(d.textContent.indexOf('لا تُمنح شهادات')>-1){var s=d.querySelector('summary');if(s)s.textContent='سياسة الشهادات والاختبارات';d.style.display='';}});},1000);

/* QHSSE upgrade 2027-01-02: learning paths, continue learning, goal picker, links hub, accessibility */
(function(){
'use strict';
function qxInit(){
try{
if(document.getElementById('qx-learning-paths'))return;
var LS={get:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
var style=document.createElement('style');style.id='qx-style';
style.textContent=[
'.qx-section{padding:56px 20px;background:linear-gradient(180deg,#07172e,#04101f);color:#eef4fb;font-family:inherit}',
'.qx-wrap{max-width:1180px;margin:auto}',
'.qx-section h2{font-size:clamp(26px,4vw,40px);margin:0 0 10px;color:#fff}.qx-section h2 span{color:#d4af37}',
'.qx-intro{color:#b9c9dc;line-height:1.9;max-width:820px}',
'.qx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin-top:26px}',
'.qx-card{background:rgba(255,255,255,.06);border:1px solid rgba(212,175,55,.35);border-radius:18px;padding:22px;box-shadow:0 14px 34px rgba(0,0,0,.25)}',
'.qx-card h3{margin:0 0 8px;color:#fff;font-size:21px}.qx-card p{color:#c4d3e6;line-height:1.8}',
'.qx-meta{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.qx-chip{border:1px solid rgba(212,175,55,.55);color:#f3d98b;border-radius:999px;padding:4px 12px;font-size:13px}',
'.qx-btn{display:inline-block;background:#d4af37;color:#07172e!important;font-weight:700;border:0;border-radius:12px;padding:11px 20px;text-decoration:none;cursor:pointer;font-size:16px}',
'.qx-btn:hover{filter:brightness(1.08)}.qx-btn:focus-visible,.qx-goal:focus-visible,.qx-a11y button:focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}',
'.qx-goals{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}.qx-goal{background:transparent;color:#eef4fb;border:1px solid #d4af37;border-radius:999px;padding:11px 20px;cursor:pointer;font-size:16px}',
'.qx-goal[aria-pressed="true"]{background:#d4af37;color:#07172e;font-weight:700}',
'.qx-rec{margin-top:18px;background:rgba(212,175,55,.12);border-inline-start:4px solid #d4af37;border-radius:12px;padding:16px 20px;line-height:1.9;color:#f5ecd2}',
'.qx-links a{display:block;text-decoration:none}.qx-links .qx-card{transition:transform .2s}.qx-links a:hover .qx-card{transform:translateY(-3px)}',
'.qx-continue{display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between}',
'.qx-streak{font-size:19px;color:#f3d98b;font-weight:700}',
'.qx-a11y{position:fixed;inset-inline-start:14px;bottom:86px;z-index:9998;display:flex;flex-direction:column;gap:8px}',
'.qx-a11y button{width:46px;height:46px;border-radius:50%;border:1px solid #d4af37;background:#07172e;color:#fff;cursor:pointer;font-size:17px;box-shadow:0 8px 20px rgba(0,0,0,.35)}',
'.qx-top{position:fixed;inset-inline-start:14px;bottom:20px;z-index:9998;width:46px;height:46px;border-radius:50%;border:0;background:#d4af37;color:#07172e;font-size:22px;cursor:pointer;display:none;box-shadow:0 8px 20px rgba(0,0,0,.35)}',
'.qx-install{position:fixed;inset-inline-end:14px;bottom:20px;z-index:9998;display:none}',
'html.qx-contrast body{background:#000!important;color:#fff!important}html.qx-contrast .qx-section{background:#000}html.qx-contrast .qx-card{background:#111;border-color:#fff}html.qx-contrast .qx-card p,html.qx-contrast .qx-intro{color:#fff}',
'@media(max-width:640px){.qx-section{padding:40px 14px}.qx-a11y{bottom:76px}}'
].join('');
document.head.appendChild(style);

/* accessibility prefs */
var prefs=LS.get('qx-a11y',{font:100,contrast:false});
function applyPrefs(){try{document.documentElement.style.fontSize=prefs.font+'%';document.documentElement.classList.toggle('qx-contrast',!!prefs.contrast);LS.set('qx-a11y',prefs);}catch(e){}}
applyPrefs();
var a11y=document.createElement('div');a11y.className='qx-a11y';a11y.setAttribute('role','toolbar');a11y.setAttribute('aria-label','إمكانية الوصول Accessibility');
a11y.innerHTML='<button type="button" data-qx="font-plus" aria-label="تكبير الخط">A+</button><button type="button" data-qx="font-minus" aria-label="تصغير الخط">A−</button><button type="button" data-qx="contrast" aria-label="تباين عالٍ" aria-pressed="'+(!!prefs.contrast)+'">◐</button>';
a11y.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-qx');
if(a==='font-plus')prefs.font=Math.min(140,prefs.font+10);
if(a==='font-minus')prefs.font=Math.max(80,prefs.font-10);
if(a==='contrast'){prefs.contrast=!prefs.contrast;b.setAttribute('aria-pressed',String(!!prefs.contrast));}
applyPrefs();});
document.body.appendChild(a11y);

/* back to top + PWA install */
var topBtn=document.createElement('button');topBtn.type='button';topBtn.className='qx-top';topBtn.textContent='↑';topBtn.setAttribute('aria-label','العودة للأعلى');
topBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
document.body.appendChild(topBtn);
window.addEventListener('scroll',function(){topBtn.style.display=(window.scrollY>600?'block':'none');},{passive:true});
var installBtn=document.createElement('button');installBtn.type='button';installBtn.className='qx-btn qx-install';installBtn.textContent='تثبيت التطبيق | Install App';
document.body.appendChild(installBtn);
var deferredPrompt=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredPrompt=e;installBtn.style.display='block';});
installBtn.addEventListener('click',function(){if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt.userChoice.then(function(){deferredPrompt=null;installBtn.style.display='none';});});

/* continue learning + streak */
var today=new Date().toISOString().slice(0,10);
var streak=LS.get('qx-streak',{days:0,last:''});
if(streak.last!==today){var y=new Date(Date.now()-864e5).toISOString().slice(0,10);streak.days=(streak.last===y)?(streak.days||0)+1:1;streak.last=today;LS.set('qx-streak',streak);}
var last=LS.get('qx-last-visit',null);
document.addEventListener('click',function(e){try{var a=e.target.closest('a[href]');if(!a)return;var h=a.href||'';
if(/youtube\.com|youtu\.be/.test(h)||a.closest('#academy')){LS.set('qx-last-visit',{title:(a.textContent||'').trim().slice(0,120)||'درس QHSSE',url:h,at:Date.now()});}}catch(err){}},true);

var paths=[
{goal:'safety',icon:'🦺',title:'مسار أساسي السلامة',en:'Safety Foundations',level:'أساسي',lessons:'36 درسًا',desc:'ابدأ بأساسيات QHSSE ثم تقييم المخاطر والتحكم بها ثم دليل OSHA، بالترتيب خطوة بخطوة.',links:[['أساسيات QHSSE','PLRtKXzvJNfpk'],['تقييم المخاطر والتحكم','PLXjumyF9QbT0'],['دليل OSHA','PLbxRTSYlNaO8']]},
{goal:'quality',icon:'🏅',title:'مسار الجودة وISO',en:'Quality & ISO',level:'أساسي إلى احترافي',lessons:'24 درسًا',desc:'الجودة وISO 9001 ولين ستة سيجما مع تقييم المخاطر لبناء نظام إدارة متكامل.',links:[['الجودة وISO 9001','PLU4RU5ozusZI'],['تقييم المخاطر والتحكم','PLXjumyF9QbT0']]},
{goal:'ai',icon:'🤖',title:'مسار الذكاء الاصطناعي في QHSSE',en:'AI in QHSSE',level:'متقدم',lessons:'24 درسًا',desc:'السلامة والصحة المهنية مع الذكاء الاصطناعي وتطبيقاته العملية في بيئة العمل.',links:[['السلامة والذكاء الاصطناعي','PLcaiNfmuhMDA'],['أساسيات QHSSE','PLRtKXzvJNfpk']]}
];
function pathCard(p){var ls=p.links.map(function(l){return '<div class="qx-meta"><a class="qx-btn" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list='+l[1]+'">ابدأ: '+l[0]+'</a></div>';}).join('');
return '<article class="qx-card" data-qx-goal="'+p.goal+'"><h3>'+p.icon+' '+p.title+'</h3><p>'+p.en+'</p><div class="qx-meta"><span class="qx-chip">المستوى: '+p.level+'</span><span class="qx-chip">'+p.lessons+'</span></div><p>'+p.desc+'</p>'+ls+'</article>';}

var social=[
['🌐','Platform | QHSSE','المنصة الرسمية','https://engkusainj-a11y.github.io/qhsse-platform/'],
['▶️','YouTube | QHSSE','الدروس والشورتس','https://youtube.com/@Eng.kusainajjar94QHSE'],
['💼','LinkedIn | QHSSE','الملف المهني','https://www.linkedin.com/in/eng-kusai-najjar-1b25b52b8/'],
['📘','Facebook | QHSSE','صفحة QHSSE','https://www.facebook.com/Eng.KusaiNajjar'],
['📸','Instagram | QHSSE','محتوى بصري قصير','https://www.instagram.com/eng.kusainajjar94qhsse/'],
['🎵','TikTok | QHSSE','مقاطع سريعة','https://www.tiktok.com/@eng.kusainajjar94qhsse'],
['📚','Books | QHSSE','الكتب الإلكترونية','https://kusainj.gumroad.com/']
];

var sec=document.createElement('section');sec.id='qx-learning-paths';sec.className='qx-section';sec.setAttribute('dir','rtl');
var continueHtml=last&&last.url
?'<div><h3>أكمل من حيث وقفت | Continue Learning</h3><p>آخر ما زرته: '+String(last.title).replace(/[<>&"]/g,'')+'</p></div><a class="qx-btn" target="_blank" rel="noopener" href="'+String(last.url).replace(/"/g,'')+'">تابع الآن</a>'
:'<div><h3>أكمل من حيث وقفت | Continue Learning</h3><p>اختر مسارًا وابدأ أول درس، وسنحفظ مكانك هنا تلقائيًا على هذا الجهاز.</p></div><a class="qx-btn" href="#academy">تصفح الأكاديمية</a>';
sec.innerHTML='<div class="qx-wrap">'
+'<div class="qx-card qx-continue">'+continueHtml+'<div class="qx-streak">🔥 سلسلة التعلم: '+(streak.days||1)+' يوم</div></div>'
+'<h2 style="margin-top:44px">مسارات <span>التعلم</span> | Learning Paths</h2>'
+'<p class="qx-intro">مسارات مرتبة من الأساسيات إلى الاحتراف، كل مسار يجمع سلاسل يوتيوب الرسمية بالترتيب الصحيح حتى لا تضيع بين الدروس.</p>'
+'<h3 style="color:#fff;margin-top:28px">ما هدفك؟ اختر وسنرشح لك المسار</h3>'
+'<div class="qx-goals" role="group" aria-label="اختيار الهدف">'
+'<button type="button" class="qx-goal" data-qx-rec="safety" aria-pressed="false">🦺 سلامة موقع</button>'
+'<button type="button" class="qx-goal" data-qx-rec="quality" aria-pressed="false">🏅 جودة وISO</button>'
+'<button type="button" class="qx-goal" data-qx-rec="ai" aria-pressed="false">🤖 ذكاء اصطناعي</button></div>'
+'<div class="qx-rec" id="qx-rec" hidden></div>'
+'<div class="qx-grid">'+paths.map(pathCard).join('')+'</div>'
+'<p class="qx-intro" style="margin-top:18px">محتوى أصلي من إعداد Eng. KUSAI NAJJAR | QHSSE لأغراض التعلم والتطوير المهني. متابعة التقدم داخل المنصة داخلية، ولا تعني شهادة رسمية أو اعتمادًا أو ترخيصًا من أي جهة.</p>'
+'<h2 style="margin-top:52px">تابعنا <span>في كل مكان</span> | Follow QHSSE</h2>'
+'<div class="qx-grid qx-links">'+social.map(function(s){return '<a target="_blank" rel="noopener" href="'+s[3]+'"><article class="qx-card"><h3>'+s[0]+' '+s[1]+'</h3><p>'+s[2]+'</p></article></a>';}).join('')+'</div>'
+'</div>';

var academy=document.getElementById('academy');
if(academy&&academy.parentNode)academy.parentNode.insertBefore(sec,academy.nextSibling);
else document.body.appendChild(sec);

var recs={safety:'نرشح لك <b>مسار أساسي السلامة</b>: ابدأ بأساسيات QHSSE ثم تقييم المخاطر ثم OSHA.',
quality:'نرشح لك <b>مسار الجودة وISO</b>: ابدأ بالجودة وISO 9001 ثم أضف تقييم المخاطر.',
ai:'نرشح لك <b>مسار الذكاء الاصطناعي في QHSSE</b>: ابدأ بسلسلة السلامة والذكاء الاصطناعي.'};
sec.addEventListener('click',function(e){var b=e.target.closest('[data-qx-rec]');if(!b)return;var g=b.getAttribute('data-qx-rec');
[].forEach.call(sec.querySelectorAll('[data-qx-rec]'),function(x){x.setAttribute('aria-pressed',String(x===b));});
var r=document.getElementById('qx-rec');if(r){r.innerHTML=recs[g]||'';r.hidden=false;}
var card=sec.querySelector('[data-qx-goal="'+g+'"]');if(card)card.scrollIntoView({behavior:'smooth',block:'center'});});
}catch(err){try{console.warn('QHSSE upgrade skipped',err);}catch(e){}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',qxInit);else qxInit();
})();
