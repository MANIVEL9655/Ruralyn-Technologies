// All website copy lives here. Facts must match CLAUDE.md.

export const company = {
  name: 'Ruralyn Technologies',
  founded: 2026,
  phone: '+91 85259 07437',
  linkedin: 'https://www.linkedin.com/company/ruralyn-technologies/',
}

export const content = {
  en: {
    meta: {
      title: 'Ruralyn Technologies | Empowering Rural Talent Through Technology',
      description:
        'Job-focused tech training for rural youth and software solutions for businesses, from Dindigul, Tamil Nadu.',
    },
    header: {
      skip: 'Skip to content',
      navLabel: 'Main',
      menu: 'Menu',
      close: 'Close',
      nav: [
        { label: 'Training', to: '/training' },
        { label: 'Services', to: '/services' },
        { label: 'Products', to: '/products' },
        { label: 'Community', to: '/community' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    hero: {
      place: 'Dindigul, Tamil Nadu',
      tagline: 'Empowering Rural Talent Through Technology',
      // One line per audience: job seekers, then businesses
      mission: ['Job-focused tech training for rural youth.', 'Software solutions for businesses.'],
      primary: { label: 'Find training & jobs', to: '/training' },
      secondary: { label: 'Build software with us', to: '/services' },
    },
  },

  // NEEDS NATIVE REVIEW: every Tamil string below is a draft. Have a native Tamil
  // speaker check it before launch.
  ta: {
    meta: {
      title: 'Ruralyn Technologies | தொழில்நுட்பத்தால் கிராமத் திறமைகளுக்கு வலிமை',
      description:
        'கிராமப்புற இளைஞர்களுக்கு வேலைக்கேற்ற தொழில்நுட்பப் பயிற்சி. நிறுவனங்களுக்கு மென்பொருள் தீர்வுகள். திண்டுக்கல், தமிழ்நாடு.',
    },
    header: {
      skip: 'உள்ளடக்கத்திற்குச் செல்க',
      navLabel: 'முதன்மை',
      menu: 'மெனு',
      close: 'மூடு',
      nav: [
        { label: 'பயிற்சி', to: '/training' },
        { label: 'சேவைகள்', to: '/services' },
        { label: 'தயாரிப்புகள்', to: '/products' },
        { label: 'சமூகம்', to: '/community' },
        { label: 'தொடர்பு', to: '/contact' },
      ],
    },
    hero: {
      place: 'திண்டுக்கல், தமிழ்நாடு',
      tagline: 'தொழில்நுட்பத்தால் கிராமத் திறமைகளுக்கு வலிமை',
      mission: [
        'கிராமப்புற இளைஞர்களுக்கு வேலைக்கேற்ற தொழில்நுட்பப் பயிற்சி.',
        'நிறுவனங்களுக்கு மென்பொருள் தீர்வுகள்.',
      ],
      primary: { label: 'பயிற்சி & வேலை தேட', to: '/training' },
      secondary: { label: 'மென்பொருள் உருவாக்க', to: '/services' },
    },
  },
}

// The language button always shows the language you would switch to.
export const languages = {
  en: { switchTo: 'ta', switchLabel: 'தமிழ்' },
  ta: { switchTo: 'en', switchLabel: 'English' },
}
