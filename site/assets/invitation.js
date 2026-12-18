const countdown = document.querySelector('#countdown');
const start = Date.parse(countdown.dataset.date);
function tick() {
  const remaining = Math.ceil((start - Date.now()) / 1000);
  if (remaining <= 0) {
    countdown.textContent = '14 November 2027';
    return;
  }
  const values = [Math.floor(remaining/86400), Math.floor(remaining/3600)%24,
    Math.floor(remaining/60)%60, remaining%60];
  countdown.innerHTML = ['Days','Hours','Minutes','Seconds'].map((label,i)=>
    '<div>'+String(values[i]).padStart(2,'0')+'<small>'+label+'</small></div>').join('');
  setTimeout(tick,1000);
}
tick();

const openCard = document.querySelector('.open');
const welcome = document.getElementById('invitation');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let opening;
openCard.addEventListener('click', event=>{
  event.preventDefault();
  const first=!openCard.classList.contains('unsealed');
  openCard.classList.add('unsealed');
  clearTimeout(opening);
  opening=setTimeout(()=>{
    welcome.focus({preventScroll:true});
    welcome.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
    openCard.querySelector('.open-label').firstChild.textContent='View invitation ';
  }, first&&!reduced.matches?1200:0);
});
window.addEventListener('wheel',()=>clearTimeout(opening),{passive:true});
window.addEventListener('touchmove',()=>clearTimeout(opening),{passive:true});
const dialog=document.querySelector('dialog');
const full=dialog.querySelector('img');
const links=[...document.querySelectorAll('.album a')];
let selected=0;
function show(index){
  selected=(index+links.length)%links.length;
  full.src=links[selected].href;
  full.alt=links[selected].firstElementChild.alt;
  dialog.querySelector('span').textContent=(selected+1)+' / '+links.length;
}
links.forEach((link,i)=>{
  link.onclick=event=>{
    if(!dialog.showModal)return;
    event.preventDefault();
    show(i);
    dialog.showModal();
  };
});
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.querySelector('.prev').onclick=()=>show(selected-1);
dialog.querySelector('.next').onclick=()=>show(selected+1);
dialog.onclick=event=>{if(event.target===dialog)dialog.close()};
dialog.onkeydown=event=>{
  if(event.key==='ArrowLeft')show(selected-1);
  if(event.key==='ArrowRight')show(selected+1);
};
document.querySelector('#share').href+=encodeURIComponent(' '+location.href.split('#')[0]);
