// All motifs share a 200 × 100 drawing area. The host supplies the stroke colour.
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const path=d=>'<path d="'+d+'"/>';
const group=(tx,body)=>'<g transform="'+tx+'">'+body+'</g>';
const at=(x,y,body)=>group('translate('+x+' '+y+')',body);
const circle=(x,y,r,fill=false)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+(fill?' fill="currentColor"':'')+'/>';
const radial=(n,body)=>repeat(n,i=>group('rotate('+i*360/n+')',body));
const flower=(n,r)=>radial(n,path('M0 0Q-'+r*.54+' -'+r*.64+' 0 -'+r+'Q'+r*.54+' -'+r*.64+' 0 0Z'))+circle(0,0,r/6,true);
const mirror=body=>body+group('translate(200 0) scale(-1 1)',body);
const star=path('M0 -9Q0 0 6 0Q0 0 0 9Q0 0 -6 0Q0 0 0 -9Z');
const stars=repeat(24,i=>at(7+i*53%186,8+i*37%84,i%4?circle(0,0,0.55+i%3*.35,true):star));
const leaf=path('M0 0Q-12 -14 0 -23Q11 -12 0 0ZM0 0V-18');
const chain=repeat(12,i=>at(12+i*16,50,path('M-8 0L0 -8L8 0L0 8Z')+circle(0,0,2,true)));
const moon=path('M119 22A34 34 0 1 0 128 73A31 31 0 0 1 119 22Z')+at(111,45,star);
const motifs={
  rose:at(100,48,flower(11,37)+flower(7,20))+mirror(at(69,59,group('rotate(-63) scale(1.4)',leaf))+at(58,67,flower(5,13))),
  pearl:at(100,50,radial(28,at(0,-40,circle(0,0,3)))+circle(0,0,34)+circle(-8,0,15)+circle(8,0,15)),
  orbit:stars+at(100,50,circle(0,0,26)+group('rotate(-19)','<ellipse rx="79" ry="16"/>'+circle(79,0,4,true))+group('rotate(23)','<ellipse rx="61" ry="17"/>'+circle(-61,0,5,true))),
  lotus:mirror(path('M100 71Q66 54 100 9Q134 54 100 71ZM100 71Q59 73 59 24Q79 30 85 43M100 71Q62 86 32 50L62 53M94 77H22M89 84H53M97 90H74')),
  cross:at(100,50,path('M0 -36V40M-19 -13H19')+radial(32,path('M0 -41V-46'))+circle(0,0,38)),
  fern:mirror(path('M99 91Q36 70 39 5')+repeat(9,i=>at(39+.73*i*i,10+i*9.7,group('rotate('+(-45+i*6)+') scale(.62 .75)',leaf)+group('rotate('+(38+i*6)+') scale(.58 .8)',leaf)))),
  lattice:repeat(3,i=>at(46+i*54,50,radial(8,path('M0 -38L27 -11L0 16L-27 -11Z'))+circle(0,0,5))),
  swans:mirror(path('M100 41C84 -11 56 23 76 45C104 76 50 72 20 49Q35 91 97 77Q109 66 82 39Q69 13 100 41ZM25 56Q50 81 75 70M8 84H95M37 91H80')+circle(87,28,1.3,true)),
  olive:mirror(path('M112 94Q24 86 75 13')+repeat(8,i=>at(59+1.65*(i-3)**2,19+i*9,group('rotate('+(-74+i*8)+') scale(.75)',leaf)+group('rotate('+(14+i*8)+') scale(.62)',leaf)))),
  stardust:stars+at(100,50,radial(12,at(0,-37,star))+group('scale(2.4)',star)),
  deco:mirror(path('M100 12L71 44H9V81H20V34H63L84 13H64L52 25H29M100 26L78 53H30V70H50L66 85H100M100 39L79 63L100 79')+circle(100,60,5)),
  garland:repeat(7,i=>{const y=24+Math.abs(i-3)*17;return at(16+i*28,0,path('M0 0V'+y)+at(0,y,flower(8,11))+circle(0,y+16,2,true))}),
  compass:stars+at(100,50,circle(0,0,32)+circle(0,0,29)+radial(8,path('M0 0L-6 -9L0 -44L6 -9ZM0 0V-44'))),
  moon:moon+mirror(at(45,33,star)+at(58,65,star)+circle(31,52,2,true)),
  sprig:repeat(3,i=>at(100,95,group('rotate('+(i-1)*28+')',path('M0 0V-81')+repeat(6,j=>at(0,-33-j*8,group('scale(.48) rotate(44)',leaf)+group('scale(.48) rotate(-44)',leaf)))))),
  fireflies:stars+repeat(5,i=>at(22+37*i,22+i*31%58,circle(0,0,7)+circle(0,0,2,true))),
  loom:chain+path('M5 36H195M5 32H195M5 64H195M5 68H195')+at(100,50,radial(4,path('M0 -39L39 0L0 39L-39 0Z'))+flower(8,21)),
  stamp:at(75,50,circle(0,0,40)+circle(0,0,34)+flower(10,22))+repeat(4,i=>at(100,35+10*i,path('M0 0Q24 -10 45 0T90 0'))),
  sun:at(100,70,path('M-33 0A33 33 0 0 1 33 0M-88 0H88M-60 7H60M-44 14H44')+repeat(31,i=>group('rotate('+(i*6-90)+')',path('M0 -37V-'+(i%2?48:61))))),
  zodiac:at(100,50,circle(0,0,47)+circle(0,0,31)+radial(12,at(0,-39,group('scale(.66)',star)))+flower(12,27)),
  glass:at(100,50,circle(0,0,45)+circle(0,0,42)+radial(10,path('M0 0L-10 -25A10 10 0 1 1 10 -25Z'))+flower(10,23)),
  lantern:repeat(3,i=>at(54+i*46,i===1?49:30,path('M0 -50V-20L-15 -9L-10 17H10L15 -9L0 -20M-15 -9H15M0 17V32M-6 17V27M6 17V27')+at(0,4,star)))+mirror(at(21,60,star)),
  tile:repeat(5,i=>at(24+i*38,50,radial(8,path('M0 -26L8 -8L26 0L8 8L0 26'))+flower(8,15))),
  iris:at(100,77,repeat(5,i=>group('rotate('+(i-2)*34+')',path('M0 0C-27 -24 -18 -77 0 -61C18 -77 27 -24 0 0ZM0 0V-53')))),
  diya:path('M44 53H156Q100 115 44 53ZM55 60H145M83 83H117M71 89H129M100 50Q78 42 101 6Q121 41 100 50ZM100 50Q90 40 100 27Q110 40 100 50Z')+mirror(at(58,33,star)),
  temple:mirror(path('M100 4V15L57 35H100M100 40H50L30 55H100M100 59H23L9 71H100M29 71V92H100M43 71V92M80 71V92')+circle(100,7,3)),
  aurora:repeat(13,i=>at(0,i*4,path('M3 38C55 -34 111 85 197 3'))),
  palace:mirror(path('M100 5V14C89 24 64 31 76 49H100M76 49V87H100M89 87V67Q89 58 100 54M76 65H42V87M54 87V75Q61 63 68 75V87M42 87H27V39H42V65M27 39Q24 29 35 21Q45 29 42 39M35 21V11M10 92H100M27 46H42'))
};
module.exports='<svg xmlns="http://www.w3.org/2000/svg">'+Object.entries(motifs).map(([id,body])=>
  '<symbol id="'+id+'" viewBox="0 0 200 100" stroke="currentColor" stroke-linejoin="round" stroke-width="1.2" fill="none">'+body+'</symbol>').join('\n')+'</svg>';
