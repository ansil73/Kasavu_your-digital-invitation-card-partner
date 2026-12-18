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

// Name, style, layout, motif, paper / ink / accent, photo, description
const designs = [
  ['Rosewood Letters','Modern Floral','postcard','rose','f8e8de 6f2031 b94d61','close','A rosewood portrait print with crimson rosettes and a handwritten-style dedication.'],
  ['Pearl Vellum','Christian Minimal','oval','pearl','fffaf1 493a30 9f7959','walk','A pearl-edged oval frames a black-and-white walk on warm ivory.'],
  ['Orbit of Two','Modern Celestial','night','orbit','101831 fbf5ee f8bd82','pillars','Copper orbits and a pair of planets cross a midnight portrait.'],
  ['Thamara Pond','Hindu Floral','paper','lotus','fff1dc 79284b c1516c','quiet','A pink lotus rests on fine ripples above a traditional cream invitation.'],
  ['Ivory Aisle','Christian Minimal','split','cross','f5f2ea 353932 927140','pillars','A light-filled cross and a tall monochrome photograph sit side by side.'],
  ['Malabar Fern','Christian Botanical','arch','fern','dbe8d4 163f31 38734c','steps','Fern fronds grow around a garden arch in shades of pale sage.'],
  ['Pacha Silk','Muslim Traditional','paper','lattice','053c36 fff1d6 e4b972','portrait','An interlocking gold lattice on deep bottle green opens the Nikah invitation.'],
  ['Lake Duet','Modern Minimal','window','swans','e8f4f7 16405d 39728c','hall','Two swans meet above a panoramic photograph in powder blue.'],
  ['Olive Sunday','Christian Botanical','paper','olive','f7f5df 424928 7b8036','walk','A wreath of paired olive branches surrounds the initials on warm parchment.'],
  ['Amethyst Mist','Modern Celestial','night','stardust','381955 fceaff e8abff','close','A violet halo of stars fades into a full-page portrait.'],
  ['After Hours','Modern Cinematic','cinema','deco','171517 fff5e4 eac393','hall','Art Deco corners frame a monochrome film still on a charcoal playbill.'],
  ['Mulla Maala','Hindu Floral','arch','garland','fff4c6 822815 be5b11','seated','Hanging flower strands crown a sunlit arch in saffron and vermilion.'],
  ['Polaris','Modern Celestial','paper','compass','112d42 fdf4df f3d595','field','An eight-point compass and a field of stars mark the date in navy and brass.'],
  ['Moon Gate','Muslim Celestial','arch','moon','20203e fff5e9 f1c877','pillars','A gold crescent hangs over an indigo doorway and a monochrome portrait.'],
  ['Lilac Press','Christian Floral','postcard','sprig','ece5f5 513a67 895eab','walk','Pressed lavender sprigs meet a tilted black-and-white photograph.'],
  ['Firefly Garden','Modern Botanical','night','fireflies','10312b fdf9db ffe684','grove','Warm points of light drift over a garden portrait in forest green.'],
  ['Kasavu Loom','Hindu Traditional','paper','loom','fffae6 593821 b0781a','seated','Woven gold borders and a central diamond echo the edge of a kasavu sari.'],
  ['Sepia Post','Modern Vintage','postcard','stamp','eddfc4 493627 915337','roof','A postal mark, sepia print and ivory margins turn the date into a keepsake.'],
  ['Sindoor','Hindu Modern','split','sun','a52921 fff3cf ffc474','portrait','A rising sun and bold vermilion panel meet a full-height portrait.'],
  ['Nakshatra','Hindu Celestial','oval','zodiac','38213d fef4e5 ffcd87','quiet','A zodiac dial surrounds a portrait cameo on a plum background.'],
  ['Chapel Window','Christian Traditional','arch','glass','e3edf3 203954 457090','steps','A cathedral rose window tops a soft blue arch and ceremony programme.'],
  ['Hilal Sky','Muslim Celestial','night','lantern','092c44 fcf4dc f8d179','steps','Suspended lanterns and golden starlight illuminate a midnight blue portrait.'],
  ['Ziya Courtyard','Muslim Traditional','window','tile','fbefdd 174d50 248686','pavilion','Turquoise tilework and a sunlit pavilion frame the Nikah and Walima.'],
  ['Iris Veil','Muslim Floral','oval','iris','ebe1fa 483067 805598','close','Iris petals in soft lilac surround an oval portrait and a simple Nikah programme.'],
  ['Sandhya Deepam','Hindu Traditional','window','diya','502545 fff0df ffce74','roof','An oil lamp glows above a wide photograph in mulberry and gold.'],
  ['Chempattu','Hindu Traditional','arch','temple','68182a fff3cd f2c574','portrait','A stepped temple roof crowns a silk-red arch with gold trim.'],
  ['Northern Lights','Modern Cinematic Celestial','cinema','aurora','072739 f3ffff 8cf1d1','field','Layers of mint light sweep across a panoramic landscape at dusk.'],
  ['Palace Courtyard','Muslim Traditional','paper','palace','481834 fff2df f4c98b','quiet','A fine gold palace skyline unfolds above the names on damson velvet.']
];

module.exports = designs.map(([n,style,layout,motif,colors,photo,d],i)=>{
  const id=n.toLowerCase().replaceAll(' ','-'), tg=style.split(' ');
  const [c,ink,accent]=colors.split(' ').map(hex=>'#'+hex);
  const events=programmes[tg[0]];
  return {n,id,tg,c,ink,accent,layout,motif,events,d,photo:photos[photo],
    o:i+10,u:'demos/'+id+'/',p:tg.includes('Cinematic')?1999:tg.includes('Minimal')?999:1499,
    f:[events.join(' and ')+' schedule','Photo gallery with full-screen viewer','Directions, calendar and WhatsApp sharing']};
});
