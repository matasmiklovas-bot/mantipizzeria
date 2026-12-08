import { baseUrl } from "@/lib/oauth";
import { me } from "@/lib/session";

export const dynamic = "force-dynamic";

const PAGE = `<!doctype html><html lang="lt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Naudotojai · Coldai</title><meta name="theme-color" content="#000000"><link rel="icon" href="/icon.svg">
<style>
:root{color-scheme:dark;--bg:#000;--card:#111113;--line:#232326;--mute:#8e8e93;--red:#ff453a;--green:#30d158}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:#f5f5f7;font:16px/1.45 -apple-system,BlinkMacSystemFont,"Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:760px;margin:0 auto;padding:calc(28px + env(safe-area-inset-top)) 18px calc(120px + env(safe-area-inset-bottom))}
a.back{color:var(--mute);text-decoration:none;font-size:15px}h1{font-size:34px;letter-spacing:-.02em;margin:10px 0 4px}p.sub{color:var(--mute);margin:0 0 22px}
.tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}.chip{background:var(--card);border:1px solid var(--line);color:#f5f5f7;border-radius:999px;padding:9px 14px;font:500 14px/1 inherit;cursor:pointer}
ul{list-style:none;margin:0;padding:0;background:var(--card);border-radius:18px;overflow:hidden;border:1px solid var(--line)}
li{display:flex;align-items:center;gap:14px;padding:14px 16px;border-top:1px solid var(--line)}li:first-child{border-top:0}
li.me{opacity:.75}label{display:flex;align-items:center;gap:14px;flex:1;min-width:0;cursor:pointer}
input[type=checkbox]{width:24px;height:24px;accent-color:var(--red);flex:none}
.av{width:40px;height:40px;border-radius:50%;background:#2c2c2e;display:grid;place-items:center;font-weight:600;flex:none}
.t{min-width:0;flex:1}.t b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.t small{display:block;color:var(--mute);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tag{font-size:12px;color:var(--green);border:1px solid rgba(48,209,88,.4);border-radius:999px;padding:3px 8px;flex:none}
.bar{position:fixed;left:0;right:0;bottom:0;padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:rgba(0,0,0,.82);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-top:1px solid var(--line)}
.bar div{max-width:760px;margin:0 auto;display:flex;align-items:center;gap:12px}.bar span{flex:1;color:var(--mute);font-size:14px}
button.del{background:var(--red);color:#fff;border:0;border-radius:999px;padding:14px 22px;font:600 16px/1 inherit;cursor:pointer}button.del:disabled{opacity:.35}
.msg{margin:14px 0;padding:12px 14px;border-radius:12px;background:#1c1c1e;display:none}.msg.on{display:block}
</style></head><body><main>
<a class="back" href="/">‹ Atgal į Coldai</a><h1>Naudotojai</h1><p class="sub">Visos Coldai paskyros. Pažymėk, kuriuos ištrinti.</p>
<div class="tools"><button class="chip" id="all">Pažymėti visus, išskyrus mane</button><button class="chip" id="none">Atžymėti</button></div>
<div class="msg" id="msg"></div><ul id="list"><li><span class="t"><small>Kraunama…</small></span></li></ul></main>
<div class="bar"><div><span id="cnt">Nieko nepažymėta</span><button class="del" id="go" disabled>Ištrinti</button></div></div>
<script>
let me="",users=[];const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const day=s=>new Date(s).toLocaleDateString("lt-LT");
function draw(){$("#list").innerHTML=users.map(u=>{const mine=u.id===me;const title=u.name||u.username||u.email||u.id;
 const sub=[u.username&&"@"+u.username,u.email,u.wsName&&"komanda: "+u.wsName,"nuo "+day(u.created)].filter(Boolean).join(" · ");
 return '<li class="'+(mine?"me":"")+'"><label><input type="checkbox" value="'+esc(u.id)+'"'+(mine?" disabled":"")+'><span class="av">'+esc(title.trim().charAt(0).toUpperCase()||"?")+'</span><span class="t"><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></span></label>'+(mine?'<span class="tag">Tu</span>':"")+'</li>'}).join("")||'<li><span class="t"><small>Naudotojų nėra.</small></span></li>';count()}
function picked(){return[...document.querySelectorAll("#list input:checked")].map(i=>i.value)}
function count(){const n=picked().length;$("#cnt").textContent=n?"Pažymėta: "+n:"Nieko nepažymėta";$("#go").disabled=!n}
function say(t){const m=$("#msg");m.textContent=t;m.classList.add("on")}
async function load(){const r=await fetch("/api/admin/users",{credentials:"same-origin"});const j=await r.json().catch(()=>({}));if(!r.ok){say(j.error||"Nepavyko.");$("#list").innerHTML="";return}me=j.me;users=j.users;draw()}
$("#list").addEventListener("change",count);
$("#all").onclick=()=>{document.querySelectorAll("#list input:not(:disabled)").forEach(i=>i.checked=true);count()};
$("#none").onclick=()=>{document.querySelectorAll("#list input").forEach(i=>i.checked=false);count()};
let armed=0;$("#go").onclick=async()=>{const ids=picked();if(!ids.length)return;
 if(Date.now()-armed>4000){armed=Date.now();$("#go").textContent="Tikrai ištrinti "+ids.length+"?";setTimeout(()=>{$("#go").textContent="Ištrinti"},4000);return}
 $("#go").disabled=true;$("#go").textContent="Trinama…";
 const r=await fetch("/api/admin/users",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify({delete:ids})});
 const j=await r.json().catch(()=>({}));$("#go").textContent="Ištrinti";armed=0;
 if(!r.ok){say(j.error||"Nepavyko ištrinti.");count();return}
 users=j.users;draw();say("Ištrinta naudotojų: "+j.deleted+(j.teams?", tuščių komandų su jų duomenimis: "+j.teams:"")+".")};
load();
</script></body></html>`;

export async function GET(request: Request) {
  const u = await me(request).catch(() => null);
  if (!u) return Response.redirect(`${baseUrl(request)}/login`, 302);
  if (!u.admin) return Response.redirect(`${baseUrl(request)}/`, 302);
  return new Response(PAGE, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Frame-Options": "DENY", "Referrer-Policy": "same-origin" },
  });
}
