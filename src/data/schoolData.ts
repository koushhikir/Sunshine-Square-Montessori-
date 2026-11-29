export const ADMISSION_GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf9jVz9MLGPdHSnPKs_L4uMV2Bq--VvxBHoJMpS9boCz4sHVQ/viewform";

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export interface PhilosophyPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  detail: string;
  quote: string;
  quoteAuthor: string;
  highlights: string[];
  accentColor: "amber" | "sage" | "terracotta" | "forest";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: string;
  image: string;
}

export interface CurriculumStage {
  id: string;
  ageRange: string;
  stageName: string;
  shortLabel: string;
  tagline: string;
  description: string;
  keyAreas: string[];
  dailyRhythm: string[];
}

export interface MontessoriArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Indoor Montessori Classroom"
    | "Montessori Materials"
    | "Annual Sports Day"
    | "Cultural Celebrations";
  caption: string;
  imagePath: string;
}

export const SCHOOL_IMAGES = {
  logo: "/images/logo.png",
  hero: "/images/gallery/gal15.jpg",
  aboutHighlight: "/images/gallery/gal22.jpg",
  footerBanner: "/images/footer-banner.png",
  campusPreview: [
    {
      src: "/images/gallery/gal15.jpg",
      title: "Montessori Wooden Puzzles & Guides",
      category: "Montessori Materials",
    },
    {
      src: "/images/gallery/gal13.jpg",
      title: "Child-Scaled Prepared Classroom",
      category: "Indoor Montessori Classroom",
    },
    {
      src: "/images/gallery/gal16.jpg",
      title: "Early Numeracy 1–10 Sequencing",
      category: "Montessori Materials",
    },
    {
      src: "/images/gallery/gal11.jpg",
      title: "Basanta Utsav Flower Celebration",
      category: "Cultural Celebrations",
    },
  ],
};

export const SCHOOL_INFO = {
  name: "Sunshine Square Montessori",
  shortName: "Sunshine Square",
  tagline: "A child-centered, meticulously prepared preschool environment.",
  ageGroup: "1.8 to 6 years",
  ageRangeDetailed: "1.8 yrs and 6 years",
  address: "Bellagio, 369, Rajarhat, Kolkata, WB",
  phones: [
    { display: "+91 70440 69433", href: "tel:+917044069433", whatsapp: "917044069433" },
    { display: "+91 62897 18954", href: "tel:+916289718954", whatsapp: "916289718954" },
  ],
  email: "sunshinesquareinfo@gmail.com",
  hours: "Monday – Friday, 8:30 AM – 2:30 PM",
  ethosStatement:
    "The entire ethos of Sunshine Square is based on the endeavor to provide a beautiful child-centered, meticulously prepared preschool environment for children between the ages of 1.8 yrs and 6 years.",
};

export const CORE_QUOTES = [
  {
    text: "It does not matter how slowly you learn as long as you do not stop.",
    attribution: "Confucius",
    context: "Unrushed, self-paced early learning",
  },
  {
    text: "Children must be taught how to think, not what to think.",
    attribution: "Margaret Mead",
    context: "Cultivating independent curiosity",
  },
  {
    text: "Education is not the filling of a pail, but the lighting of a fire.",
    attribution: "W. B. Yeats",
    context: "Igniting a lifelong love of discovery",
  },
  {
    text: "We direct children to what amuses their minds, so that they may be better able to discover with accuracy the peculiar bent of the genius of each.",
    attribution: "Plato",
    context: "Honoring each child's natural inclination",
  },
];

export interface MegaMenuSubLink {
  label: string;
  href: string;
  description: string;
}

export interface MegaMenuItem {
  label: string;
  href: string;
  tagline: string;
  previewImage: string;
  subLinks: MegaMenuSubLink[];
}

