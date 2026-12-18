const styles = t => `--paper:${t.c};--ink-invite:${t.ink};--accent:${t.accent}`;
const photo = (name) => `../_assets/${name}.jpg`;
function cover(t,R) {
  return `<div class="invite-cover ${t.layout} ${t.motif}" style="${styles(t)}">
    <div class="invite-front">
      ${t.layout==='paper'?'':`<img class="portrait" loading="lazy" src="${R}demos/_assets/${t.photo}.jpg" alt="">`}
      <svg class="ornament" aria-hidden="true"><use href="${R}assets/ornaments.svg#${t.motif}"/></svg>
      <div class="lettering"><div class="occasion">The wedding of</div>
      <div class="couple">Archana <i>&amp;</i> Gokul</div>
      <div class="when">14 · 11 · 2027</div></div>
      ${t.motif==='olive'?'<div class="initials">AG</div>':''}
    </div></div>`.replace(/\n +/g,'');
}

function invitation(t) {
  const gallery=[...new Set([t.photo,'6bb858b9-hero','3cf4626d-photo-bw-walk','58fbde7a-couple-05','42eb55f2-closing-field','01076d35-story-01'])].slice(0,4);
  const venue='Kumarakom Lake Resort, Kottayam, Kerala';
  const cal=new URLSearchParams({action:'TEMPLATE',text:'Archana & Gokul – Sample wedding',dates:'20271114T050000Z/20271114T090000Z',location:venue});
  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${t.n} · Sample wedding invitation · Kasavu Invites</title>
<link rel="stylesheet" href="../../assets/invitation.css"><link rel="icon" href="../../assets/favicon.svg">
<script defer src="../../assets/invitation.js"></script></head>
<body class="invitation ${t.layout}" style="${styles(t)}">
<nav><a href="../../themes/${t.id}/">‹ ${t.n}</a><small>Sample</small><a href="../../order/?theme=${t.id}">Order this</a></nav>
<main><header><h1 class="sr-only">Archana and Gokul</h1>${cover(t,'../../')}<a class="scroll" href="#invitation">Open invitation ↓</a></header>
<div class="story">
<section id="invitation"><small>Sunday · 14 November 2027</small>
<h2>Join us</h2>
<p>With our families beside us, we invite you to celebrate our wedding on the shores of Vembanad Lake.</p>
<p lang="ml">ഞങ്ങളുടെ വിവാഹത്തിൽ പങ്കുചേരാൻ നിങ്ങളെ സ്നേഹപൂർവം ക്ഷണിക്കുന്നു.</p>
<div id="countdown" data-date="2027-11-14T10:30:00+05:30"></div></section>
<section class="schedule"><small>Kumarakom · Kerala</small><h2>The celebration</h2>
${t.events.map((event,i)=>`<div class="event"><strong>${event}</strong><span>${i?'12:30 pm':'10:30 am'} IST</span></div>`).join('')}
<p>${venue}</p>
<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(venue)}" target="_blank" rel="noopener">Directions ↗</a>
<a href="https://calendar.google.com/calendar/render?${cal.toString().replaceAll('&','&amp;')}" target="_blank" rel="noopener">Add to calendar</a></section>
<section><small>Our album</small><h2>Just us</h2>
<div class="album">${gallery.map((name,i)=>`<a href="${photo(name)}"><img loading="lazy" src="${photo(name)}" alt="Archana and Gokul, photograph ${i+1}"></a>`).join('')}</div>
<dialog aria-label="Full-size photograph"><button aria-label="Close photo">×</button><img alt=""></dialog></section>
<footer><small>With love</small><h2>Archana &amp; Gokul</h2>
<a id="share" href="https://wa.me/?text=${encodeURIComponent('Kasavu Invites · '+t.n+' sample invitation')}">Share demo on WhatsApp</a>
<p>Sample invitation · Kasavu Invites</p><a href="../../themes/">Browse all themes</a></footer>
</div></main></body></html>`;
}
module.exports={cover,invitation};
