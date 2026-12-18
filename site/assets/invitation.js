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

const dialog = document.querySelector('dialog');
const full = dialog.querySelector('img');
document.querySelectorAll('.album a').forEach(link=>{
  link.onclick = event=>{
    if (!dialog.showModal) return;
    event.preventDefault();
    full.src = link.href;
    full.alt = link.firstElementChild.alt;
    dialog.showModal();
  };
});
dialog.onclick = event=>{if (event.target !== full) dialog.close()};
document.querySelector('#share').href += encodeURIComponent(' '+location.href.split('#')[0]);
