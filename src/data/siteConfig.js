export const siteConfig = {
  name: 'Work For Nepal',
  shortName: 'WFN',
  type: 'Non-governmental, non-profit, non-political, non-religious social organization',
  mission:
    'We serve needy and vulnerable people through humanitarian support, education, health awareness and livelihood skills, so communities can become independent and self-reliant.',
  description:
    'Work For Nepal is a non-profit social organization in Kamal Rural Municipality, Jhapa, serving Jhapa, Morang and neighboring districts since 2015.',
  founded: 2015,
  foundedBS: 2071,
  location: 'Kamal Rural Municipality, Jhapa, Nepal',
  address: 'Kamal Rural Municipality, Ward No. 06, Jhapa, Nepal, Postal Code 57217',
  phone: '+977 9852683693',
  phones: ['+977 9852683693', '+977 9852676717'],
  email: 'info@wfn.gov.np', // TODO: confirm this is the correct public email
  officeHours: '9:00 AM - 5:00 PM, Monday to Saturday',
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Programs', to: '/programs' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Blog', to: '/blog' },
    { label: 'Donate Us', to: '/donate' },
    { label: 'Contact', to: '/contact' },
  ],
  // TODO: replace with WFN's real social page URLs
  socialLinks: [
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com', icon: 'x' },
  ],
  registration: [
    { label: 'Registered at', value: 'District Administration Office, Jhapa (2015 / 2071 BS)' },
    { label: 'Registration No.', value: '2355' },
    { label: 'Social Welfare Council', value: 'Affiliated 2072 BS, Reg. No. 42655' },
  ],
  donation: {
    bankName: 'Nabil Bank, Damak Branch',
    accountName: 'Work For Nepal',
    accountNumber: '02201017501631',
    swift: 'NARBNPKA',
  },
  // TODO: replace with WFN's real figures. Years of service is 2015 to now.
  stats: [
    { value: 11, suffix: '+', label: 'years of service' },
    { value: 12, suffix: '', label: 'core objectives' },
    { value: 3, suffix: '+', label: 'districts reached' },
    { value: 6, suffix: '', label: 'focus areas' },
  ],
  values: [
    {
      title: 'Humanitarian Care',
      description:
        'We stand with needy and vulnerable people, including victims of natural calamities, with dignity and compassion.',
    },
    {
      title: 'Education for All',
      description:
        'Support for children living in poverty, orphans and talented students, plus a public library for learners.',
    },
    {
      title: 'Unity & Self-reliance',
      description:
        'We motivate people to unite and work collectively so communities become independent and self-reliant.',
    },
    {
      title: 'Care for Environment',
      description:
        'Raising awareness on environmental protection and supporting sustainable agriculture.',
    },
  ],
  faqs: [
    {
      question: 'How can I volunteer with WFN?',
      answer:
        'Reach out through our contact page or call us. Tell us your skills and availability, and we will let you know where you can help.',
    },
    {
      question: 'Where does WFN work?',
      answer:
        'Our office is in Kamal Rural Municipality, Jhapa. We serve needy and vulnerable people in Jhapa, Morang and neighboring districts.',
    },
    {
      question: 'How can I donate?',
      answer:
        'You can donate by bank transfer using the account details on our contact page. For questions about your donation, contact us by phone or email.',
    },
    {
      question: 'Is WFN a registered organization?',
      answer:
        'Yes. WFN is registered at the District Administration Office, Jhapa (Reg. No. 2355) and affiliated with the Social Welfare Council (Reg. No. 42655).',
    },
  ],
}

export const brandGradient =
  'linear-gradient(135deg, rgba(220,20,60,0.9), rgba(11,42,91,0.85))'