// Each entry sets the cover composition, ornament, palette and event programme.
// Photos are from the existing Kasavu demo library.
const photos = {
  close:'6bb858b9-hero', pillars:'1c85fcd2-photo-bw-dance', field:'42eb55f2-closing-field',
  seated:'01076d35-story-01', walk:'3cf4626d-photo-bw-walk', steps:'58fbde7a-couple-05',
  hall:'577f1ae6-wide-bw', quiet:'2ca56f0d-photo-quiet', roof:'04d5525e-wide-roof',
  pavilion:'1eeeead1-wide-pavilion', portrait:'b13468d2-couple-02', grove:'b5d76d8e-story-02'
};

const programmes = {
  Hindu:['Muhurtham','Wedding sadya'],
  Christian:['Holy matrimony','Wedding reception'],
  Muslim:['Nikah','Walima'],
  Modern:['Wedding ceremony','Reception']
};

// Name, style, motif, paper / ink / accent, photo
const designs = [
  ['Rosewood Letters','Modern Floral','rose','f8e8de 6f2031 b94d61','close'],
  ['Pearl Vellum','Christian Minimal','pearl','fffaf1 493a30 9f7959','walk'],
  ['Orbit of Two','Modern Celestial','orbit','101831 fbf5ee f8bd82','pillars'],
  ['Thamara Pond','Hindu Floral','lotus','fff1dc 79284b c1516c','quiet'],
  ['Ivory Aisle','Christian Minimal','cross','f5f2ea 353932 927140','pillars'],
  ['Malabar Fern','Christian Botanical','fern','dbe8d4 163f31 38734c','steps'],
  ['Pacha Silk','Muslim Traditional','lattice','053c36 fff1d6 e4b972','portrait'],
  ['Lake Duet','Modern Minimal','swans','e8f4f7 16405d 39728c','hall'],
  ['Olive Sunday','Christian Botanical','olive','f7f5df 424928 7b8036','walk'],
  ['Amethyst Mist','Modern Celestial','stardust','381955 fceaff e8abff','close'],
  ['After Hours','Modern Cinematic','deco','171517 fff5e4 eac393','hall'],
  ['Mulla Maala','Hindu Floral','garland','fff4c6 822815 be5b11','seated'],
  ['Polaris','Modern Celestial','compass','112d42 fdf4df f3d595','field'],
  ['Moon Gate','Muslim Celestial','moon','20203e fff5e9 f1c877','pillars'],
  ['Lilac Press','Christian Floral','sprig','ece5f5 513a67 895eab','walk'],
  ['Firefly Garden','Modern Botanical','fireflies','10312b fdf9db ffe684','grove'],
  ['Kasavu Loom','Hindu Traditional','loom','fffae6 593821 b0781a','seated'],
  ['Sepia Post','Modern Vintage','stamp','eddfc4 493627 915337','roof'],
  ['Sindoor','Hindu Modern','sun','a52921 fff3cf ffc474','portrait'],
  ['Nakshatra','Hindu Celestial','zodiac','38213d fef4e5 ffcd87','quiet'],
  ['Chapel Window','Christian Traditional','glass','e3edf3 203954 457090','steps'],
  ['Hilal Sky','Muslim Celestial','lantern','092c44 fcf4dc f8d179','steps'],
  ['Ziya Courtyard','Muslim Traditional','tile','fbefdd 174d50 248686','pavilion'],
  ['Iris Veil','Muslim Floral','iris','ebe1fa 483067 805598','close'],
  ['Sandhya Deepam','Hindu Traditional','diya','502545 fff0df ffce74','roof'],
  ['Chempattu','Hindu Traditional','temple','68182a fff3cd f2c574','portrait'],
  ['Northern Lights','Modern Cinematic Celestial','aurora','072739 f3ffff 8cf1d1','field'],
  ['Palace Courtyard','Muslim Traditional','palace','481834 fff2df f4c98b','quiet']
];

const finish=require('./finishes');
const openings={gate:'3D double-door opening',turn:'3D fold-down reveal',book:'3D page turn'};
module.exports = designs.map(([n,style,motif,colors,photo],i)=>{
  const design=finish(motif);
  const id=n.toLowerCase().replaceAll(' ','-'), tg=style.split(' ');
  const [c,ink,accent]=colors.split(' ').map(hex=>'#'+hex);
  const events=programmes[tg[0]];
  return {n,id,tg:[...tg,'3D'],c,ink,accent,motif,events,photo:photos[photo],
    o:i+10,u:'demos/'+id+'/',...design,p:tg.includes('Cinematic')?1999:tg.includes('Minimal')?999:1499,
    f:[openings[design.opening],events.join(' and ')+' schedule','Photo gallery with full-screen viewer','Directions, calendar and WhatsApp sharing']};
});
