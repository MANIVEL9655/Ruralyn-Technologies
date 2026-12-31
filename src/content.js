// All website copy lives here. Facts must match CLAUDE.md: no invented numbers, clients,
// courses, prices or placement claims.

export const company = {
  name: 'Ruralyn Technologies',
  tagline: 'Empowering Rural Talent Through Technology',
  founded: '2026',
  phone: '+91 85259 07437',
  linkedin: 'https://www.linkedin.com/company/ruralyn-technologies/',
  address: { city: 'Dindigul', region: 'Tamil Nadu', postcode: '624703', country: 'IN' },
}

export const content = {
  en: {
    header: {
      skip: 'Skip to content',
      navLabel: 'Main',
      menu: 'Menu',
      close: 'Close',
    },
    nav: [
      { label: 'Training', to: '/training' },
      { label: 'Services', to: '/services' },
      { label: 'Products', to: '/products' },
      { label: 'Community', to: '/community' },
      { label: 'Contact', to: '/contact' },
    ],

    // Browser tab titles and search descriptions, one per page
    meta: {
      '/': {
        title: 'Ruralyn Technologies | Empowering Rural Talent Through Technology',
        description:
          'Job-focused tech training for rural youth and software solutions for businesses, from Dindigul, Tamil Nadu.',
      },
      '/training': {
        title: 'Tech Training for Rural Youth | Ruralyn Technologies',
        description: 'Practical, job-focused technology skills for rural youth, from Dindigul, Tamil Nadu.',
      },
      '/services': {
        title: 'IT & Software Services | Ruralyn Technologies',
        description: 'Software solutions for clients, built by Ruralyn Technologies in Dindigul, Tamil Nadu.',
      },
      '/products': {
        title: 'Our Own Products | Ruralyn Technologies',
        description: 'Ruralyn Technologies is developing its own software in Dindigul, Tamil Nadu.',
      },
      '/community': {
        title: 'Rural Tech Connect, a WhatsApp Job Community | Ruralyn Technologies',
        description: 'Rural Tech Connect is the Ruralyn WhatsApp community that shares job openings.',
      },
      '/contact': {
        title: 'Contact | Ruralyn Technologies',
        description: 'Call Ruralyn Technologies in Dindigul, Tamil Nadu about training, jobs or software.',
      },
      404: {
        title: 'Page not found | Ruralyn Technologies',
        description: 'This page does not exist.',
      },
    },

    hero: {
      place: 'Dindigul, Tamil Nadu',
      tagline: 'Empowering Rural Talent Through Technology',
      // One line per audience: job seekers, then businesses
      mission: ['Job-focused tech training for rural youth.', 'Software solutions for businesses.'],
      primary: { label: 'Find training & jobs', to: '/training' },
      secondary: { label: 'Build software with us', to: '/services' },
    },
    statement: ['Talent is everywhere.', 'Opportunity isn’t, yet.'],
    work: {
      title: 'What we do',
      training: {
        title: 'Tech Training',
        text: 'Practical, job-focused technology skills for rural youth.',
        link: { label: 'See training', to: '/training' },
      },
      services: {
        title: 'IT & Software Services',
        text: 'Software solutions for clients.',
        link: { label: 'See services', to: '/services' },
      },
      products: {
        title: 'Our Own Products',
        text: 'Software we are developing ourselves.',
        link: { label: 'See products', to: '/products' },
      },
      community: {
        title: 'Rural Tech Connect',
        text: 'Our WhatsApp community that shares job openings.',
        link: { label: 'See the community', to: '/community' },
      },
    },
    story: {
      title: 'How it works',
      steps: [
        { title: 'Learn.', text: 'Build practical, job-focused technology skills.' },
        { title: 'Connect.', text: 'Join Rural Tech Connect and see job openings on WhatsApp.' },
        { title: 'Grow.', text: 'Take what you have learned into work, and keep building on it.' },
      ],
    },
    community: {
      title: 'Job openings, on WhatsApp',
      text: 'Rural Tech Connect is our WhatsApp community. We share job openings there, so you can see them on the phone you already use.',
      join: 'Join on WhatsApp',
      ask: { label: 'Ask us how to join', to: '/contact' }, // shown until WHATSAPP_LINK is set
    },
    business: {
      title: 'Need software, or want to hire?',
      text: 'We build software solutions for clients. We also share job openings with rural job seekers through Rural Tech Connect.',
      link: { label: 'Talk to us', to: '/contact' },
    },
    contact: {
      title: 'Talk to us',
      text: 'Call us about training, job openings or software.',
      callLabel: 'Call',
      whatsapp: 'Rural Tech Connect on WhatsApp',
      visitLabel: 'Where we are',
      address: 'Dindigul, Tamil Nadu 624703, India',
      form: {
        title: 'Send a message',
        name: 'Name',
        phone: 'Phone',
        interest: 'I am interested in',
        choose: 'Choose one',
        interests: ['Training', 'Job openings', 'Software for my business', 'Hiring'],
        message: 'Message',
        send: 'Write email',
        note: 'This opens your email app with the message filled in, ready to send.',
      },
    },
    footer: { navLabel: 'Footer', linkedin: 'LinkedIn', copyright: '© 2026 Ruralyn Technologies' },

    pages: {
      '/training': {
        title: 'Tech Training',
        lead: 'Practical, job-focused technology skills for rural youth.',
        points: [
          { title: 'Who it is for', text: 'Rural youth who want to work in technology.' },
          { title: 'What you learn', text: 'Practical skills with a job in mind.' },
          { title: 'Finding work', text: 'We share job openings in Rural Tech Connect, our WhatsApp community.' },
        ],
        primary: { label: 'Ask about training', to: '/contact' },
        secondary: { label: 'See the community', to: '/community' },
      },
      '/services': {
        title: 'IT & Software Services',
        lead: 'Software solutions for clients.',
        points: [
          { title: 'What we do', text: 'We build software for businesses that need it.' },
          { title: 'How to start', text: 'Call us and describe the problem you want solved. You do not need a technical brief.' },
          { title: 'Hiring too?', text: 'Tell us about your opening. Rural Tech Connect is where we share jobs.' },
        ],
        primary: { label: 'Talk to us', to: '/contact' },
      },
      '/products': {
        title: 'Our Own Products',
        lead: 'We are developing our own software.',
        points: [
          { title: 'Where it stands', text: 'It is still in development. We will show it here when there is something real to see.' },
        ],
        primary: { label: 'Ask us about it', to: '/contact' },
      },
      '/community': {
        title: 'Rural Tech Connect',
        lead: 'Our WhatsApp community that shares job openings.',
        points: [
          { title: 'What you get', text: 'Job openings, shared in the community.' },
          { title: 'What you need', text: 'A phone with WhatsApp.' },
        ],
      },
      404: {
        title: 'This page is not here',
        lead: 'The link may be old or mistyped. Start again from the homepage.',
        points: [],
        primary: { label: 'Go to the homepage', to: '/' },
      },
    },
  },

  // NEEDS NATIVE REVIEW: every Tamil string below is a draft. Have a native Tamil speaker
  // check it, then set TAMIL_REVIEWED to true in config.js.
  ta: {
    header: {
      skip: 'உள்ளடக்கத்திற்குச் செல்க',
      navLabel: 'முதன்மை',
      menu: 'மெனு',
      close: 'மூடு',
    },
    nav: [
      { label: 'பயிற்சி', to: '/training' },
      { label: 'சேவைகள்', to: '/services' },
      { label: 'தயாரிப்புகள்', to: '/products' },
      { label: 'சமூகம்', to: '/community' },
      { label: 'தொடர்பு', to: '/contact' },
    ],
    meta: {
      '/': {
        title: 'Ruralyn Technologies | தொழில்நுட்பத்தால் கிராமத் திறமைகளுக்கு வலிமை',
        description:
          'கிராமப்புற இளைஞர்களுக்கு வேலைக்கேற்ற தொழில்நுட்பப் பயிற்சி. நிறுவனங்களுக்கு மென்பொருள் தீர்வுகள். திண்டுக்கல், தமிழ்நாடு.',
      },
      '/training': {
        title: 'கிராமப்புற இளைஞர்களுக்குத் தொழில்நுட்பப் பயிற்சி | Ruralyn Technologies',
        description: 'கிராமப்புற இளைஞர்களுக்கு நடைமுறை சார்ந்த, வேலைக்கேற்ற தொழில்நுட்பத் திறன்கள்.',
      },
      '/services': {
        title: 'ஐடி & மென்பொருள் சேவைகள் | Ruralyn Technologies',
        description: 'வாடிக்கையாளர்களுக்கான மென்பொருள் தீர்வுகள். திண்டுக்கல், தமிழ்நாடு.',
      },
      '/products': {
        title: 'எங்கள் சொந்தத் தயாரிப்புகள் | Ruralyn Technologies',
        description: 'நாங்களே உருவாக்கி வரும் மென்பொருள். திண்டுக்கல், தமிழ்நாடு.',
      },
      '/community': {
        title: 'Rural Tech Connect வாட்ஸ்அப் சமூகம் | Ruralyn Technologies',
        description: 'வேலைவாய்ப்புகளைப் பகிரும் எங்கள் வாட்ஸ்அப் சமூகம்.',
      },
      '/contact': {
        title: 'தொடர்பு | Ruralyn Technologies',
        description: 'பயிற்சி, வேலை அல்லது மென்பொருள் பற்றிப் பேச எங்களை அழையுங்கள்.',
      },
      404: { title: 'பக்கம் இல்லை | Ruralyn Technologies', description: 'இந்தப் பக்கம் இல்லை.' },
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
    statement: ['திறமை எங்கும் உள்ளது.', 'வாய்ப்பு இன்னும் இல்லை.'],
    work: {
      title: 'நாங்கள் செய்வது',
      training: {
        title: 'தொழில்நுட்பப் பயிற்சி',
        text: 'கிராமப்புற இளைஞர்களுக்கு நடைமுறை சார்ந்த, வேலைக்கேற்ற தொழில்நுட்பத் திறன்கள்.',
        link: { label: 'பயிற்சியைப் பார்க்க', to: '/training' },
      },
      services: {
        title: 'ஐடி & மென்பொருள் சேவைகள்',
        text: 'வாடிக்கையாளர்களுக்கான மென்பொருள் தீர்வுகள்.',
        link: { label: 'சேவைகளைப் பார்க்க', to: '/services' },
      },
      products: {
        title: 'எங்கள் சொந்தத் தயாரிப்புகள்',
        text: 'நாங்களே உருவாக்கி வரும் மென்பொருள்.',
        link: { label: 'தயாரிப்புகளைப் பார்க்க', to: '/products' },
      },
      community: {
        title: 'Rural Tech Connect',
        text: 'வேலைவாய்ப்புகளைப் பகிரும் எங்கள் வாட்ஸ்அப் சமூகம்.',
        link: { label: 'சமூகத்தைப் பார்க்க', to: '/community' },
      },
    },
    story: {
      title: 'எப்படி நடக்கிறது',
      steps: [
        { title: 'கற்போம்.', text: 'நடைமுறை சார்ந்த, வேலைக்கேற்ற தொழில்நுட்பத் திறன்களைக் கற்றுக்கொள்ளுங்கள்.' },
        { title: 'இணைவோம்.', text: 'Rural Tech Connect-இல் இணைந்து வேலைவாய்ப்புகளை வாட்ஸ்அப்பில் பாருங்கள்.' },
        { title: 'வளர்வோம்.', text: 'கற்றதை வேலையில் பயன்படுத்தி, தொடர்ந்து வளருங்கள்.' },
      ],
    },
    community: {
      title: 'வேலைவாய்ப்புகள் வாட்ஸ்அப்பில்',
      text: 'Rural Tech Connect எங்கள் வாட்ஸ்அப் சமூகம். அங்கே வேலைவாய்ப்புகளைப் பகிர்கிறோம். உங்களிடம் உள்ள போனிலேயே அவற்றைப் பார்க்கலாம்.',
      join: 'வாட்ஸ்அப்பில் இணைய',
      ask: { label: 'எப்படி இணைவது?', to: '/contact' },
    },
    business: {
      title: 'மென்பொருள் வேண்டுமா? ஆட்கள் வேண்டுமா?',
      text: 'வாடிக்கையாளர்களுக்கு மென்பொருள் தீர்வுகளை உருவாக்குகிறோம். Rural Tech Connect மூலம் கிராமப்புற வேலை தேடுவோருடன் வேலைவாய்ப்புகளையும் பகிர்கிறோம்.',
      link: { label: 'எங்களிடம் பேசுங்கள்', to: '/contact' },
    },
    contact: {
      title: 'எங்களிடம் பேசுங்கள்',
      text: 'பயிற்சி, வேலைவாய்ப்பு அல்லது மென்பொருள் பற்றிப் பேச அழையுங்கள்.',
      callLabel: 'அழைக்க',
      whatsapp: 'வாட்ஸ்அப்பில் Rural Tech Connect',
      visitLabel: 'எங்கள் இடம்',
      address: 'திண்டுக்கல், தமிழ்நாடு 624703, இந்தியா',
      form: {
        title: 'செய்தி அனுப்ப',
        name: 'பெயர்',
        phone: 'தொலைபேசி எண்',
        interest: 'எதைப் பற்றி?',
        choose: 'ஒன்றைத் தேர்ந்தெடுக்கவும்',
        interests: ['பயிற்சி', 'வேலைவாய்ப்பு', 'என் நிறுவனத்திற்கு மென்பொருள்', 'ஆட்கள் தேவை'],
        message: 'செய்தி',
        send: 'மின்னஞ்சல் எழுத',
        note: 'உங்கள் செய்தியுடன் மின்னஞ்சல் செயலி திறக்கும். அங்கிருந்து அனுப்பலாம்.',
      },
    },
    footer: { navLabel: 'அடிக்குறிப்பு', linkedin: 'LinkedIn', copyright: '© 2026 Ruralyn Technologies' },
    pages: {
      '/training': {
        title: 'தொழில்நுட்பப் பயிற்சி',
        lead: 'கிராமப்புற இளைஞர்களுக்கு நடைமுறை சார்ந்த, வேலைக்கேற்ற தொழில்நுட்பத் திறன்கள்.',
        points: [
          { title: 'யாருக்கு', text: 'தொழில்நுட்பத் துறையில் வேலை செய்ய விரும்பும் கிராமப்புற இளைஞர்களுக்கு.' },
          { title: 'என்ன கற்பீர்கள்', text: 'வேலையை மனதில் வைத்த நடைமுறைத் திறன்கள்.' },
          { title: 'வேலை தேட', text: 'எங்கள் வாட்ஸ்அப் சமூகமான Rural Tech Connect-இல் வேலைவாய்ப்புகளைப் பகிர்கிறோம்.' },
        ],
        primary: { label: 'பயிற்சி பற்றிக் கேட்க', to: '/contact' },
        secondary: { label: 'சமூகத்தைப் பார்க்க', to: '/community' },
      },
      '/services': {
        title: 'ஐடி & மென்பொருள் சேவைகள்',
        lead: 'வாடிக்கையாளர்களுக்கான மென்பொருள் தீர்வுகள்.',
        points: [
          { title: 'என்ன செய்கிறோம்', text: 'நிறுவனங்களுக்குத் தேவையான மென்பொருளை உருவாக்குகிறோம்.' },
          { title: 'எப்படித் தொடங்குவது', text: 'எங்களை அழைத்து உங்கள் பிரச்சினையைச் சொல்லுங்கள். தொழில்நுட்ப விவரங்கள் தேவையில்லை.' },
          { title: 'ஆட்கள் தேவையா?', text: 'உங்கள் வேலைவாய்ப்பைப் பற்றிச் சொல்லுங்கள். Rural Tech Connect-இல் வேலைகளைப் பகிர்கிறோம்.' },
        ],
        primary: { label: 'எங்களிடம் பேசுங்கள்', to: '/contact' },
      },
      '/products': {
        title: 'எங்கள் சொந்தத் தயாரிப்புகள்',
        lead: 'எங்கள் சொந்த மென்பொருளை உருவாக்கி வருகிறோம்.',
        points: [
          { title: 'இப்போதைய நிலை', text: 'இன்னும் உருவாக்கத்தில் உள்ளது. காட்ட ஏதாவது தயாரானதும் இங்கே காட்டுவோம்.' },
        ],
        primary: { label: 'இதைப் பற்றிக் கேட்க', to: '/contact' },
      },
      '/community': {
        title: 'Rural Tech Connect',
        lead: 'வேலைவாய்ப்புகளைப் பகிரும் எங்கள் வாட்ஸ்அப் சமூகம்.',
        points: [
          { title: 'என்ன கிடைக்கும்', text: 'சமூகத்தில் பகிரப்படும் வேலைவாய்ப்புகள்.' },
          { title: 'என்ன தேவை', text: 'வாட்ஸ்அப் உள்ள ஒரு போன்.' },
        ],
      },
      404: {
        title: 'இந்தப் பக்கம் இங்கே இல்லை',
        lead: 'இணைப்பு பழையதாகவோ தவறாகவோ இருக்கலாம். முகப்பிலிருந்து மீண்டும் தொடங்குங்கள்.',
        points: [],
        primary: { label: 'முகப்புக்குச் செல்ல', to: '/' },
      },
    },
  },
}

// The language button always shows the language you would switch to.
export const languages = {
  en: { switchTo: 'ta', switchLabel: 'தமிழ்' },
  ta: { switchTo: 'en', switchLabel: 'English' },
}
