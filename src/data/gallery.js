const whatsappRemote = 'https://wfn.org.np/wp-content/uploads/2026/11/WhatsApp-Image-2026-10-29-at-1.34.19-PM-scaled.jpeg'

export const gallery = [
  // ---- Real WFN photos ----
  {
    id: 1,
    title: 'Ramadhan Food Program 2026',
    category: 'Food Support',
    src: 'https://wfn.org.np/storage/2026/04/WhatsApp-Image-2026-04-10-at-6.54.30-PM-969x800.jpeg',
    alt: 'Work For Nepal Ramadhan Food Program 2026 in Barhadashi Rural Municipality-4, Jhapa',
  },
  {
    id: 2,
    title: 'School bags and learning materials',
    category: 'Education',
    src: 'https://wfn.org.np/storage/2023/09/Orphan-Education-Donation-533x400.jpeg',
    alt: 'School bags and learning equipment being given to needy students',
  },
  {
    id: 3,
    title: 'Pure water for school children',
    category: 'Water & Health',
    src: 'https://wfn.org.np/storage/2023/10/IMG20230424165947-768x433.jpg',
    alt: 'Pure drinking water provided for school children',
  },
  {
    id: 4,
    title: 'Clean water for village families',
    category: 'Community',
    src: 'https://wfn.org.np/storage/2023/09/Clean-Water-Donation-768x336.jpg',
    alt: 'Pure drinking water donated to needy families in a village',
  },
  {
    id: 5,
    title: 'Community support moments',
    category: 'Community',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/WhatsApp-Image-2026-10-29-at-1.34.13-PM-scaled.jpeg',
    alt: 'Community support and volunteer activity captured during a WFN program',
  },
  {
    id: 6,
    title: 'Volunteer outreach in action',
    category: 'Community',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA00031.jpg',
    alt: 'WFN volunteers and community members engaged in outreach work',
  },
  {
    id: 7,
    title: 'Education support and care',
    category: 'Education',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0014.jpg',
    alt: 'Education support effort in action with children and volunteers',
  },
  {
    id: 8,
    title: 'Helping families with essentials',
    category: 'Food Support',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA00041.jpg',
    alt: 'WFN helping families with essential support and care',
  },
  {
    id: 9,
    title: 'Dental care outreach',
    category: 'Health',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0009.jpg',
    alt: 'Dental care and basic health support delivered to community members',
  },
  {
    id: 10,
    title: 'Wheelchair and mobility support',
    category: 'Health',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0013.jpg',
    alt: 'Mobility support being provided to a community member in need',
  },
  {
    id: 11,
    title: 'Safe water access',
    category: 'Water & Health',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/IMG-20261103-WA0000.jpg',
    alt: 'Safe water and health support activities for a family or community',
  },
  {
    id: 12,
    title: 'Community care in action',
    category: 'Community',
    src: 'https://wfn.org.np/wp-content/uploads/2026/11/WhatsApp-Image-2026-10-29-at-1.34.19-PM-scaled.jpeg',
    alt: 'Community members receiving care and support from WFN volunteers',
  },
]

export const galleryCategories = ['All', ...new Set(gallery.map((item) => item.category))]