export const MEGA_MENU_ITEMS: MegaMenuItem[] = [
  {
    label: "Home",
    href: "/",
    tagline: "Where little minds light their own fire.",
    previewImage: "/images/hero/hero-campus.jpg",
    subLinks: [
      { label: "The Montessori Philosophy", href: "/#philosophy", description: "Four timeless quotes in daily practice." },
      { label: "How Your Child Grows", href: "/#roadmap", description: "Our S-curve Montessori learning path." },
      { label: "Life at Sunshine Square", href: "/#gallery-preview", description: "Polaroid glimpses from Rajarhat." },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    tagline: "Our prepared environment, guides, and 6 reasons to choose us.",
    previewImage: "/images/about/debjani-bardhan.jpg",
    subLinks: [
      { label: "About the Montessori", href: "/about#montessori", description: "Prepared environment for ages 1.8–6." },
      { label: "The Faces Behind Us", href: "/about#faces", description: "Meet Mrs. Debjani Bardhan & Mrs. Soumita Roy." },
      { label: "Why Choose Us?", href: "/about#why-choose-us", description: "Interactive sketchbook of what sets us apart." },
    ],
  },
  {
    label: "Curriculum",
    href: "/curriculum",
    tagline: "Interactive 1.8 to 6 years ruler & five Montessori areas.",
    previewImage: "/images/gallery/gal3.jpg",
    subLinks: [
      { label: "1.8 – 6 Years Milestone Ruler", href: "/curriculum#ruler", description: "Slide along our wooden scale of growth." },
      { label: "Five Montessori Areas", href: "/curriculum#areas", description: "Practical Life, Sensorial, Language, Math & Culture." },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
    tagline: "24 candid moments from our sunlit rooms & garden.",
    previewImage: "/images/gallery/gal5.jpg",
    subLinks: [
      { label: "All Campus Photos", href: "/gallery", description: "Explore all 24 photographs." },
      { label: "Classrooms & Materials", href: "/gallery", description: "Hands-on Montessori apparatus in action." },
    ],
  },
  {
    label: "Online Registration",
    href: "/admissions",
    tagline: "A gentle, unhurried welcome for ages 1.8 to 6 years.",
    previewImage: "/images/gallery/gal2.jpg",
    subLinks: [
      { label: "3-Step Admission Roadmap", href: "/admissions#steps", description: "From enquiry to gentle settling-in." },
      { label: "Age Criteria & Documents", href: "/admissions#documents", description: "Everything needed to enroll." },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
    tagline: "Visit Bellagio, 369, Rajarhat, Kolkata, WB.",
    previewImage: "/images/gallery/gal6.jpg",
    subLinks: [
      { label: "Make an Enquiry Form", href: "/contact", description: "Send a message or enquire with our Rajarhat team." },
      { label: "Campus Map & Directions", href: "/contact#map", description: "Find us in Rajarhat, Kolkata." },
    ],
  },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      {
        label: "About the Montessori",
        href: "/about#montessori",
        description: "Our prepared environment, ethos, and founding vision in Rajarhat.",
      },
      {
        label: "The Faces Behind Us",
        href: "/about#faces",
        description: "Meet Mrs. Debjani Bardhan & Mrs. Soumita Roy.",
      },
      {
        label: "Why Choose Us?",
        href: "/about#why-choose-us",
        description: "What makes Sunshine Square a calm, purposeful beginning.",
      },
    ],
  },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact Us", href: "/contact" },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: "pace",
    number: "01",
    title: "Unrushed Mastery",
    subtitle: "Learning at the child's natural rhythm",
    summary:
      "Every child unfolds on their own timeline. Our prepared shelves invite deep concentration without the pressure of hurried bells or comparison.",
    detail:
      "In a mixed-age Montessori environment, younger children observe and absorb from older peers, while older children consolidate confidence through gentle mentorship. Guides step in only when needed, preserving the joy of self-discovery.",
    quote: "It does not matter how slowly you learn as long as you do not stop.",
    quoteAuthor: "Confucius",
    highlights: [
      "Uninterrupted morning work cycles",
      "Self-correcting tactile Montessori apparatus",
      "Individual observation notes instead of rote testing",
    ],
    accentColor: "amber",
  },
  {
    id: "thinking",
    number: "02",
    title: "Independent Thinking",
    subtitle: "How to think, never what to think",
    summary:
      "Rather than memorizing answers, children learn to question, test hypotheses with their hands, and build reasoned confidence.",
    detail:
      "From pouring water without spilling to tracing sandpaper letters and building geometric solids, every activity bridges concrete sensation with abstract thought. Mistakes become natural feedback rather than moments of discouragement.",
    quote: "Children must be taught how to think, not what to think.",
    quoteAuthor: "Margaret Mead",
    highlights: [
      "Hands-on sensorial and mathematical exploration",
      "Freedom of choice within clear, respectful boundaries",
      "Language-rich conversations that honor a child's voice",
    ],
    accentColor: "forest",
  },
  {
    id: "curiosity",
    number: "03",
    title: "Sparking the Fire",
    subtitle: "Wonder as the true engine of education",
    summary:
      "We do not treat young minds as empty vessels to fill. We curate an inviting space that awakens curiosity and sustained delight.",
    detail:
      "Sunlit rooms, natural wooden materials, botany corners, and cultural storytelling invite children to reach out and explore. When a child's interest is genuinely lit, focus and discipline follow naturally.",
    quote: "Education is not the filling of a pail, but the lighting of a fire.",
    quoteAuthor: "W. B. Yeats",
    highlights: [
      "Natural light, warm wood, and child-height shelving",
      "Daily engagement with nature, art, and music",
      "Joyful, calm classroom atmosphere",
    ],
    accentColor: "terracotta",
  },
  {
    id: "genius",
    number: "04",
    title: "Each Child's Bent",
    subtitle: "Recognizing unique gifts early",
    summary:
      "By observing what naturally captivates each child, our guides help them discover their distinct strengths, temperament, and voice.",
    detail:
      "Some children gravitate toward rhythmic patterns and numbers; others lose themselves in storytelling, practical care of plants, or intricate block architecture. We notice these inclinations with care and offer the next right invitation.",
    quote:
      "We direct children to what amuses their minds, so that they may be better able to discover with accuracy the peculiar bent of the genius of each.",
    quoteAuthor: "Plato",
    highlights: [
      "Tailored presentations based on readiness and interest",
      "Balanced focus on social, emotional, and cognitive growth",
      "Close partnership with parents through regular updates",
    ],
    accentColor: "sage",
  },
];

