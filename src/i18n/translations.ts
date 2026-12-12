export type Language = 'en' | 'es';

export const translations = {
  // Navigation
  nav: {
    home: { en: 'Home', es: 'Inicio' },
    ceremonies: { en: 'Events', es: 'Eventos' },
    workshops: { en: 'Workshops', es: 'Talleres' },
    commissions: { en: 'Commissions', es: 'Encargos' },
    gallery: { en: 'Gallery', es: 'Galería' },
    about: { en: 'About', es: 'Sobre Mí' },
    contact: { en: 'Contact', es: 'Contacto' },
    blog: { en: 'Blog', es: 'Blog' },
    immigrart: { en: 'ImmigrART', es: 'ImmigrART' },
  },

  // Common
  common: {
    learnMore: { en: 'Learn More', es: 'Saber Más' },
    bookNow: { en: 'Book Now', es: 'Reservar' },
    getInTouch: { en: 'Get in Touch', es: 'Contactar' },
    viewGallery: { en: 'View Gallery', es: 'Ver Galería' },
    startingAt: { en: 'Starting at', es: 'Desde' },
    includes: { en: 'Includes', es: 'Incluye' },
    features: { en: 'Features', es: 'Características' },
    price: { en: 'Price', es: 'Precio' },
    size: { en: 'Size', es: 'Tamaño' },
    metric: { en: 'Metric', es: 'Métrico' },
    mostPopular: { en: 'Most Popular', es: 'Más Popular' },
    allRightsReserved: { en: 'All rights reserved', es: 'Todos los derechos reservados' },
  },

  // Home Page
  home: {
    heroTitle: {
      en: 'Art that Celebrates Love & Life',
      es: 'Arte que Celebra el Amor y la Vida'
    },
    heroSubtitle: {
      en: 'Transformational event leader and watercolor artist, creating meaningful ceremonies and immersive creative experiences. Based in NY/NJ',
      es: 'Líder de eventos transformacionales y artista de acuarela, creando ceremonias significativas y experiencias creativas inmersivas. Basada en NY/NJ'
    },
    servicesTitle: {
      en: 'What I Offer',
      es: 'Lo Que Ofrezco'
    },
    ceremoniesTitle: {
      en: 'EnamorARTE',
      es: 'EnamorARTE'
    },
    ceremoniesDesc: {
      en: 'Personalized bilingual ceremonies that honor your unique love story',
      es: 'Ceremonias bilingües personalizadas que honran su historia de amor única'
    },
    workshopsTitle: {
      en: 'Art Workshops',
      es: 'Talleres de Arte'
    },
    workshopsDesc: {
      en: 'Creative experiences for team building, private events, and group sessions',
      es: 'Experiencias creativas para equipos, eventos privados y sesiones grupales'
    },
    commissionsTitle: {
      en: 'Custom Artwork',
      es: 'Arte Personalizado'
    },
    commissionsDesc: {
      en: 'Original watercolor paintings created just for you',
      es: 'Pinturas originales en acuarela creadas especialmente para ti'
    },
    featuredWork: {
      en: 'Featured Work',
      es: 'Trabajo Destacado'
    },
  },

  // Ceremonies Page
  ceremonies: {
    pageTitle: {
      en: 'Wedding Ceremonies',
      es: 'Ceremonias de Boda'
    },
    pageSubtitle: {
      en: 'EnamorARTE - Where love meets art',
      es: 'EnamorARTE - Donde el amor encuentra el arte'
    },
    intro: {
      en: 'I create personalized, bilingual wedding ceremonies that reflect your unique love story. As a certified officiant, I bring warmth, cultural sensitivity, and artistic flair to your special day.',
      es: 'Creo ceremonias de boda bilingües y personalizadas que reflejan su historia de amor única. Como oficiante certificada, aporto calidez, sensibilidad cultural y un toque artístico a su día especial.'
    },
    pricingTitle: {
      en: 'Ceremony Packages',
      es: 'Paquetes de Ceremonia'
    },
    ritualsTitle: {
      en: 'Symbolic Rituals',
      es: 'Rituales Simbólicos'
    },
    ritualsDesc: {
      en: 'Add meaningful traditions to your ceremony',
      es: 'Añade tradiciones significativas a tu ceremonia'
    },
    // Ritual names
    sandCeremony: { en: 'Sand Ceremony', es: 'Ceremonia de Arena' },
    handfasting: { en: 'Handfasting', es: 'Handfasting' },
    treePlanting: { en: 'Tree Planting', es: 'Plantación de Árbol' },
    timeCapsule: { en: 'Time Capsule', es: 'Cápsula del Tiempo' },
    redThread: { en: 'Red Thread', es: 'Hilo Rojo' },
    enamorarte: { en: 'EnamorARTE', es: 'EnamorARTE' },
    // Tier names
    simpleTier: { en: 'Simple & Sweet', es: 'Simple y Dulce' },
    personalizedTier: { en: 'Personalized', es: 'Personalizada' },
    deluxeTier: { en: 'Deluxe', es: 'Deluxe' },
  },

  // Workshops Page
  workshops: {
    pageTitle: {
      en: 'Art Workshops',
      es: 'Talleres de Arte'
    },
    pageSubtitle: {
      en: 'Unleash your creativity',
      es: 'Libera tu creatividad'
    },
    intro: {
      en: 'Experience the joy of creating with watercolors. Perfect for team building, private parties, or learning something new.',
      es: 'Experimenta la alegría de crear con acuarelas. Perfecto para team building, fiestas privadas o aprender algo nuevo.'
    },
    introSecondary: {
      en: 'Each experience can be thoughtfully adapted to your group’s interests, age range, and intention, whether you\'re celebrating, connecting, or simply creating together.',
      es: 'Cada experiencia puede adaptarse cuidadosamente a los intereses, la edad y la intención de tu grupo, ya sea para celebrar, conectar o simplemente crear juntos.'
    },
    teamBuilding: { en: 'Team Building', es: 'Team Building' },
    teamBuildingDesc: {
      en: 'Bring your team together for a creative, stress-relieving experience',
      es: 'Reúne a tu equipo para una experiencia creativa y relajante'
    },
    privateEvents: { en: 'Private Events', es: 'Eventos Privados' },
    privateEventsDesc: {
      en: 'Perfect for bachelorette parties, birthdays, and celebrations',
      es: 'Perfecto para despedidas de soltera, cumpleaños y celebraciones'
    },
    groupClasses: { en: 'Group Classes', es: 'Clases Grupales' },
    groupClassesDesc: {
      en: 'Join other art enthusiasts in a fun, supportive environment',
      es: 'Únete a otros entusiastas del arte en un ambiente divertido y de apoyo'
    },
    bookWorkshop: { en: 'Book a Workshop', es: 'Reservar un Taller' },
  },

  // Commissions Page
  commissions: {
    pageTitle: {
      en: 'Custom Artwork',
      es: 'Arte Personalizado'
    },
    pageSubtitle: {
      en: 'Original watercolor paintings made just for you',
      es: 'Pinturas originales en acuarela hechas para ti'
    },
    intro: {
      en: 'Transform your cherished memories, beloved pets, or dream landscapes into beautiful watercolor art.',
      es: 'Transforma tus recuerdos preciados, mascotas queridas o paisajes soñados en hermoso arte de acuarela.'
    },
    pricingTitle: { en: 'Pricing by Size', es: 'Precios por Tamaño' },
    processTitle: { en: 'The Process', es: 'El Proceso' },
    faqTitle: { en: 'Frequently Asked Questions', es: 'Preguntas Frecuentes' },
    // Process steps
    step1: { en: 'Share your vision', es: 'Comparte tu visión' },
    step1Desc: { en: 'Send me your photos and ideas', es: 'Envíame tus fotos e ideas' },
    step2: { en: 'Review the sketch', es: 'Revisa el boceto' },
    step2Desc: { en: 'I\'ll create a preliminary sketch for your approval', es: 'Crearé un boceto preliminar para tu aprobación' },
    step3: { en: 'Painting begins', es: 'Comienza la pintura' },
    step3Desc: { en: 'I bring your vision to life with watercolors', es: 'Doy vida a tu visión con acuarelas' },
    step4: { en: 'Delivery', es: 'Entrega' },
    step4Desc: { en: 'Receive your finished artwork, ready to frame', es: 'Recibe tu obra terminada, lista para enmarcar' },
  },

  // Gallery Page
  gallery: {
    pageTitle: { en: 'Gallery', es: 'Galería' },
    pageSubtitle: {
      en: 'Ceremonies, workshops, custom artwork, and events',
      es: 'Ceremonias, talleres, arte personalizado y eventos'
    },
    filterAll: { en: 'All', es: 'Todo' },
    filterCeremonies: { en: 'Ceremonies', es: 'Ceremonias' },
    filterArtWorkshops: { en: 'Art Workshops', es: 'Talleres de Arte' },
    filterCustomArtwork: { en: 'Custom Artwork', es: 'Arte Personalizado' },
    filterCulturalEvents: { en: 'Cultural Events', es: 'Eventos Culturales' },
    filterDreamEvents: { en: 'Dream Events', es: 'Eventos Soñados' },
  },

  // About Page
  about: {
    pageTitle: { en: 'About Laura', es: 'Sobre Laura' },
    intro: {
      en: 'I\'m Laura Vicente Gallardo, a watercolor artist and certified wedding officiant based in the NY/NJ area.',
      es: 'Soy Laura Vicente Gallardo, artista de acuarela y oficiante de bodas certificada en el área de NY/NJ.'
    },
    bio: {
      en: 'My journey began in Madrid, Spain, where I developed a deep appreciation for art and culture. Now based in New Jersey, I combine my Spanish roots with my American home to create meaningful connections through art and ceremony.',
      es: 'Mi viaje comenzó en Madrid, España, donde desarrollé un profundo aprecio por el arte y la cultura. Ahora en Nueva Jersey, combino mis raíces españolas con mi hogar americano para crear conexiones significativas a través del arte y la ceremonia.'
    },
    credentials: { en: 'Credentials', es: 'Credenciales' },
    approach: { en: 'My Approach', es: 'Mi Enfoque' },
    approachText: {
      en: 'Whether I\'m painting a portrait or officiating a wedding, my goal is always the same: to capture the essence of what makes each moment, person, or relationship special.',
      es: 'Ya sea pintando un retrato u oficiando una boda, mi objetivo es siempre el mismo: capturar la esencia de lo que hace especial cada momento, persona o relación.'
    },
  },

  // Contact Page
  contact: {
    pageTitle: { en: 'Get in Touch', es: 'Contacto' },
    pageSubtitle: {
      en: 'I\'d love to hear from you',
      es: 'Me encantaría saber de ti'
    },
    emailLabel: { en: 'Instagram', es: 'Instagram' },
    phoneLabel: { en: 'Phone', es: 'Teléfono' },
    followMe: { en: 'Follow Me', es: 'Sígueme' },
    locationLabel: { en: 'Location', es: 'Ubicación' },
    location: { en: 'NY/NJ area', es: 'Área metropolitana de NY/NJ' },
  },

  // Testimonials
  testimonials: {
    sectionTitle: {
      en: 'What Participants Say',
      es: 'Lo Que Dicen los Participantes'
    },
    quote1: {
      en: 'The way you weave language, culture, and artistic expression together creates a learning environment that is engaging, joyful, and impactful.',
      es: 'La forma en que entrelazas el idioma, la cultura y la expresión artística crea un ambiente de aprendizaje atractivo, alegre e impactante.'
    },
    author1: { en: 'Ms. Fasolino', es: 'Ms. Fasolino' },
    context1: { en: 'District Supervisor of Fine Arts and Programming', es: 'Supervisora de Bellas Artes y Programación del Distrito' },
    quote2: {
      en: 'It was an incredible event! Thank you for making me feel like an artist. It\'s wonderful that you share this with others. I loved it.',
      es: '¡Fue un evento increíble! Gracias por hacerme sentir como una artista. Es maravilloso que compartas esto con otros. Me encantó.'
    },
    author2: { en: 'Betsy', es: 'Betsy' },
    context2: { en: 'Themed watercolor event participant', es: 'Participante de evento temático de acuarela' },
    quote3: {
      en: 'My daughter attended watercolor class with Ms. Laura, and she really enjoyed the class. Her technique and artistic sense have improved a lot. Furthermore, each workshop was uniquely organized to let the kid have fun, learn, and practice watercolor at the same time. Ms. Laura was dedicated and loved by the kid.',
      es: 'Mi hija asistió a clases de acuarela con Ms. Laura y realmente disfrutó la clase. Su técnica y sentido artístico han mejorado mucho. Además, cada taller estuvo organizado de forma única para permitir que la niña se divierta, aprenda y practique acuarela al mismo tiempo. Ms. Laura fue dedicada y querida por la niña.'
    },
    author3: { en: 'Son', es: 'Son' },
    context3: { en: '8-year-old student\'s dad', es: 'Papá de estudiante de 8 años' },
    quote4: {
      en: 'Thank you for sharing your positive energy, creativity, and warmth with all of us.',
      es: 'Gracias por compartir tu energía positiva, creatividad y calidez con todos nosotros.'
    },
    author4: { en: 'Mariel', es: 'Mariel' },
    context4: { en: 'Themed watercolor event participant', es: 'Participante de evento temático de acuarela' },
    featuredQuote: {
      en: 'We want to thank you especially for the wonderful art activity you led with our mothers, inspired by the Tree of Life. It was a very special experience that gave them a space to express themselves, reflect, and connect with their own stories, their strengths, and their dreams for their families. We are very grateful for the warmth and sensitivity with which you facilitated this activity and for the positive impact you brought to our event.',
      es: 'Queremos agradecerte especialmente por la maravillosa actividad de arte que realizaste con nuestras madres, inspirada en el Árbol de la Vida. Fue una experiencia muy especial que les brindó un espacio para expresarse, reflexionar y conectar con sus propias historias, sus fortalezas y sus sueños para sus familias. Agradecemos mucho el cariño y la sensibilidad con los que facilitaste esta actividad y el impacto positivo que aportaste a nuestro evento.'
    },
    featuredAuthor: { en: 'CHCF Early Head Start Team', es: 'CHCF Early Head Start Team' },
  },

  // Blog
  blog: {
    pageTitle: { en: 'Blog', es: 'Blog' },
    pageSubtitle: {
      en: 'News, updates, and stories',
      es: 'Noticias, novedades e historias'
    },
    readMore: { en: 'Read more', es: 'Leer más' },
    backToBlog: { en: 'Back to Blog', es: 'Volver al Blog' },
    noPosts: {
      en: 'No posts yet. Check back soon!',
      es: 'Aún no hay publicaciones. ¡Vuelve pronto!'
    },
  },

  // ImmigrART project page
  immigrart: {
    pageTitle: { en: 'ImmigrART', es: 'ImmigrART' },
    pageSubtitle: {
      en: 'Comic-style watercolor stories of immigrant people in New York City',
      es: 'Historias en estilo de cómic, en acuarela, sobre personas inmigrantes en la ciudad de Nueva York'
    },
    whatTitle: { en: 'What it is', es: 'Qué es' },
    whatText: {
      en: 'ImmigrART is my graphic storytelling project. I capture and share, in comic style, inspiring stories of immigrant people I meet in New York City. Storytelling matters. These are watercolor stories about real people: a short sequence of scenes that holds a life.',
      es: 'ImmigrART es mi proyecto de narración gráfica. Capturo y comparto, en estilo de cómic, historias inspiradoras de personas inmigrantes que conozco en la ciudad de Nueva York. La narración importa. Son historias de acuarela sobre personas reales: una breve secuencia de escenas que guarda una vida.'
    },
    whyTitle: { en: 'Why these stories', es: 'Por qué estas historias' },
    whyText: {
      en: 'The people in these stories arrived in New York City looking for a better and brighter future. They also keep roots in their original countries: language, food, culture, and a nostalgic view of childhood and the past.',
      es: 'Las personas de estas historias llegaron a la ciudad de Nueva York en busca de un futuro mejor y más luminoso. También conservan raíces en sus países de origen: la lengua, la comida, la cultura y una mirada nostálgica a la infancia y al pasado.'
    },
    whyMe: {
      en: 'I am an immigrant, a cultural program facilitator, and an event organizer. I arrived in New York with many dreams, a touch of nostalgia, and the desire to build new creative projects. From the beginning I was surrounded by immigrants, volunteers, community organizations, and generous people who foster the multicultural spirit of this city. Almost every week I meet someone new and hear the story of their journey. Their experiences, resilience, and perspectives inspire me. They are the reason ImmigrART exists.',
      es: 'Soy inmigrante, facilitadora de programas culturales y organizadora de eventos. Llegué a Nueva York con muchos sueños, un toque de nostalgia y el deseo de construir nuevos proyectos creativos. Desde el principio estuve rodeada de personas inmigrantes, voluntarias, organizaciones comunitarias y gente generosa que alimenta el espíritu multicultural de esta ciudad. Casi cada semana conozco a alguien nuevo y escucho la historia de su viaje. Sus experiencias, su resiliencia y sus perspectivas me inspiran. Por ellas existe ImmigrART.'
    },
    howTitle: { en: 'How a story is made', es: 'Cómo se hace una historia' },
    howText: {
      en: 'A story is up to four watercolor scenes, from the country of origin to present life. Personal memories become a visual narrative that honors identity, transition, and belonging. Each piece is a bridge between cultures, between past and present, and between people in the community. The purpose is not only artistic, but human: to foster creativity, reflect on meaningful experiences, and build connections through shared stories.',
      es: 'Una historia tiene hasta cuatro escenas en acuarela, desde el país de origen hasta la vida presente. Los recuerdos personales se vuelven una narrativa visual que honra la identidad, la transición y el sentido de pertenencia. Cada pieza es un puente entre culturas, entre el pasado y el presente, y entre las personas de la comunidad. El propósito no es solo artístico, sino humano: fomentar la creatividad, reflexionar sobre experiencias significativas y crear conexiones a través de historias compartidas.'
    },
    privacy: {
      en: 'Participation is anonymous. A story shared for ImmigrART is artistic inspiration only. People share only what feels comfortable and meaningful.',
      es: 'La participación es anónima. Una historia compartida para ImmigrART es solo inspiración artística. Cada persona comparte únicamente lo que le resulta cómodo y significativo.'
    },
    storiesTitle: { en: 'Stories', es: 'Historias' },
    storiesIntro: {
      en: 'Three stories are published. More stories are coming.',
      es: 'Hay tres historias publicadas. Vendrán más historias.'
    },
    readStory: { en: 'Read the story', es: 'Leer la historia' },
    inProgress: { en: 'In progress', es: 'En proceso' },
    comingSoon: { en: 'More stories are coming.', es: 'Vendrán más historias.' },
    ctaTitle: { en: 'Share your story', es: 'Comparte tu historia' },
    ctaText: {
      en: 'If you would like to take part, start with the participation form. It is how I begin collecting a person\'s background and personal story. Share only what feels comfortable.',
      es: 'Si quieres participar, empieza con el formulario. Así empiezo a recoger el contexto y la historia personal de una persona. Comparte solo lo que te resulte cómodo.'
    },
    ctaButton: { en: 'Open the participation form', es: 'Abrir el formulario de participación' },
  },

  // Footer
  footer: {
    tagline: {
      en: 'Creating beauty through art and ceremony',
      es: 'Creando belleza a través del arte y la ceremonia'
    },
    quickLinks: { en: 'Quick Links', es: 'Enlaces Rápidos' },
    connect: { en: 'Connect', es: 'Conectar' },
  },
} as const;

// Helper function to get translation
export function t(
  key: string,
  lang: Language = 'en'
): string {
  const keys = key.split('.');
  let result: unknown = translations;

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = (result as Record<string, unknown>)[k];
    } else {
      return key; // Return key if translation not found
    }
  }

  if (result && typeof result === 'object' && lang in result) {
    return (result as Record<Language, string>)[lang];
  }

  return key;
}

// Get all translations for a given language (useful for client-side)
export function getAllTranslations(lang: Language) {
  const flattenTranslations = (
    obj: Record<string, unknown>,
    prefix = ''
  ): Record<string, string> => {
    const result: Record<string, string> = {};

    for (const [key, value] of Object.entries(obj)) {
      const newKey = prefix ? `${prefix}.${key}` : key;

      if (value && typeof value === 'object') {
        if ('en' in value && 'es' in value) {
          result[newKey] = (value as Record<Language, string>)[lang];
        } else {
          Object.assign(result, flattenTranslations(value as Record<string, unknown>, newKey));
        }
      }
    }

    return result;
  };

  return flattenTranslations(translations);
}
