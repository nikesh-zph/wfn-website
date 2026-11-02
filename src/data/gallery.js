import whatsappOne from '../assets/WhatsApp Image 2026-10-29 at 1.34.13 PM.jpeg'
import whatsappTwo from '../assets/WhatsApp Image 2026-10-29 at 1.34.16 PM (1).jpeg'
import whatsappThree from '../assets/WhatsApp Image 2026-10-29 at 1.34.17 PM.jpeg'
import whatsappFour from '../assets/WhatsApp Image 2026-10-29 at 1.34.19 PM.jpeg'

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
    src: whatsappOne,
    alt: 'Community support and volunteer activity captured during a WFN program',
  },
  {
    id: 6,
    title: 'Volunteer outreach in action',
    category: 'Community',
    src: whatsappTwo,
    alt: 'WFN volunteers and community members engaged in outreach work',
  },
  {
    id: 7,
    title: 'Education support and care',
    category: 'Education',
    src: whatsappThree,
    alt: 'Education support effort in action with children and volunteers',
  },
  {
    id: 8,
    title: 'Helping families with essentials',
    category: 'Food Support',
    src: whatsappFour,
    alt: 'WFN helping families with essential support and care',
  },
]

export const galleryCategories = ['All', ...new Set(gallery.map((item) => item.category))]