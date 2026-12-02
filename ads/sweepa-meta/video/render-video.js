const {chromium}=require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');
const F='../tidify/assets/fonts',C='./cr';
const lines=["Pamięć znowu pełna?","Brak miejsca nawet na jedno zdjęcie?","10 000 zdjęć. Oglądasz może 50.","Zrzuty ekranu, których już nigdy nie otworzysz.","To samo zdjęcie. 12 razy.","Porządki w galerii nie muszą zajmować całego weekendu.","Najlepsze zdjęcia giną pod stertą śmieci.","Płacisz za chmurę pełną nieostrych zdjęć?","Usuwasz zdjęcia jedno po drugim? Po prostu przesuń.","Bez niekończącego się skanowania. Przesuń i gotowe."];
const BG="radial-gradient(circle at 12% 6%, rgba(255,158,210,.55), transparent 40%), radial-gradient(circle at 92% 62%, rgba(134,239,230,.45), transparent 42%), linear-gradient(165deg, #7452FA 0%, #5B55F0 42%, #2E8BFF 100%)";
const faces=[500,600,700,800].map(w=>`@font-face{font-family:PJS;font-weight:${w};src:url('file://${F}/PlusJakartaSans-${w}.ttf')}`).join('');
const DUR=8,FPS=30;
// 1080x1920 layout
function page(text){const cw=600,ch=Math.round(cw*1460/667);return `<!doctype html><html><head><meta charset="utf-8"><style>${faces}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:PJS;color:#fff;background:${BG};position:relative}
.t{position:absolute;left:72px;right:72px;top:200px;height:430px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;animation:tin .7s cubic-bezier(.2,.8,.2,1) both, out .5s 5.7s ease-in both}
h1{font-weight:800;font-size:90px;line-height:1.08;letter-spacing:-1.5px;text-wrap:balance}
.cap{position:absolute;left:0;right:0;top:640px;text-align:center;font-weight:700;font-size:40px;opacity:0}
.cap span{display:inline-block;background:rgba(255,255,255,.18);border:2px solid rgba(255,255,255,.35);padding:12px 30px;border-radius:999px}
.c1{animation:cin .4s .6s both, cout .3s 2.3s both}.c2{animation:cin .4s 2.6s both, cout .3s 4.0s both}.c3{animation:cin .4s 4.3s both, cout .3s 5.7s both}
.ph{position:absolute;left:50%;top:740px;width:${cw}px;height:${ch}px;margin-left:-${cw/2}px;border-radius:44px;overflow:hidden;background:#F2F3F5;
box-shadow:0 30px 70px rgba(20,10,80,.40),0 0 0 8px rgba(255,255,255,.22);animation:pin .8s .2s cubic-bezier(.2,.8,.2,1) both, out .5s 5.7s ease-in both}
.s{position:absolute;inset:0;background-size:100% 100%}
.s1{background-image:url('file://${C}/screen_1_swipe.png');animation:tilt 1.1s 1.0s ease-in-out both, sl .5s 2.3s ease-in-out both}
.s2{background-image:url('file://${C}/screen_2_piles.png');animation:sr .5s 2.3s ease-in-out both, sl .5s 4.0s ease-in-out both}
.s4{background-image:url('file://${C}/screen_4_bin.png');animation:sr .5s 4.0s ease-in-out both}
.f{position:absolute;left:50%;top:1380px;width:110px;height:110px;margin-left:-55px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 6px 20px rgba(20,10,80,.35);opacity:0;animation:fin 1.1s 1.0s ease-in-out both}
.end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;animation:ein .6s 6.1s cubic-bezier(.2,.8,.2,1) both}
.end img{width:260px;height:260px;border-radius:62px;box-shadow:0 20px 50px rgba(20,10,80,.4)}
.end b{font-size:110px;font-weight:800;margin-top:44px;letter-spacing:-2px}
.end p{font-size:44px;font-weight:600;margin-top:10px;opacity:.92}
.end i{font-style:normal;margin-top:70px;background:#121214;color:#fff;font-weight:700;font-size:46px;padding:30px 64px;border-radius:999px}
@keyframes tin{from{opacity:0;transform:translateY(-60px)}to{opacity:1;transform:none}}
@keyframes out{to{opacity:0;transform:scale(.94)}}
@keyframes pin{from{opacity:0;transform:translateY(300px)}to{opacity:1;transform:none}}
@keyframes cin{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@keyframes cout{to{opacity:0}}
@keyframes tilt{0%{transform:none}45%{transform:translateX(-90px) rotate(-4deg)}100%{transform:none}}
@keyframes fin{0%{opacity:0;transform:none}15%{opacity:1}55%{opacity:1;transform:translateX(-230px)}80%{opacity:0;transform:translateX(-260px)}100%{opacity:0}}
@keyframes sl{to{transform:translateX(-100%)}}
@keyframes sr{from{transform:translateX(100%)}to{transform:none}}
@keyframes ein{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
.s2,.s4{transform:translateX(100%)}
</style></head><body>
<div class="t"><h1 id="h">${text}</h1></div>
<div class="cap c1"><span>← do kosza · zostaw →</span></div>
<div class="cap c2"><span>Duplikaty i zrzuty ekranu osobno</span></div>
<div class="cap c3"><span>Nic nie znika bez Twojej zgody</span></div>
<div class="ph"><div class="s s1"></div><div class="s s2"></div><div class="s s4"></div></div><div class="f"></div>
<div class="end"><img src="file://${C}/icon.png"><b>Sweepa</b><p>Porządki w galerii przesunięciem palca</p><i>Pobierz z Google Play</i></div>
<script>const box=document.querySelector('.t'),h=document.getElementById('h');let s=90;while(box.scrollHeight>box.clientHeight+1&&s>40){s-=2;h.style.fontSize=s+'px'}
document.getAnimations().forEach(a=>a.pause());window.seek=t=>document.getAnimations().forEach(a=>a.currentTime=t*1000);</script></body></html>`}
(async()=>{const only=process.argv[2]?process.argv[2].split(',').map(Number):[...Array(10).keys()].map(i=>i+1);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const i of only){const n=String(i).padStart(2,'0');const dir=`${C}/vid/f${n}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(`${C}/v.html`,page(lines[i-1]));await p.goto(`file://${C}/v.html`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 for(let k=0;k<DUR*FPS;k++){await p.evaluate(t=>window.seek(t),k/FPS);await p.screenshot({path:`${dir}/${String(k).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
 execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',`${dir}/%04d.jpg`,'-c:v','libx264','-pix_fmt','yuv420p','-profile:v','high','-crf','19','-movflags','+faststart',`${C}/vid/sweepa-pl-${n}-9x16.mp4`]);
 fs.rmSync(dir,{recursive:true,force:true});console.log('done',n);}
await b.close();})();
