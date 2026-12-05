let slideIndex=0;
const slideEls=[...document.querySelectorAll('.slide')];
const dots=[...document.querySelectorAll('.slide-dots button')];
function showSlide(i){
  slideIndex=(i+slideEls.length)%slideEls.length;
  slideEls.forEach((e,j)=>e.classList.toggle('current',j===slideIndex));
  dots.forEach((e,j)=>e.classList.toggle('selected',j===slideIndex))
}
function moveSlide(d){
  showSlide(slideIndex+d)
}
let rotation=setInterval(()=>moveSlide(1),5500);
document.getElementById('showcase').addEventListener('mouseenter',()=>clearInterval(rotation));
document.getElementById('showcase').addEventListener('mouseleave',()=>{
  clearInterval(rotation);rotation=setInterval(()=>moveSlide(1),5500)
});
document.querySelectorAll('.gallery-item img,.slide img').forEach(e=>e.addEventListener('click',()=>{
  document.getElementById('largePhoto').src=e.src;document.getElementById('lightbox').classList.add('open')
}));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')document.getElementById('lightbox').classList.remove('open')
});
const oldToggle=toggleChat;
toggleChat=function(){
  oldToggle();
  document.getElementById('chatLauncher').classList.toggle('hidden',document.getElementById('chatbox').classList.contains('open'))
};
