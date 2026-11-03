export const programs = [
  {
    id: 1,
    slug: 'education-support',
    title: 'Education Support',
    category: 'Education',
    image: 'https://wfn.org.np/storage/2023/09/Orphan-Education-Donation-533x400.jpeg',
    summary:
      'Basic educational support for children living below the poverty line, orphans and talented students who need a chance to learn.',
    description:
      'WFN supports children from poor families, orphans and talented students with basic educational help so that poverty does not end their schooling. We also work to give learners a place to study through a public library and offer consultation for better quality education.',
    goals: [
      'Provide basic educational support to children in need',
      'Support orphans through an orphan support unit',
      'Establish a public library for learners',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Ongoing program', // TODO: add a real figure, e.g. "120 students supported"
    badge: 'Learning',
  },
  {
    id: 2,
    slug: 'psychosocial-support',
    title: 'Psychosocial Support',
    category: 'Psychosocial',
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/WhatsApp-Image-2026-10-29-at-1.34.19-PM-scaled.jpeg', // TODO: replace with a real psychosocial program photo
    summary:
      'Bio-psychosocial care for disaster victims, and psychosocial support for school teachers, students and parents.',
    description:
      'We provide bio-psychosocial support to people affected by natural calamities, and psychosocial support to teachers, students and parents. Our work also includes personality development and awareness on life and social challenges, helping people cope through their own inner strength.',
    goals: [
      'Support victims of natural calamities',
      'Provide psychosocial care to teachers, students and parents',
      'Build awareness on life and social challenges',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Ongoing program', // TODO: add a real figure
    badge: 'Care',
  },
  {
    id: 3,
    slug: 'health-and-sanitation',
    title: 'Health & Sanitation',
    category: 'Health',
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0000.jpg',
    summary:
      'School health programs and awareness on health and sanitation for local youth and families.',
    description:
      'WFN conducts school health programs and raises awareness on health and sanitation among local youth and villagers. We also help people understand their rights, duties and responsibilities, including children’s rights.',
    goals: [
      'Conduct school health programs',
      'Improve awareness of health and sanitation',
      'Promote children’s rights and responsibilities',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Ongoing program',
    badge: 'Health',
  },
  {
    id: 3.5,
    slug: 'dental-care-program',
    title: 'Dental Care Program',
    category: 'Health',
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0009.jpg',
    summary:
      'Community dental care support to improve oral health, reduce pain, and help people access basic treatment.',
    description:
      'WFN supports dental care for underserved communities so people can access basic oral health treatment and avoid untreated pain, infection, and long-term complications. This outreach helps families regain health and confidence in daily life.',
    goals: [
      'Provide dental checkups and treatment support',
      'Improve access to oral healthcare',
      'Promote healthier communities',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Community based support',
    badge: 'Dental',
  },
  {
    id: 3.6,
    slug: 'food-distribution-support',
    title: 'Food Distribution Support',
    category: 'Food Support',
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA00041.jpg',
    summary:
      'Emergency and regular food support for families facing hardship, poverty, and seasonal crisis.',
    description:
      'WFN provides food support to needy families so they can meet basic nutritional needs during hard times. Through timely distribution, we help reduce hunger, strengthen dignity, and support families during difficult circumstances.',
    goals: [
      'Serve families in need with food support',
      'Reduce hunger in vulnerable communities',
      'Support families during crisis periods',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Emergency and regular support',
    badge: 'Food',
  },
  {
    id: 4,
    slug: 'livelihood-and-agriculture',
    title: 'Livelihood & Agriculture',
    category: 'Livelihood',
    image: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA00031.jpg',
    summary:
      'Skill orientation training, agriculture support and income-generating assistance to help villagers become self-reliant.',
    description:
      'We provide technical, human resource and management support for income-generating activities, assist agricultural programs, and run life skill and skill orientation training. The aim is to help villagers feel independent and self-reliant, and to promote appropriate technologies that respond to basic needs.',
    goals: [
      'Support income-generating activities',
      'Assist agriculture programs',
      'Run life skill and skill orientation training',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Ongoing program',
    badge: 'Livelihood',
  },
  {
    id: 5,
    slug: 'environment-awareness',
    title: 'Environment Awareness',
    category: 'Environment',
    image: 'https://wfn.org.np/storage/2023/09/Clean-Water-Donation-768x336.jpg', // TODO: replace with a real environment photo
    summary:
      'Community awareness on environmental protection and appropriate technologies that improve everyday life.',
    description:
      'WFN works to make people aware of environmental protection issues and to promote appropriate technologies that meet the basic needs of rural communities while improving quality of life and local economic conditions.',
    goals: [
      'Raise awareness on environmental protection',
      'Promote appropriate technologies',
      'Improve quality of life and local economy',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Ongoing program', // TODO: add a real figure
    badge: 'Environment',
  },
  {
    id: 6,
    slug: 'vulnerable-groups-and-community',
    title: 'Support for Vulnerable Groups',
    category: 'Humanitarian',
    image: 'https://wfn.org.np/storage/2026/04/WhatsApp-Image-2026-04-10-at-6.54.30-PM-969x800.jpeg',
    summary:
      'Humanitarian help for elderly, disabled and vulnerable people, and for families who need better shelter.',
    description:
      'We provide humanitarian support to elderly and disabled people and other vulnerable groups, offer overall support for better shelter, and motivate people to unite and work collectively for community development. We also share experiences and ideas on rural development with other NGOs.',
    goals: [
      'Support elderly, disabled and vulnerable people',
      'Help families with better shelter',
      'Encourage communities to work together',
    ],
    location: 'Jhapa, Morang & neighboring districts',
    impact: 'Ongoing program', // TODO: add a real figure
    badge: 'Support',
  },
]

export const programCategories = ['All', ...new Set(programs.map((program) => program.category))]