export const ETHOS_PILLARS = [
  {
    title: "Prepared Environment",
    description:
      "Child-scaled wooden shelves, natural light, and purposeful Montessori materials arranged from simple to complex.",
  },
  {
    title: "Child-Led Discovery",
    description:
      "Children choose activities aligned with their developmental readiness, cultivating deep focus and quiet confidence.",
  },
  {
    title: "Joyful Foundations",
    description:
      "Warmth, grace, and courtesy woven into every morning for children between 1.8 yrs and 6 years.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "debjani-bardhan",
    name: "Mrs. Debjani Bardhan",
    role: "Co-Founder & Montessori Directress",
    bio: "Guided by a deep respect for early childhood, Mrs. Debjani Bardhan shapes the prepared environment at Sunshine Square—ensuring every child ages 1.8 to 6 years feels seen, unhurried, and inspired to explore.",
    focus: "Montessori Pedagogy, Prepared Environment & Child Observation",
    image: "/images/about/debjani-bardhan.jpg",
  },
  {
    id: "soumita-roy",
    name: "Mrs. Soumita Roy",
    role: "Co-Founder & Early Years Lead",
    bio: "With warmth and attentive care, Mrs. Soumita Roy nurtures the daily rhythm of our classrooms—supporting gentle transitions from home to school, language richness, and joyful social confidence.",
    focus: "Early Years Care, Sensorial Discovery & Parent Partnership",
    image: "/images/about/soumita-roy.jpg",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Individualized Pacing",
    description:
      "We respect each child's natural timeline—never rushing milestones or forcing one-size-fits-all worksheets.",
  },
  {
    title: "Safe Rajarhat Campus",
    description:
      "Located at Bellagio, 369, Rajarhat, offering a calm, hygienic, and thoughtfully secured neighborhood environment.",
  },
  {
    title: "Hands-On Montessori Materials",
    description:
      "Authentic tactile apparatus across Practical Life, Sensorial, Language, Mathematics, and Cultural Studies.",
  },
  {
    title: "Nurturing Educators",
    description:
      "Warm, attentive guides who observe closely and offer gentle encouragement when a child is ready for the next step.",
  },
  {
    title: "Mixed-Age Community",
    description:
      "Children ages 1.8 to 6 years learn collaboratively, fostering empathy, grace, courtesy, and natural leadership.",
  },
  {
    title: "Open Parent Partnership",
    description:
      "Transparent communication and regular updates so home and school work together seamlessly.",
  },
];

