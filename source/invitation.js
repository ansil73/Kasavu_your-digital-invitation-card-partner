const styles=t=>`--paper:${t.c};--ink-invite:${t.ink};--accent:${t.accent};--surface:${t.surface||'#d6c9af'}`;
const photo=name=>`../_assets/${name}.jpg`;
function mark(t,R){
  return `<svg class="ornament" aria-hidden="true" viewBox="0 0 200 100"><use href="${R}assets/ornaments.svg#${t.motif}"/></svg>`;
}

function paper(t){
  const a=t.art%8;
  return `--sheet:${t.art<8?'var(--atelier)':'var(--ceremony)'};--sx:${a%4*100/3}%;--sy:${a>=4?100:0}%`;
}
function cover(t,R,priority=false){
  if(!t.composition)return `<div class="classic-cover"><img alt="" loading="lazy" src="${R}assets/${t.img}.jpg"></div>`;
  const dark=[1,2,4,6,11,13,14,15].includes(t.art)||['film','noir'].includes(t.composition);
  const portrait=!['folio','medallion'].includes(t.composition);
  const title=t.events[0]==='Nikah'?'Nikah ceremony':'The wedding of';
  const layout=t.composition;
  return `<div class="invite-cover ${layout} ${t.motif} art-${t.art} ${dark?'dark':''}" style="${styles(t)};${paper(t)}" aria-hidden="true">
    <div class="invite-front">
      <div class="stock"></div>
      ${portrait?`<div class="mat"><img class="portrait" ${priority?'fetchpriority="high"':'loading="lazy"'} src="${R}demos/_assets/${t.photo}.jpg" alt=""></div>`:''}
      <div class="rim"></div>
      ${mark(t,R)}
      <div class="lettering"><div class="occasion">${title}</div>
        <div class="couple">Archana<i>&amp;</i>Gokul</div>
        <div class="when">14 · 11 · 2027</div></div>
      <div class="sheen"></div>
    </div>
  </div>`.replace(/\n */g,'');
}

function invitation(t) {
  const gallery=[...new Set([t.photo,'6bb858b9-hero','3cf4626d-photo-bw-walk','58fbde7a-couple-05','42eb55f2-closing-field','01076d35-story-01'])].slice(0,4);
  const venue='Kumarakom Lake Resort, Kottayam, Kerala';
  const cal=new URLSearchParams({action:'TEMPLATE',text:'Archana & Gokul – Sample wedding',dates:'20271114T050000Z/20271114T090000Z',location:venue});
  const leaf=cover(t,'../../',true);
  const markSvg=mark(t,'../../');
  const lead=gallery[0].includes('field')?'6bb858b9-hero':gallery[0];
  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><meta name="theme-color" content="${t.c}">
<title>${t.n} · Sample wedding invitation · Kasavu Invites</title>
<link rel="stylesheet" href="../../assets/invitation.css?v=3"><link rel="icon" href="../../assets/favicon.svg">
<script defer src="../../assets/motion.js?v=3"></script><script defer src="../../assets/invitation.js?v=3"></script></head>
<body class="invitation ${t.composition}" style="${styles(t)};${paper(t)}">
<nav><a href="../../themes/${t.id}/">‹ &nbsp; ${t.n}</a><small>Sample invitation</small><a href="../../order/?theme=${t.id}">Order this theme ↗</a></nav>
<main>
<header class="reception" data-motion>
  <div class="dust" aria-hidden="true"></div>
  <h1 class="sr-only">The wedding of Archana and Gokul</h1>
  <a href="#invitation" class="open" aria-label="Open Archana and Gokul’s invitation">
    <div class="keepsake ${t.opening}">
      <div class="backing"><img src="${photo(lead)}" alt=""><div>Archana &amp; Gokul<small>14 November 2027</small></div></div>
      <div class="leaf">${leaf}</div>${t.opening==='gate'?`<div class="leaf right">${leaf}</div>`:''}
    </div>
    <span class="open-label">Open invitation <span>↓</span></span>
  </a>
</header>
<div class="story">
<section id="invitation" tabindex="-1" class="welcome" data-enter>
  <div class="botany" aria-hidden="true"></div>
  ${markSvg}<small>Sunday · 14 November 2027</small>
  <h2>Archana <i>&amp;</i> Gokul</h2>
  <p>With our families beside us, we invite you to celebrate our wedding on the shores of Vembanad Lake.</p>
  <p lang="ml">ഞങ്ങളുടെ വിവാഹത്തിൽ പങ്കുചേരാൻ നിങ്ങളെ സ്നേഹപൂർവം ക്ഷണിക്കുന്നു.</p>
  <div id="countdown" data-date="2027-11-14T10:30:00+05:30"></div>
</section>
<section class="schedule" data-enter><div class="window-photo"><img src="${photo(gallery[1])}" loading="lazy" alt="Archana and Gokul"></div>
  <div class="programme"><small>Kumarakom · Kerala</small><h2>The celebration</h2>
  ${t.events.map((event,i)=>`<div class="event"><strong>${event}</strong><span>${i?'12:30 pm':'10:30 am'} IST</span></div>`).join('')}
  <p>${venue}</p>
  <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(venue)}" target="_blank" rel="noopener">Directions ↗</a>
  <a href="https://calendar.google.com/calendar/render?${cal.toString().replaceAll('&','&amp;')}" target="_blank" rel="noopener">Add to calendar</a></div>
</section>
<section class="memories" data-enter><small>Our album</small><h2>Just us</h2>
<div class="album">${gallery.map((name,i)=>`<a data-motion href="${photo(name)}"><img loading="lazy" src="${photo(name)}" alt="Archana and Gokul, photograph ${i+1}"></a>`).join('')}</div>
</section>
<footer data-enter>${markSvg}<small>With love</small><h2>Archana &amp; Gokul</h2>
<a id="share" href="https://wa.me/?text=${encodeURIComponent('Kasavu Invites · '+t.n+' sample invitation')}">Share demo on WhatsApp</a>
<p>Sample invitation · Kasavu Invites</p><a href="../../order/?theme=${t.id}">Order ${t.n} ↗</a><a href="../../themes/">Browse all themes</a></footer>
</div></main>
<dialog aria-label="Full-size photograph"><button class="close" aria-label="Close photo">×</button><img alt=""><div><button class="prev" aria-label="Previous photograph">←</button><span aria-live="polite"></span><button class="next" aria-label="Next photograph">→</button></div></dialog>
</body></html>`;
}
module.exports={cover,invitation};
