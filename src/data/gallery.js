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

  // ---- Stock placeholders: replace with real WFN photos ----


]

export const galleryCategories = ['All', ...new Set(gallery.map((item) => item.category))]