export const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: "toddler",
    ageRange: "1.8 – 3 Years",
    shortLabel: "Early Foundation & Practical Life",
    stageName: "Early Foundation & Practical Life",
    tagline: "Building trust, sensory awareness, and joyful autonomy.",
    description:
      "For our youngest learners stepping into a group setting for the first time, every routine is calm and unhurried. Children practice pouring, spooning, dressing frames, naming the world around them, and moving with coordination.",
    keyAreas: [
      "Gross & fine motor coordination",
      "Early vocabulary, songs & storytelling",
      "Self-care & practical independence",
      "Gentle social grace and turn-taking",
    ],
    dailyRhythm: [
      "Warm welcome & settling-in circle",
      "Practical Life & sensory exploration",
      "Snack, outdoor garden movement & stories",
    ],
  },
  {
    id: "sensorial",
    ageRange: "3 – 4.5 Years",
    shortLabel: "Sensorial & Language Discovery",
    stageName: "Sensorial & Language Discovery",
    tagline: "Refining the senses and awakening symbol & sound.",
    description:
      "As curiosity deepens, children engage with classic Montessori sensorial materials—pink tower, brown stair, color tablets—building the mental order that naturally precedes phonetic reading and early numeracy.",
    keyAreas: [
      "Sensorial discrimination & classification",
      "Sandpaper letters & phonetic awareness",
      "Number rods, spindle boxes & early quantity",
      "Care of plants, classroom & community",
    ],
    dailyRhythm: [
      "Uninterrupted morning Montessori work cycle",
      "Small-group phonetic & storytelling sessions",
      "Botany, music, art & outdoor play",
    ],
  },
  {
    id: "readiness",
    ageRange: "4.5 – 6 Years",
    shortLabel: "Mathematics, Culture & Primary Readiness",
    stageName: "Mathematics, Culture & Primary Readiness",
    tagline: "Connecting concrete mastery to abstract fluency.",
    description:
      "Older children become confident leaders in the classroom. They compose words with the movable alphabet, explore the decimal system with golden beads, and investigate continents, flora, and fauna.",
    keyAreas: [
      "Fluent phonetic reading & creative writing",
      "Decimal system & four operations with beads",
      "World geography, botany & cultural studies",
      "Collaborative projects & primary school readiness",
    ],
    dailyRhythm: [
      "Extended concentration & peer mentorship",
      "Golden bead math & movable alphabet work",
      "Cultural geography, science & expressive arts",
    ],
  },
];

