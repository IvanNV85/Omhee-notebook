const coachPanels=['bcDashboard','bcTracks','bcLearning','bcOffline','bcProfilePanel'];
function coachView(id){
  coachPanels.forEach(k=>{
    document.getElementById(k).hidden=k!==id;
  });
  document.querySelectorAll('.bc-nav button').forEach(b=>b.classList.toggle('active',b.getAttribute('onclick')?.includes("'"+id+"'")));
  requestAnimationFrame(()=>document.getElementById(id).scrollIntoView({
    behavior:'smooth',block:'start'
  }));

}
function showModule(id,scroll=true){
  const target=document.getElementById(id);
  if(!target)return;
  const module=target.hasAttribute('data-module');
  document.querySelectorAll('[data-module]').forEach(e=>e.hidden=e!==target);
  document.querySelectorAll('#tongquan,#gallery,#chucnang,#vechungtoi,.brand-strip').forEach(e=>e.hidden=module);
  if(module&&id==='coach')coachPanels.forEach(k=>document.getElementById(k).hidden=true);
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
  if(scroll)requestAnimationFrame(()=>target.scrollIntoView({
    behavior:'smooth',block:'start'
  }));

}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.hash.slice(1);if(!document.getElementById(id))return;e.preventDefault();if(coachPanels.includes(id)){
    coachView(id);return;
  }
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);showModule(id);
});
window.addEventListener('hashchange',()=>showModule(location.hash.slice(1)||'tongquan'));
window.addEventListener('popstate',()=>showModule(location.hash.slice(1)||'tongquan'));
showModule(location.hash.slice(1)||'tongquan',false);
