// Artwork index in the two 4 x 2 stationery sheets, layout, opening, and description.
// The last tuple controls the colour of the studio surface behind each invitation.
const finishes={
  rose:[3,'print','turn','e7c8bf','A tilted portrait on rose paper, framed by painted lotus flowers.'],
  pearl:[5,'cameo','book','ddd8cc','White peonies and a pearl oval frame a black-and-white portrait.'],
  orbit:[4,'cameo','turn','a2a8bc','A gilded portrait floats among fine orbits under a crescent moon.'],
  lotus:[3,'folio','gate','e8c0af','Blush lotus petals and flowing calligraphy open into a Kerala wedding programme.'],
  cross:[10,'medallion','book','e7dfcd','A painted chapel and cypress trees in the morning light, with a small gold cross.'],
  fern:[1,'arch','gate','99b1a0','Gilded palm leaves frame an arched portrait in a deep green garden.'],
  lattice:[11,'folio','gate','9cbab4','A turquoise courtyard, patterned gates and two lanterns for the Nikah.'],
  swans:[9,'folio','turn','c1d7df','Twin swans on a blue lake beneath a canopy of cherry blossoms.'],
  olive:[10,'arch','gate','c9ccb8','Olive branches, a sunlit chapel and a portrait in an arched window.'],
  stardust:[7,'film','turn','c3adcb','A violet portrait under a soft veil of stars, with silver lettering.'],
  deco:[4,'noir','book','a59a92','A monochrome photograph with a gilded frame and Art Deco detailing.'],
  garland:[8,'medallion','gate','f1cd8f','Jasmine, marigold and a brass lamp on sunlit ivory paper.'],
  compass:[4,'medallion','turn','9caabe','A golden compass and a moonlit sky with a fine trail of stars.'],
  moon:[4,'arch','gate','b6b3c8','A crescent above a portrait arch, with midnight blue paper and gold foil.'],
  sprig:[7,'print','book','d6c8e1','A monochrome print rests between soft clusters of wisteria and lilac.'],
  fireflies:[14,'arch','book','9eb6a4','A garden of ferns glows around a portrait in a pool of golden light.'],
  loom:[0,'folio','book','dac7aa','A hand-painted backwater scene with coconut palms, a houseboat and a kasavu gold border.'],
  stamp:[12,'print','turn','d6b395','A sepia photograph, a postmark and the gold border of a vintage keepsake.'],
  sun:[15,'film','book','d19d8e','A full-page portrait, warm vermilion shadows and a setting sun.'],
  zodiac:[6,'cameo','turn','c1a0b1','A ring of stars surrounds an oval portrait under a plum and gold canopy.'],
  glass:[9,'arch','gate','bdd3df','A pale blue portrait arch with a rose window and flowering branches.'],
  lantern:[11,'film','turn','95b1b8','A midnight blue photograph with hanging lanterns and warm points of light.'],
  tile:[11,'cameo','book','a9c7bf','An oval courtyard portrait with turquoise arches and geometric gold trim.'],
  iris:[7,'cameo','turn','c8bbd8','A lilac portrait cameo under cascading wisteria for the Nikah.'],
  diya:[15,'medallion','gate','d6a692','A gold oil lamp among velvet roses and chains of little flames.'],
  temple:[12,'folio','gate','e5c18b','Engraved temple roofs and a woven border on ivory and gold silk.'],
  aurora:[13,'folio','turn','9db9bc','A sweep of mint light above pine trees and a mountain lake at midnight.'],
  palace:[6,'folio','gate','caa8b1','A palace at dusk framed by a gilded arch on damson velvet.']
};
module.exports = motif => {
  const [art, composition, opening, surface, d] = finishes[motif];
  return {art, composition, opening, surface:'#'+surface,d};
};