export const MONTESSORI_AREAS: MontessoriArea[] = [
  {
    id: "practical-life",
    title: "Practical Life",
    subtitle: "Coordination, concentration & care",
    description:
      "Everyday purposeful tasks—pouring, spooning, buttoning, folding, and tending plants—strengthen fine motor control, focus, and quiet self-confidence.",
    activities: ["Dry & wet pouring", "Dressing frames", "Care of environment", "Grace & courtesy"],
  },
  {
    id: "sensorial",
    title: "Sensorial",
    subtitle: "Refining perception & order",
    description:
      "Precision wooden materials isolate one quality at a time—size, weight, texture, pitch, or hue—helping children organize impressions of the physical world.",
    activities: ["Pink Tower & Brown Stair", "Color tablets", "Sound cylinders", "Geometric solids"],
  },
  {
    id: "language",
    title: "Language",
    subtitle: "From spoken wonder to expressive literacy",
    description:
      "Rich conversation, storytelling, phonetic sound games, sandpaper letters, and the movable alphabet make reading and writing a natural, joyful discovery.",
    activities: ["Phonetic sound games", "Sandpaper letters", "Movable alphabet", "Storytelling circles"],
  },
  {
    id: "mathematics",
    title: "Mathematics",
    subtitle: "Concrete understanding before abstraction",
    description:
      "Children hold quantity in their hands before ever seeing a worksheet—experiencing units, tens, hundreds, and thousands through tactile beads and rods.",
    activities: ["Number rods", "Spindle boxes", "Golden bead decimal system", "Teen & ten boards"],
  },
  {
    id: "culture",
    title: "Culture, Art & Nature",
    subtitle: "Belonging to a wider world",
    description:
      "Puzzle maps, botany cabinets, music, clay, and seasonal celebrations nurture empathy, curiosity about nature, and respect for diverse cultures.",
    activities: ["Continent puzzle maps", "Botany & life cycles", "Watercolors & clay", "Music & rhythm"],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "gal15", title: "Montessori Wooden Puzzles & Guides", category: "Montessori Materials", caption: "Children working with wooden peg puzzles, geometric solids, and guides.", imagePath: "/images/gallery/gal15.jpg" },
  { id: "gal13", title: "Prepared Classroom & Child-Scaled Shelves", category: "Indoor Montessori Classroom", caption: "Chalkboards, low shelves, and child-sized tables ready for morning work.", imagePath: "/images/gallery/gal13.jpg" },
  { id: "gal16", title: "Early Numeracy 1–10 Sequencing", category: "Montessori Materials", caption: "Sequencing number cards 1 to 10 at the red Montessori table.", imagePath: "/images/gallery/gal16.jpg" },
  { id: "gal22", title: "Morning Circle on Color Wheel Mat", category: "Indoor Montessori Classroom", caption: "Children seated in a circle with guides and abacus shelves behind.", imagePath: "/images/gallery/gal22.jpg" },
  { id: "gal20", title: "Market Place Practical Life Role-Play", category: "Montessori Materials", caption: "Practicing counting, weighing, and social courtesy at Market Place.", imagePath: "/images/gallery/gal20.jpg" },
  { id: "gal2", title: "Indoor Activity & Play Room", category: "Indoor Montessori Classroom", caption: "Bright indoor movement studio with playhouse, slide, and crawl tunnel.", imagePath: "/images/gallery/gal2.jpg" },
  { id: "gal14", title: "Soft Seating & Indoor Discovery", category: "Indoor Montessori Classroom", caption: "Inviting play structures and colorful soft cubes for gross motor play.", imagePath: "/images/gallery/gal14.jpg" },
  { id: "gal19", title: "Classroom & Play Studio Overview", category: "Indoor Montessori Classroom", caption: "Dual view of our prepared learning shelves and indoor activity zone.", imagePath: "/images/gallery/gal19.jpg" },
  { id: "gal11", title: "Basanta Utsav Flower Holi", category: "Cultural Celebrations", caption: "Children celebrating spring with joyful marigold flower petals.", imagePath: "/images/gallery/gal11.jpg" },
  { id: "gal1", title: "Durga Puja Festive Dress-Up", category: "Cultural Celebrations", caption: "Young learners dressed in traditional attire for festive storytelling.", imagePath: "/images/gallery/gal1.jpg" },
  { id: "gal21", title: "Janmashtami Peacock Headband Circle", category: "Cultural Celebrations", caption: "Children seated on the alphabet mat wearing handmade headbands.", imagePath: "/images/gallery/gal21.jpg" },
  { id: "gal17", title: "Jungle & Nature Costume Day", category: "Cultural Celebrations", caption: "Creative animal and nature headpieces celebrating wildlife.", imagePath: "/images/gallery/gal17.jpg" },
  { id: "gal8", title: "Annual Day Stage Presentation", category: "Cultural Celebrations", caption: "Children performing confidently on stage at Annual Day.", imagePath: "/images/gallery/gal8.jpg" },
  { id: "gal9", title: "Starlight Stage Dance", category: "Cultural Celebrations", caption: "Musical movement with star wands during Annual Day.", imagePath: "/images/gallery/gal9.jpg" },
  { id: "gal10", title: "Annual Day Dance Ensemble", category: "Cultural Celebrations", caption: "Joyful group choreography on the Annual Day stage.", imagePath: "/images/gallery/gal10.jpg" },
  { id: "gal23", title: "Teachers' Day Chalkboard Keepsake", category: "Cultural Celebrations", caption: "Handcrafted 'Teachers Are Angels!' keepsake from our families.", imagePath: "/images/gallery/gal23.jpg" },
  { id: "gal3", title: "Annual Sports Day Track Start", category: "Annual Sports Day", caption: "Young runners lining up under the Sunshine Square Sports banner.", imagePath: "/images/gallery/gal3.jpg" },
  { id: "gal4", title: "Sprint Race with Guides", category: "Annual Sports Day", caption: "Children sprinting across the field toward encouraging teachers.", imagePath: "/images/gallery/gal4.jpg" },
  { id: "gal5", title: "Sunflower March Past", category: "Annual Sports Day", caption: "Marching together with handmade sunflower props.", imagePath: "/images/gallery/gal5.jpg" },
  { id: "gal6", title: "Sports Day Medal Ceremony", category: "Annual Sports Day", caption: "Celebrating effort and sportsmanship on the podium.", imagePath: "/images/gallery/gal6.jpg" },
  { id: "gal7", title: "Colorful Umbrella Drill Display", category: "Annual Sports Day", caption: "Coordinated outdoor drill with decorated umbrellas.", imagePath: "/images/gallery/gal7.jpg" },
  { id: "gal18", title: "Pom-Pom Cheer & Warm-Up", category: "Annual Sports Day", caption: "Energetic warm-up routine on the sports lawn.", imagePath: "/images/gallery/gal18.jpg" },
  { id: "gal12", title: "Outdoor Lawn & Learning Mats", category: "Annual Sports Day", caption: "Outdoor play on giant alphabet and solar system floor mats.", imagePath: "/images/gallery/gal12.jpg" },
  { id: "gal24", title: "Sunshine Square Teaching Team", category: "Indoor Montessori Classroom", caption: "Our dedicated educators gathered together at the Rajarhat campus.", imagePath: "/images/gallery/gal24.jpg" },
];

