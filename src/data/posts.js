export const posts = [
  {
    id: 1,
    slug: 'ramadhan-food-program-2026-barhadashi-jhapa',
    title: 'Ramadhan Food Program 2026 in Barhadashi Rural Municipality-4, Jhapa',
    category: 'Food Support',
    featured: true,
    image: 'https://wfn.org.np/storage/2026/04/WhatsApp-Image-2026-04-10-at-6.54.30-PM-969x800.jpeg',
    imageAlt: 'Work For Nepal Ramadhan Food Program 2026 in Barhadashi Rural Municipality-4, Jhapa',
    excerpt:
      'Work For Nepal organized its Ramadhan Food Program 2026 in Barhadashi Rural Municipality-4, Jhapa, standing beside families who needed support during the holy month.',
    author: 'Work For Nepal Team',
    date: '2026-04-10',
    readTime: '3 min read',
    content: [
      'This year, Work For Nepal (WFN) organized the Ramadhan Food Program 2026 in Barhadashi Rural Municipality-4, Jhapa. The program was created to support needy families who find it hard to prepare for the holy month with enough food at home.',
      'Ramadhan is a time of fasting, reflection and generosity. For families facing poverty, even a simple meal for the household can be a challenge. Through this program, WFN brought food support directly to families in the community, so that they could observe the month with dignity and without worry.',
      'WFN is a non-governmental, non-profit, non-political and non-religious organization, and we serve every needy person with the same care, whatever their faith or background. Programs like this reflect our belief that humanitarian help should reach those who need it most.',
      'We thank every donor, volunteer and local partner who made this program possible. Your support turns into real food on real tables. If you would like to help us continue this work, please visit our contact page for donation details.',
      // TODO: add the real details: date of distribution, number of families supported, items distributed, local partners and volunteers.
    ],
  },
  {
    id: 2,
    slug: 'school-bags-and-learning-materials-for-needy-students',
    title: 'School Bags and Learning Materials for Needy Students',
    category: 'Education',
    featured: false,
    image: 'https://wfn.org.np/storage/2023/09/Orphan-Education-Donation-533x400.jpeg',
    imageAlt: 'School bags and learning equipment being given to needy students by Work For Nepal',
    excerpt:
      'A school bag and basic learning materials can decide whether a child feels ready to learn. WFN provided both to needy students and orphans.',
    author: 'Work For Nepal Team',
    date: '2023-09-01',
    readTime: '2 min read',
    content: [
      'For many children from poor families, the first barrier to school is not the classroom but the lack of simple supplies: a bag, notebooks, pens and other learning materials.',
      'Work For Nepal provided school bags and other equipment to needy students and orphans, so they could go to school prepared and confident. Supporting basic education for children below the poverty line is one of our core objectives.',
      'Education is the surest path out of poverty, and small gifts like these keep that path open. We are grateful to everyone who donated and helped us reach these children.',
      // TODO: add the school name, the number of students and the date.
    ],
  },
  {
    id: 3,
    slug: 'pure-drinking-water-for-school-children',
    title: 'Pure Drinking Water for School Children',
    category: 'Water & Health',
    featured: false,
    image: 'https://wfn.org.np/storage/2023/10/IMG20230424165947-768x433.jpg',
    imageAlt: 'Pure drinking water provided for school children by Work For Nepal',
    excerpt:
      'Safe water at school means healthier children and fewer missed classes. WFN worked to bring pure drinking water to school students.',
    author: 'Work For Nepal Team',
    date: '2023-10-01',
    readTime: '2 min read',
    content: [
      'Children spend most of their day at school, and access to clean drinking water is essential for their health and concentration. Unsafe water can cause illness and keep students away from class.',
      'Work For Nepal supported pure drinking water for school children, as part of our health and sanitation work. Healthy students learn better, attend more regularly and grow with greater confidence.',
      'This work connects our health awareness and education support, and we hope to reach more schools with the help of generous donors.',
      // TODO: add the school name, the type of water system provided, the number of students and the date.
    ],
  },
  {
    id: 4,
    slug: 'clean-water-donation-for-needy-village-families',
    title: 'Clean Water Donation for Needy Village Families',
    category: 'Community',
    featured: false,
    image: 'https://wfn.org.np/storage/2023/09/Clean-Water-Donation-768x336.jpg',
    imageAlt: 'Pure drinking water donated to needy families in a village by Work For Nepal',
    excerpt:
      'Clean water is a basic right, yet many village families still struggle to get it. WFN donated pure drinking water to families in need.',
    author: 'Work For Nepal Team',
    date: '2023-09-15',
    readTime: '2 min read',
    content: [
      'In many villages, safe drinking water is still hard to find, and the families with the least resources are affected most.',
      'Work For Nepal donated pure drinking water to needy families in the village, helping protect them from water-related illness and easing their daily burden.',
      'Supporting basic needs like clean water is part of our commitment to uplift local people and help them live healthy, self-reliant lives. Thank you to everyone who stood with these families.',
      // TODO: add the village name, how many families were helped and the date.
    ],
  },
  {
    id: 5,
    slug: 'building-a-public-library-for-learners',
    title: 'Why We Are Working to Build a Public Library for Learners',
    category: 'Learning',
    featured: false,
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Children learning together',
    excerpt:
      'Books and a quiet place to study are out of reach for many rural learners. A public library is one of WFN’s long-term goals for Kamal and nearby communities.',
    author: 'Work For Nepal Team',
    date: '2026-10-29',
    readTime: '3 min read',
    content: [
      'Many students in rural communities have no access to books beyond their school textbooks, and no quiet space to study after class.',
      'One of Work For Nepal’s objectives is to establish a public library for learners, together with a public relations center. A library gives children, youth and adults a place to read, learn and grow, whatever their family income.',
      'Alongside our education support for needy children, orphans and talented students, the library is a long-term investment in the community’s future.',
      'If you would like to help, whether by donating books, funds or your time, please get in touch through our contact page.',
      // TODO: update with the real progress and location of the library.
    ],
  },
]

export const postCategories = ['All', ...new Set(posts.map((post) => post.category))]

// alias, in case any file uses the other name
export const blogCategories = postCategories