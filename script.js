const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// theme toggle: sync body state and all section modes
$('#theme').addEventListener('click',()=>{
  document.body.classList.toggle('flip');
  const toLight=document.body.classList.contains('flip');
  document.body.dataset.theme=toLight?'light':'dark';
  $$('.sec').forEach(s=>{s.dataset.mode=s.dataset.mode==='dark'?'light':'dark'});
});
// Set an initial theme state
if(!document.body.dataset.theme)document.body.dataset.theme='dark';
// mobile menu
const burger=$('#burger'),linksMenu=$('#links');
function setMenu(open){
  linksMenu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',open?'true':'false');
  burger.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
}
burger.setAttribute('aria-controls','links');
burger.setAttribute('aria-expanded','false');
burger.onclick=()=>setMenu(!linksMenu.classList.contains('open'));
$$('#links a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('click',e=>{if(!e.target.closest('.nav')&&linksMenu.classList.contains('open'))setMenu(false)});
// active link on scroll
const links=$$('#links a');
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));
}),{threshold:.45});
$$('.sec').forEach(s=>io.observe(s));
// project modal
const P=[
 {t:'Online Notes Sharing Management System',d:'A PHP and MySQL web platform to upload, share and manage study notes.'},
 {t:'Zoo Management System',d:'A PHP and MySQL web application to manage animals, tickets, staff and visitors.'},];
$$('[data-p]').forEach(b=>b.onclick=()=>{
  const p=P[b.dataset.p];
  $('#mbody').innerHTML=`<h3>${p.t}</h3><p>${p.d}</p>
  <h4><i class="fa-solid fa-file-lines"></i> International Paper Presentations</h4>
  <div class="paper">Enhancing supply chain transparency through IoT and Blockchain</div>
  <div class="paper">Federated learning for privacy preserving AI</div>`;
  $('#modal').classList.add('open');
});
const closeM=()=>$('#modal').classList.remove('open');
$('#close').onclick=closeM;
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
// contact form
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  alert('Thank you, '+e.target.name.value+'! Your message has been sent. I’ll get back to you soon.');
  e.target.reset();
});