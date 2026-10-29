const photo = (file) => `https://wfn.org.np/storage/2023/10/${file}`

// Office bearers: shown as large cards
export const leadership = [
  {
    id: 'tilchandra-adhikari',
    name: 'Tilchandra Adhikari',
    role: 'President',
    image: photo('Tilchaandra-Adhikari.jpg'),
    email: 'tilchandra@wfn.org.np',
    facebook: 'https://www.facebook.com/tilchandra.adhikari.9',
  },
  {
    id: 'keshab-bhandari',
    name: 'Keshab Bhandari',
    role: 'Vice President',
    image: photo('Keshab-Bhandari.jpg'),
    email: 'keshab@wfn.org.np',
    facebook: 'https://www.facebook.com/keshab.bhandari.528',
  },
  {
    id: 'umesh-pandey',
    name: 'Umesh Pandey',
    role: 'Secretary',
    image: photo('Umesh-Pandey.jpg'),
    email: 'umesh@wfn.org.np',
  },
  {
    id: 'dinesh-sangroula',
    name: 'Dinesh Sangroula',
    role: 'Treasurer',
    image: photo('Dinesh-sangroula-e1698566446829.jpg'),
    email: 'dinesh@wfn.org.np',
    facebook: 'https://www.facebook.com/dinesh.sangraula',
  },
]

// Other board members: shown as compact cards
export const members = [
  {
    id: 'yubraj-oli',
    name: 'Yubraj Oli',
    role: 'Joint Secretary',
    image: photo('Yubraj-Oil.jpg'),
  },
  {
    id: 'goma-magar',
    name: 'Goma Magar',
    role: 'Member',
    image: photo('Goma-Magar-e1698566501789.jpg'),
  },
  {
    id: 'puspa-sapkota',
    name: 'Puspa Sapkota',
    role: 'Member',
    image: photo('Puspa-Sapkota.jpg'),
  },
  {
    id: 'badki-murmu-satar',
    name: 'Badki Murmu Satar',
    role: 'Member',
    image: photo('Badki-e1698566548880.jpg'),
  },
  {
    id: 'kumari-punam-bajgain',
    name: 'Kumari Punam Bajgain',
    role: 'Member',
    image: photo('Kumari-Punam--e1698566586170.jpg'),
  },
]

// Office staff (image: null shows an initials avatar)
export const staff = [
  {
    id: 'anish-nepal',
    name: 'Anish Nepal',
    role: 'Field Officer',
    image: null, // TODO: add a real photo
    email: 'anish@wfn.org.np',
  },
]