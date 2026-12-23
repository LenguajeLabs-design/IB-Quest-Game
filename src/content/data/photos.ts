/**
 * Photos used in Inquiry River. Every photo is licensed CC BY 2.0, which asks
 * us to name the photographer and say that the photo was changed.
 */
export const photos = {
  'bottles-on-beach': {
    alt: 'Plastic bottles washed up on a beach',
    title: 'mar de plástico',
    author: 'Laboratorio Enmovimiento',
    source: 'https://www.flickr.com/photos/26630539@N04/2588494260',
  },
  'litter-on-shore': {
    alt: 'Litter on a rocky shore beside the waves',
    title: 'al sur.La Ladera-Punta Abona.375.jpg',
    author: 'Jose Mesa',
    source: 'https://www.flickr.com/photos/liferfe/3617059809',
  },
  'green-turtle': {
    alt: 'A green turtle swimming in clear blue water',
    title: 'Green Turtle',
    author: 'Dean Croshere',
    source: 'https://www.flickr.com/photos/roadtrip-life/7074166957',
  },
  'shopping-bags': {
    alt: 'A shopping cart full of plastic bags',
    title: 'many plastic bags',
    author: 'Keng Susumpow',
    source: 'https://www.flickr.com/photos/kengz/310045892',
  },
  'messy-beach': {
    alt: 'Nets and rubbish on a beach, with seabirds behind',
    title: 'Trash on beach',
    author: 'Gerry & Bonni',
    source: 'https://www.flickr.com/photos/gerr-bon/6408224371',
  },
  clownfish: {
    alt: 'An orange and white clownfish',
    title: 'Amphiprion percula',
    author: 'ARC Centre of Excellence for Coral Reef Studies',
    source: 'https://www.flickr.com/photos/coralcoe/6386991641',
  },
  'hawksbill-turtle': {
    alt: 'A sea turtle swimming over a reef',
    title: 'Hawksbill turtle at Elphinstone Reef, Red Sea, Egypt #SCUBA',
    author: 'Derek Keats',
    source: 'https://www.flickr.com/photos/dkeats/6192803976',
  },
  pencils: {
    alt: 'Colouring pencils in striped pots',
    title: 'lapis de cor',
    author: 'Vitor Conti',
    source: 'https://www.flickr.com/photos/vitorconti/9342775567',
  },
  'recycling-bins': {
    alt: 'A green bin and a yellow bin for sorting rubbish',
    title: 'Bali island - garbage recycling program in action',
    author: 'SoniaT 360.',
    source: 'https://www.flickr.com/photos/soniat360/6425069199',
  },
  'wet-street': {
    alt: 'Litter along the edge of a wet street',
    title: '3½ Weeks After Snow Day',
    author: 'chrstphre ㋛ campbell',
    source: 'https://www.flickr.com/photos/chrstphre/3206027918',
  },
  'turtle-face': {
    alt: 'The face of a sea turtle, close up',
    title: 'Sea Turtle at the Sea Donut Aquarium in Amakusa',
    author: 'JoshBerglund19',
    source: 'https://www.flickr.com/photos/tyrian123/2898942550',
  },
  'reusable-bottles': {
    alt: 'Colourful water bottles that can be used again',
    title: '29:180 Water Bottles!',
    author: 'Michelle TeGrootenhuis',
    source: 'https://www.flickr.com/photos/28083698@N07/8054965148',
  },
  'fishing-nets': {
    alt: 'Green plastic fishing nets on a boat',
    title: 'IMG_4280',
    author: 'David, Bergin, Emmett and Elliott',
    source: 'https://www.flickr.com/photos/beglen/15351616147',
  },
  'river-bottles': {
    alt: 'Plastic bottles floating at the edge of a river',
    title: 'Plastic bottles and garbage on the bank of a river',
    author: 'Horia Varlan',
    source: 'https://www.flickr.com/photos/horiavarlan/4290848934',
  },
  'beach-clean-up': {
    alt: 'A worker in an orange vest at a beach clean-up',
    title: 'Limpieza Playa La Pampilla 6',
    author: 'Municipalidad de Miraflores',
    source: 'https://www.flickr.com/photos/munimiraflores/5804394133',
  },
  'reef-fish': {
    alt: 'Black and white fish swimming over a reef',
    title: 'Scuba diving Indonesia - Bali - Komodo - Bunaken 2008',
    author: 'Ilse Reijs and Jan-Noud Hutten',
    source: 'https://www.flickr.com/photos/39891373@N07/3666267194',
  },
} as const

export type PhotoId = keyof typeof photos

export const photoLicence = {
  name: 'CC BY 2.0',
  url: 'https://creativecommons.org/licenses/by/2.0/',
}