export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Online Registration",
    description:
      "Complete our brief Google Form with your child's details (ages 1.8 to 6 years) and preferred joining term.",
  },
  {
    step: "02",
    title: "Campus Visit & Meeting",
    description:
      "Tour our prepared environment at Bellagio, 369, Rajarhat and meet Mrs. Debjani Bardhan and Mrs. Soumita Roy.",
  },
  {
    step: "03",
    title: "Enrollment & Settling-In",
    description:
      "Submit your documents and begin a gentle, parent-supported settling-in rhythm tailored to your child.",
  },
];

export interface ParentReview {
  name: string;
  context: string;
  quote: string;
}

export const PARENT_REVIEWS: ParentReview[] = [
  {
    name: "Tanya Sarkar",
    context: "Parent · Rajarhat",
    quote:
      "A warm, calm preschool where my child genuinely looks forward to every morning. The teachers are patient, observant, and deeply caring.",
  },
  {
    name: "Abhilasha Jha",
    context: "Parent · Google Review",
    quote:
      "Authentic Montessori environment with thoughtful hands-on materials. We noticed wonderful growth in independence and confidence.",
  },
  {
    name: "sushanta sinha",
    context: "Parent · Google Review",
    quote:
      "Clean, safe campus in Rajarhat with a low student-teacher ratio. The guides give individual attention to every child.",
  },
  {
    name: "Moutusi Das",
    context: "Parent · Google Review",
    quote:
      "No rote pressure—children learn through joy and curiosity. Best early-years foundation we could have asked for.",
  },
  {
    name: "Malabika Sen",
    context: "Parent · Google Review",
    quote:
      "Mrs. Debjani and Mrs. Soumita lead with such warmth. My daughter's vocabulary, manners, and curiosity blossomed here.",
  },
  {
    name: "kuheli samanta",
    context: "Parent · Google Review",
    quote:
      "A nurturing second home for little ones. Every festival, sports day, and classroom activity is organized with genuine love.",
  },
  {
    name: "Briti Banerjee",
    context: "Parent · Google Review",
    quote:
      "Meticulously prepared classrooms and very supportive educators. My son became so self-reliant with his daily routines.",
  },
  {
    name: "Damini Ubana",
    context: "Parent · Google Review",
    quote:
      "Transparent communication with parents and a peaceful, happy atmosphere. Truly child-centered in every sense.",
  },
  {
    name: "madhuparna pramanik",
    context: "Parent · Google Review",
    quote:
      "The transition from home to school was completely seamless. My child feels safe, respected, and excited to explore.",
  },
  {
    name: "Priyanka Dev",
    context: "Parent · Google Review",
    quote:
      "Thoughtful Montessori approach that respects each child's own pace. Strongly recommend Sunshine Square to Rajarhat families.",
  },
  {
    name: "Chaiti Mukherjee",
    context: "Parent · Google Review",
    quote:
      "Wonderful balance of Practical Life, early numeracy, stories, and outdoor play. A truly special preschool.",
  },
];

export const REQUIRED_DOCUMENTS = [
  "Immunisation record card",
  "Photocopy of birth certificates",
  "4 photographs of the child",
  "1 photograph of both the parents",
];
