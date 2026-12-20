import type {
  ComparisonRow,
  CurriculumStrand,
  FAQItem,
  FacilitySpace,
  HomePageContent,
  LeadershipMember,
  LearningPillar,
  Programme,
  SessionSlot,
  SiteSettings,
  StudioEvent,
  UpdatePost,
  VerifiedTestimonial,
} from "@/types/content";

export const STUDIO_FULL_ADDRESS =
  "Mahavir C society, Road Opposite Ambika Dairy, Near Ranjitsinhji Niradhar Ashram, Behind the Saru Section road, Jamnagar.";

export const STUDIO_MAPS_URL =
  "https://www.google.com/maps/place/WonderSprout:+The+Learning+Studio+for+Toddlers/@22.4795751,70.0510004,17z/data=!3m1!4b1!4m6!3m5!1s0x39576bb5de9c9c7f:0xf8a1108d3276507e!8m2!3d22.4795751!4d70.0510004!16s%2Fg%2F11p2wzst8g";

export const seedSiteSettings: SiteSettings = {
  brandName: "WonderSprout",
  studioDescriptor: "Learning Studio for Toddlers",
  showRegisteredSymbol: false,
  positioningLine: "Finnish & Nordic inspired learning; Montessori-based approach",
  ageRangeLabel: "18 months to 6 years",
  tagline: "Where little minds nurture curiosity through self-exploration",
  secondaryTagline: "Little Learners. Big Possibilities!",
  primaryCtaLabel: "Enquire Now",
  secondaryCtaLabel: "Explore Programmes",
  locationCity: "Jamnagar",
  locationState: "Gujarat, India",
  addressDraft: STUDIO_FULL_ADDRESS,
  addressConfirmed: true,
  mapsUrl: STUDIO_MAPS_URL,
  phone: null,
  whatsappNumber: null,
  email: null,
  businessHoursNote:
    "Five daily 2-hour Play Time Sessions between 7:30 AM and 8:00 PM IST.",
  admissionsStatusNote:
    "Enquiries are open for children aged 18 months to 6 years. Reach out below to arrange a studio visit or discuss your child's programme.",
  socialLinks: [],
  copyrightOwner: "WonderSprout — Learning Studio for Toddlers",
};

export const seedHomePage: HomePageContent = {
  heroHeadline: "A joyful beginning for curious little minds.",
  heroSupportingLine:
    "A Finnish & Nordic inspired, Montessori-based learning studio where children aged 18 months to 6 years explore, move, create, think, connect and grow through play.",
  heroBadge: "Jamnagar, Gujarat • 18 months to 6 years",
  heroImageUrl: "/images/spaces/covered-porch-play.webp",
  heroMobileImageUrl: "/images/spaces/covered-porch-play-mobile.webp",
  heroImageAlt:
    "Sunlit covered active-play porch with wooden climbing structure, Montessori shelving, natural light louvers and soft play flooring",
  heroVisualisationCaption: "",
  trustItems: [
    {
      label: "Age Group",
      detail: "18 months to 6 years across 5 developmental bands",
    },
    {
      label: "Location",
      detail: STUDIO_FULL_ADDRESS,
    },
    {
      label: "Learning Approach",
      detail: "Finnish & Nordic inspired, Montessori-based & play-led",
    },
    {
      label: "Parent Partnership",
      detail: "Home-school synergy & dedicated parent workshops",
    },
  ],
  wayTitle: "Play is Learning. Learning is a Journey.",
  wayLead:
    "At WonderSprout, children choose, explore ideas, create, think, connect and learn together at a respectful, unhurried pace.",
  wayBody:
    "Rooted in Finnish & Nordic inspiration and a Montessori-based prepared environment, our studio invites young learners to follow their natural curiosity through real-life experiences, tactile materials, joyful movement and caring social connection.",
  whyChooseItems: [
    {
      title: "Play as the Foundation",
      description:
        "Child-led, inquiry-based and joy-filled learning designed to nurture curiosity and growing confidence.",
      accent: "sunshine",
    },
    {
      title: "Connect with Nature",
      description:
        "Everyday experiences connected with the natural world to foster awareness, care and responsibility.",
      accent: "leaf",
    },
    {
      title: "Nurture Well-being",
      description:
        "A calm, inclusive and emotionally supportive environment built so every child feels valued and belonging.",
      accent: "plum",
    },
    {
      title: "Develop Life Skills",
      description:
        "Encouraging practical independence, everyday problem-solving, collaboration and gentle resilience.",
      accent: "sky",
    },
    {
      title: "Build Strong Foundations",
      description:
        "Language, numeracy, creativity and thoughtful reasoning woven naturally into meaningful hands-on play.",
      accent: "forest",
    },
  ],
  parentPartnershipTitle: "Growing Together with Families",
  parentPartnershipSummary:
    "Early learning flourishes when home and studio work in thoughtful harmony. WonderSprout partners with parents through regular communication, our 360-degree observation practice, and focused parent workshops on early childhood development.",
  parentWorkshopCadenceNote:
    "Parent workshops are hosted on every 2nd and 4th Saturday to share early childhood insights and practical home-studio continuity.",
  seo: {
    title: "WonderSprout — Learning Studio for Toddlers | Jamnagar, Gujarat",
    description:
      "A Finnish & Nordic inspired, Montessori-based learning studio in Jamnagar for children aged 18 months to 6 years. Explore our six learning pillars, programmes and play time sessions.",
  },
};

export const seedLeadershipTeam: LeadershipMember[] = [
  {
    id: "leader-ruma-mazumdar",
    name: "Ruma Mazumdar",
    role: "Founder & Academic Director | WonderSprout",
    bio: "With over 26 years of experience in K–12 education, academic leadership and curriculum development, she brings a deep understanding of how children learn, grow and develop. Driven by the belief that the best learning happens when children are free to explore within a thoughtfully structured environment, she conceptualised WonderSprout as a Finnish and Nordic-inspired Learning Studio for Toddlers. Her vision goes beyond conventional early childhood education. At WonderSprout, Structured Free Play is at the heart of the learning experience – thoughtfully curated opportunities that allow children to explore, experiment, create, question, collaborate and discover at their own pace. Through six interconnected learning pillars – Explore, Move, Create, Think, Connect and Include – she aims to nurture curiosity, creativity, critical thinking, communication, collaboration, confidence, independence and adaptability. Her aspiration is to lay strong foundations for future-ready learners by making childhood meaningful, joyful and rich in discovery – where children are not simply prepared for school, but empowered for life.",
    imageUrl: "/images/team/ruma-mazumdar-portrait.webp",
    imageAlt: "Portrait of Ruma Mazumdar, Founder and Academic Director of WonderSprout",
  },
  {
    id: "leader-prashant-nerkar",
    name: "Prashant Nerkar",
    role: "Founder & Business Head",
    bio: "An accomplished entrepreneur with over 16 years of experience in business development, enterprise management and strategic operations, he has been successfully pursuing diverse business ventures since 2010. Holding a Diploma in Pharmacy (D.Pharm), he has established a strong professional presence across multiple sectors. He operates Earth Movers, a government contracting firm, with experience in project execution, operational management and business development. He also owns and manages a pharmacy, bringing valuable experience in the pharmaceutical and healthcare sector. As the Founder & Business Head of WonderSprout – The Learning Studio for Toddlers, he spearheads the business vision, strategic planning, infrastructure development, financial management, operational efficiency and brand development. He plays a pivotal role in translating the concept of WonderSprout into a sustainable and growth-oriented educational enterprise, inspired by Finnish and Nordic approaches to early childhood learning. With a practical understanding of business dynamics, a forward-looking mindset and a passion for entrepreneurship, he aims to build ventures that create meaningful value, foster innovation and offer long-term growth opportunities.",
    imageUrl: "/images/team/prashant-nerkar-portrait.webp",
    imageAlt: "Portrait of Prashant Nerkar, Founder and Business Head of WonderSprout",
  },
];

export const seedSharedVision =
  "More Than Early Learning – A Joyful Foundation for a Confident, Curious and Future-Ready Life.";

export const seedVision =
  "To nurture joyful, confident and compassionate young learners who discover the world with curiosity, embrace diversity and grow into thoughtful, capable and future-ready individuals.";

export const seedMissionThemes = [
  {
    id: "child-behaviour",
    title: "Child Behaviour & Emotional Well-being",
    description:
      "Understand, guide and nurture positive behaviour with warmth and respect, supporting each child’s holistic emotional growth and sense of security.",
  },
  {
    id: "observation-system",
    title: "360-Degree Observation Practice",
    description:
      "Observe, document and thoughtfully support each child’s everyday developmental journey so educators can adapt materials and share meaningful insights privately with families.",
  },
  {
    id: "future-ready-skills",
    title: "Future-Ready Skill Programme",
    description:
      "Cultivate adaptability, communication, curiosity, self-care and practical life habits that serve children gracefully in a changing world.",
  },
  {
    id: "parent-workshops",
    title: "Parent Workshops & Synergy",
    description:
      "Partner closely with mothers, fathers and caregivers through focused workshops on early childhood development, everyday parenting insights and home-studio continuity.",
  },
];

export const seedLearningPillars: LearningPillar[] = [
  {
    id: "pillar-explore",
    slug: "explore",
    name: "Explore",
    shortLabel: "Discover • Investigate • Inquire",
    description:
      "Hands-on experiences with nature, sensory materials and real-life situations that spark curiosity, observation and a lasting love for discovery.",
    inPractice:
      "Natural objects, outdoor sand-and-water tables, magnifiers and open-ended tactile trays invite children to wonder why and investigate at their own rhythm.",
    iconKey: "explore",
    accentToken: "leaf",
    order: 1,
  },
  {
    id: "pillar-move",
    slug: "move",
    name: "Move",
    shortLabel: "Build • Balance • Grow",
    description:
      "Purposeful movement that supports gross and fine motor development, balance, coordination, body awareness and overall physical well-being.",
    inPractice:
      "Indoor wooden climbing gyms, stepping paths, tactile wall play and delicate pouring/grasping activities help children build bodily confidence safely.",
    iconKey: "move",
    accentToken: "sky",
    order: 2,
  },
  {
    id: "pillar-create",
    slug: "create",
    name: "Create",
    shortLabel: "Imagine • Express • Innovate",
    description:
      "Open-ended experiences in art, music, storytelling, pretend play and loose parts that encourage imagination, self-expression and creative thinking.",
    inPractice:
      "Role-play corners like the repair garage and fresh market alongside expressive art tools give children room to invent stories and test ideas.",
    iconKey: "create",
    accentToken: "plum",
    order: 3,
  },
  {
    id: "pillar-think",
    slug: "think",
    name: "Think",
    shortLabel: "Reason • Solve • Make Connections",
    description:
      "Everyday challenges and inquiry-based activities that nurture critical thinking, early problem-solving, classification and a curious growth mindset.",
    inPractice:
      "Children sort, construct, build structures, predict what fits and talk through solutions with calm educator guidance rather than hurried answers.",
    iconKey: "think",
    accentToken: "sunshine",
    order: 4,
  },
  {
    id: "pillar-connect",
    slug: "connect",
    name: "Connect",
    shortLabel: "Belong • Collaborate • Care",
    description:
      "A warm social environment where children practise empathy, turn-taking, gentle communication and joyful collaboration with peers and educators.",
    inPractice:
      "Small-group circles, shared imaginative play and respectful conflict guidance help young children feel seen, heard and connected.",
    iconKey: "connect",
    accentToken: "forest",
    order: 5,
  },
  {
    id: "pillar-include",
    slug: "include",
    name: "Include",
    shortLabel: "Value • Respect • Support",
    description:
      "An intentionally welcoming studio community that respects diversity, honours individual developmental pacing and supports every child to feel valued.",
    inPractice:
      "Child-height spaces, calm sensory options and responsive educator observation ensure learners engage comfortably in ways that honour who they are.",
    iconKey: "include",
    accentToken: "rose",
    order: 6,
  },
];

export const seedCurriculumStrands: CurriculumStrand[] = [
  {
    id: "strand-language",
    slug: "language-development",
    name: "Language Development",
    descriptor: "Listen • Speak • Read • Write",
    summary:
      "A rich, warm language environment that nurtures vocabulary, phonemic awareness, early reading interest and expressive communication through stories, conversations, rhymes and real-life experiences.",
    activities: [
      "Interactive picture books and unhurried circle storytelling",
      "Rhythmic rhymes, songs and conversational listening games",
      "Sandpaper/tactile letter exploration and pre-writing mark making",
      "Everyday vocabulary anchored in objects, nature and pretend play",
    ],
    ageApplicability: "Scaffolded across all five programmes (18 months to 6 years)",
    iconKey: "language",
    order: 1,
  },
  {
    id: "strand-numeracy",
    slug: "numeracy-development",
    name: "Numeracy Development",
    descriptor: "Explore • Count • Compare • Solve",
    summary:
      "Playful, concrete experiences that cultivate number sense, pattern recognition, measurement, sorting and early logical reasoning before abstract paper drills.",
    activities: [
      "Hands-on sorting, matching and classifying natural loose parts",
      "Counting through music, movement, blocks and pretend market play",
      "Comparing height, weight and volume in sensory and sand-water corners",
      "Patterning and shape puzzles supporting spatial reasoning",
    ],
    ageApplicability: "Scaffolded across all five programmes (18 months to 6 years)",
    iconKey: "numeracy",
    order: 2,
  },
];

export const seedComparisonRows: ComparisonRow[] = [
  {
    aspect: "Learning Style",
    traditional: "Teacher-led, uniform instruction for all learners at the same pace.",
    montessori: "Child-led, personal learning pathways respecting individual readiness.",
  },
  {
    aspect: "Curriculum",
    traditional: "Fixed and standardised across rigid worksheets and topics.",
    montessori: "Dynamic, interest-based and evolving around real-world curiosity.",
  },
  {
    aspect: "Environment",
    traditional: "Structured seating and passive desk-centred classroom flow.",
    montessori: "Prepared, child-height spaces inviting hands-on exploration and choice.",
  },
  {
    aspect: "Skill Development",
    traditional: "Narrow emphasis on early academic memorisation.",
    montessori:
      "Holistic growth supporting social, emotional, physical, creative and foundational skills.",
  },
  {
    aspect: "Observation & Feedback",
    traditional: "Periodic testing and comparative grading.",
    montessori:
      "Continuous educator observation, thoughtful documentation and family dialogue.",
  },
];

export const seedProgrammes: Programme[] = [
  {
    id: "prog-toddlers",
    slug: "toddlers",
    name: "Toddlers",
    ageLabel: "18 months – 2 years",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    shortPromise:
      "A gentle, unhurried first studio experience built around sensory wonder, warm routines and secure bonding.",
    summary:
      "Designed especially for children stepping into their earliest group environment, our Toddlers programme prioritises calm settling-in, tactile discovery, joyful movement and warm responsive care.",
    typicalSessionExperiences: [
      "Gentle arrival rituals and unhurried settling-in with parent partnership",
      "Tactile sensory trays, soft textures and real-world practical-life play",
      "Supported gross-motor balance and safe indoor climbing exploration",
      "Songs, fingerplays, board books and everyday conversational warmth",
    ],
    skillsSupported: [
      "Emotional trust and comfort in a new studio environment",
      "Early sensory awareness and hand-eye coordination",
      "First words, listening cues and social familiarity alongside peers",
      "Emerging independence in everyday self-care routines",
    ],
    practicalNotes: [
      "We guide the earliest days at your child's comfort pace with close parent partnership.",
      "Parents may choose from flexible two-hour Play Time Sessions across morning and afternoon slots.",
    ],
    confirmationStatus: "confirmed",
    confirmationNote:
      "Activities are lovingly tailored to each child's comfort and emerging curiosity.",
    featuredPillars: ["Explore", "Move", "Connect"],
    curriculumFocus: ["Early receptive language, songs & naming", "Sensory sorting & object permanence"],
    suggestedSessionLabels: ["7:30 AM - 9:30 AM", "9:30 AM - 11:30 AM", "4:00 PM - 6:00 PM"],
    spaceSlug: "sensory-room",
    imageUrl: "/images/spaces/sensory-room-render-01.webp",
    mobileImageUrl: "/images/spaces/sensory-room-render-01-mobile.webp",
    imageAlt:
      "WonderSprout Sensory Room with low wooden activity tables, tactile wall panels and sunlit greenery",
    imageType: "design-render",
    faqs: [
      {
        question: "How does an 18-month-old settle into the Toddlers programme?",
        answer:
          "We approach the earliest weeks gently and in close partnership with parents so your toddler builds comfort, familiarity and trust at an unhurried pace.",
      },
      {
        question: "Do toddlers need to be toilet-trained before joining?",
        answer:
          "Not at all — toddler readiness varies naturally. Speak with our team during your visit regarding comfort routines and what to pack in your child’s bag.",
      },
    ],
    order: 1,
    seo: {
      title: "Toddlers Programme (18m–2y) | WonderSprout Jamnagar",
      description:
        "Gentle, sensory-rich, play-led early learning for toddlers aged 18 months to 2 years in Jamnagar. Finnish & Nordic inspired, Montessori-based studio.",
    },
  },
  {
    id: "prog-play-group",
    slug: "play-group",
    name: "Play Group",
    ageLabel: "2 – 3 years",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    shortPromise:
      "Choice-led play, vibrant language growth and joyful peer discovery in a calm prepared environment.",
    summary:
      "At two to three years, curiosity bursts outward. Our Play Group invites children to make simple choices, build balance and coordination, explore open-ended materials and discover the joy of playing alongside friends.",
    typicalSessionExperiences: [
      "Open choice across sensory, practical-life and creative play stations",
      "Gross-motor confidence on climbing arches, tunnels and balance paths",
      "Shared story circles, rhymes and conversational language play",
      "Early sorting, pouring, scooping and imaginative pretend scenarios",
    ],
    skillsSupported: [
      "Growing vocabulary and expressive communication",
      "Turn-taking, parallel-to-cooperative play and emotional expression",
      "Fine-motor control and whole-body spatial coordination",
      "Natural curiosity through tactile inquiry",
    ],
    practicalNotes: [
      "Parents are warmly invited to visit the studio and select a two-hour Play Time Session that fits your child's daily rhythm.",
    ],
    confirmationStatus: "confirmed",
    confirmationNote:
      "Guided choice and open-ended materials invite natural joyful engagement throughout every session.",
    featuredPillars: ["Explore", "Move", "Create", "Connect"],
    curriculumFocus: ["Vocabulary, rhymes & story conversation", "Matching, sorting & early counting"],
    suggestedSessionLabels: ["9:30 AM - 11:30 AM", "11:30 AM - 1:30 PM", "4:00 PM - 6:00 PM"],
    spaceSlug: "covered-porch",
    imageUrl: "/images/spaces/covered-porch-play.webp",
    mobileImageUrl: "/images/spaces/covered-porch-play-mobile.webp",
    imageAlt:
      "Covered active-play porch showing wooden climbing gym, colourful storage cubbies and soft activity floor",
    imageType: "design-render",
    faqs: [
      {
        question: "What does a typical Play Group session feel like?",
        answer:
          "Children experience a warm rhythm of free choice with hands-on materials, active movement, creative expression, songs and calm reflection — never rushed or rigid.",
      },
      {
        question: "Can parents choose morning or evening Play Time Sessions?",
        answer:
          "Yes — we offer five two-hour Play Time Sessions across morning, afternoon and evening windows. Enquire below to check availability for your child's age band.",
      },
    ],
    order: 2,
    seo: {
      title: "Play Group Programme (2–3 Years) | WonderSprout Jamnagar",
      description:
        "Choice-led, Montessori-based Play Group for 2 to 3 year olds in Jamnagar focusing on movement, language, sensory discovery and joyful social connection.",
    },
  },
  {
    id: "prog-pre-nursery",
    slug: "pre-nursery",
    name: "Pre-Nursery",
    ageLabel: "3 – 4 years",
    minAgeMonths: 36,
    maxAgeMonths: 48,
    shortPromise:
      "Growing independence, expressive storytelling and collaborative routines anchored in purposeful play.",
    summary:
      "Pre-Nursery supports three-to-four-year-olds as their imagination, social awareness and independence deepen. Children engage in longer creative projects, playful numeracy and collaborative studio routines.",
    typicalSessionExperiences: [
      "Collaborative pretend-play scenarios (market, workshop, storytelling)",
      "Hands-on early numeracy with blocks, patterns and measuring tools",
      "Phonemic play, rhyming games and pre-writing tactile tracing",
      "Nature observation, expressive art and group circle reflections",
    ],
    skillsSupported: [
      "Confident self-help habits and purposeful task focus",
      "Expressive speaking, listening comprehension and story sequencing",
      "Early number sense, comparison and pattern recognition",
      "Empathy, sharing responsibility and cooperative problem-solving",
    ],
    practicalNotes: [
      "Ongoing educator observation supports natural sharing of milestones and joyful progress with families.",
    ],
    confirmationStatus: "confirmed",
    confirmationNote:
      "Structured free play blends creative storytelling, tactile numeracy and collaborative group routines.",
    featuredPillars: ["Create", "Think", "Connect", "Include"],
    curriculumFocus: [
      "Phonemic awareness & expressive storytelling",
      "Patterning, counting & concrete problem-solving",
    ],
    suggestedSessionLabels: ["9:30 AM - 11:30 AM", "11:30 AM - 1:30 PM", "4:00 PM - 6:00 PM"],
    spaceSlug: "pretend-play",
    imageUrl: "/images/spaces/pretend-play-render-01.webp",
    imageAlt:
      "WonderSprout Pretend Play room featuring child-height repair garage and fresh market booths",
    imageType: "design-render",
    faqs: [
      {
        question: "Does Pre-Nursery include formal writing homework?",
        answer:
          "At ages 3–4, we build hand strength, fine-motor control, phonemic joy and mark-making confidence through tactile, play-led work rather than repetitive worksheet drills.",
      },
      {
        question: "How do educators share how my child is progressing?",
        answer:
          "Through WonderSprout's continuous observation practice and parent conversations, keeping communication supportive and respectful of each child's pace.",
      },
    ],
    order: 3,
    seo: {
      title: "Pre-Nursery Programme (3–4 Years) | WonderSprout Jamnagar",
      description:
        "Purposeful play, growing independence, early language and numeracy experiences for 3 to 4 year olds in Jamnagar.",
    },
  },
  {
    id: "prog-nursery",
    slug: "nursery",
    name: "Nursery",
    ageLabel: "4 – 5 years",
    minAgeMonths: 48,
    maxAgeMonths: 60,
    shortPromise:
      "Inquiry, thoughtful communication, creative building and confident early literacy and number sense.",
    summary:
      "In Nursery, four-to-five-year-olds become curious investigators and builders. Through small-group inquiry, Montessori-inspired hands-on concepts and social collaboration, children strengthen reasoning and joyful self-confidence.",
    typicalSessionExperiences: [
      "Small-group inquiry provocations and everyday design-and-build challenges",
      "Hands-on phonics, conversational sharing and emerging reading/writing joy",
      "Concrete number relationships, measurement, sorting and logic puzzles",
      "Drama, music, outdoor exploration and caring peer leadership",
    ],
    skillsSupported: [
      "Curious questioning, cause-and-effect thinking and persistence",
      "Clear conversational communication and emergent literacy confidence",
      "Practical numeracy understanding grounded in real objects",
      "Social-emotional regulation, empathy and inclusive teamwork",
    ],
    practicalNotes: [
      "Enquire with our team to explore Play Time Session options and book a family visit.",
    ],
    confirmationStatus: "confirmed",
    confirmationNote:
      "Small-group activities encourage curiosity, confidence and joyful communication.",
    featuredPillars: ["Explore", "Create", "Think", "Connect"],
    curriculumFocus: [
      "Phonemic fluency, emergent reading & expressive writing",
      "Concrete addition/comparison, patterns & spatial logic",
    ],
    suggestedSessionLabels: ["7:30 AM - 9:30 AM", "9:30 AM - 11:30 AM", "11:30 AM - 1:30 PM"],
    spaceSlug: "activity-room-1",
    imageUrl: "/images/spaces/activity-room-render-01.webp",
    imageAlt:
      "Activity Studio featuring pastel arched wall fins, tactile boards and small-group wooden desks",
    imageType: "design-render",
    faqs: [
      {
        question: "How is Nursery different from a conventional preschool class?",
        answer:
          "Rather than uniform rote drills, children learn through tactile inquiry, dialogue, purposeful movement and small-group projects guided by careful educator observation.",
      },
      {
        question: "Are outdoor and sensory spaces integrated into the Nursery week?",
        answer:
          "Yes — our learning studio brings together active play, sensory discovery, pretend play and semi-outdoor zones that support whole-child exploration.",
      },
    ],
    order: 4,
    seo: {
      title: "Nursery Programme (4–5 Years) | WonderSprout Jamnagar",
      description:
        "Montessori-based, Nordic-inspired Nursery programme for 4 to 5 year olds in Jamnagar building curiosity, communication and early number sense.",
    },
  },
  {
    id: "prog-kindergarten",
    slug: "kindergarten",
    name: "Kindergarten",
    ageLabel: "5 – 6 years",
    minAgeMonths: 60,
    maxAgeMonths: 72,
    shortPromise:
      "Consolidating curiosity, joyful independence, fluent communication and calm readiness for primary school.",
    summary:
      "Our Kindergarten year brings together everything children have nurtured across early childhood: thoughtful problem-solving, expressive language, confident early numeracy, empathy and resilient self-belief as they prepare for primary school.",
    typicalSessionExperiences: [
      "Extended multi-step inquiry projects combining science, story and art",
      "Confident reading, storytelling, early writing and dialogue circles",
      "Playful mathematical thinking: comparing, measuring, estimating and solving",
      "Collaborative group responsibility, empathy and reflective self-expression",
    ],
    skillsSupported: [
      "Independent thinking, focus and joyful ownership of learning",
      "Strong foundational language (listening, speaking, reading, writing)",
      "Concrete mathematical reasoning and practical problem-solving",
      "Emotional poise, inclusiveness and smooth transition to formal schooling",
    ],
    practicalNotes: [
      "Primary school readiness grows naturally out of whole-child confidence and curiosity.",
    ],
    confirmationStatus: "confirmed",
    confirmationNote:
      "Designed to build joyful readiness across language, numeracy and life skills.",
    featuredPillars: ["Think", "Create", "Connect", "Include"],
    curriculumFocus: [
      "Story composition, reading readiness & confident discussion",
      "Quantitative reasoning, multi-step sorting & practical maths",
    ],
    suggestedSessionLabels: ["7:30 AM - 9:30 AM", "9:30 AM - 11:30 AM", "4:00 PM - 6:00 PM"],
    spaceSlug: "activity-room-2",
    imageUrl: "/images/spaces/activity-room-render-02.webp",
    imageAlt:
      "Activity Studio Circle & Calendar room featuring circular calendar board, natural light and modular wooden tables",
    imageType: "design-render",
    faqs: [
      {
        question: "How does WonderSprout prepare 5–6 year olds for primary school?",
        answer:
          "We nurture foundational literacy, numeracy, focus, collaboration and emotional resilience through meaningful hands-on inquiry — helping children enter primary school eager and capable.",
      },
      {
        question: "Can we speak with educators about our child's readiness?",
        answer:
          "Yes. Submit an enquiry or arrange a visit to meet our studio team and discuss your child's current stage and transition needs.",
      },
    ],
    order: 5,
    seo: {
      title: "Kindergarten Programme (5–6 Years) | WonderSprout Jamnagar",
      description:
        "Joyful, Montessori-based Kindergarten for 5 to 6 year olds in Jamnagar building foundational literacy, numeracy, independence and school transition readiness.",
    },
  },
];

export const seedFacilitySpaces: FacilitySpace[] = [
  {
    id: "space-front-elevation",
    slug: "front-elevation",
    name: "Front Elevation & Arrival Facade",
    zone: "Arrival & Outdoor",
    summary:
      "A warm terracotta-breeze-block, greenery-framed facade and playful wooden X/O entry gate designed to welcome families calmly from the street.",
    learningPurpose:
      "Signals safety, natural materials and curiosity from the moment a child arrives with their family.",
    highlights: [
      "Planter borders and vertical greenery framing natural light",
      "Textured terracotta lattice screens for cross-ventilation and dappled shade",
      "Tactile interactive gate detail inviting early play before stepping inside",
    ],
    assetType: "design-render",
    visualisationLabel: "Arrival & Outdoor",
    imageUrl: "/images/spaces/front-elevation.webp",
    mobileImageUrl: "/images/spaces/front-elevation-mobile.webp",
    altText:
      "WonderSprout studio facade with terracotta lattice blocks, lush green panels, street planters and wooden X and O gate",
    order: 1,
  },
  {
    id: "space-front-yard",
    slug: "front-yard",
    name: "Arrival & Cubby Transition Zone",
    zone: "Arrival & Outdoor",
    summary:
      "High clerestory natural daylight, warm slatted timber bag hooks and child-height shoe cubbies designed for calm, independent arrival rituals.",
    learningPurpose:
      "Supports practical-life independence as toddlers hang up their own bag and place shoes neatly at their own height.",
    highlights: [
      "Child-height wooden shoe cubbies and personal backpack pegs",
      "Sloped clerestory louver windows flooding the arrival hall with daylight",
      "Gentle arched transition doorway leading toward the learning rooms",
    ],
    assetType: "design-render",
    visualisationLabel: "Arrival & Outdoor",
    imageUrl: "/images/spaces/front-yard-arrival.webp",
    altText:
      "Studio arrival foyer showing child-height wooden shoe cubbies, backpack hooks and sunlit clerestory windows",
    order: 2,
  },
  {
    id: "space-covered-porch",
    slug: "covered-porch",
    name: "Covered Active-Play Porch",
    zone: "Active Play",
    summary:
      "A shaded, airy active-movement zone featuring a multi-sided wooden climbing structure, climbing arch, tactile shelving and cushioned safety matting.",
    learningPurpose:
      "Anchors the Move pillar — encouraging balance, grip strength, spatial judgement and joyful gross-motor confidence rain or shine.",
    highlights: [
      "Natural birch climbing frame with rope ladder, net, slide and holds",
      "Child-accessible castle book and wooden manipulative shelves",
      "Daylight louvers and cushioned colour-tile flooring for safe movement",
    ],
    assetType: "design-render",
    visualisationLabel: "Active Play",
    imageUrl: "/images/spaces/covered-porch-play.webp",
    mobileImageUrl: "/images/spaces/covered-porch-play-mobile.webp",
    altText:
      "Covered active-play porch with wooden climbing frame, arched rocker, rainbow lockers and Montessori toy shelving",
    order: 3,
  },
  {
    id: "space-activity-1",
    slug: "activity-room-1",
    name: "Activity Studio — Tactile & Table Zone",
    zone: "Learning & Sensory",
    summary:
      "Curved pastel acoustic wall ribs paired with mounted Montessori busy boards, accessible open bins and natural terrazzo flooring.",
    learningPurpose:
      "Invites fine-motor exploration, small-group collaboration and calm table-top discoveries across language and numeracy.",
    highlights: [
      "Wall-mounted wooden gears, abacus tracks and solar-system tactile panels",
      "Child-height wooden benches and desks sized for comfortable posture",
      "Generous window views framing trees and outdoor greenery",
    ],
    assetType: "design-render",
    visualisationLabel: "Learning & Sensory",
    imageUrl: "/images/spaces/activity-room-render-01.webp",
    altText:
      "Activity Room 1 showing pastel wave wall fins, wooden tactile boards and child-height wooden tables",
    order: 4,
  },
  {
    id: "space-activity-2",
    slug: "activity-room-2",
    name: "Activity Studio — Circle & Calendar View",
    zone: "Learning & Sensory",
    summary:
      "Facing view of the bright activity studio showcasing a round morning-calendar board, sunlit arched porthole doors and open creative wall boards.",
    learningPurpose:
      "Supports morning rhythm circles, early numeracy concepts, shared storytelling and collaborative small-group routines.",
    highlights: [
      "Large circular wooden calendar and daily rhythm showcase board",
      "Signature arched porthole doors connecting spaces visually and safely",
      "Wall-mounted building-block baseplate and whiteboard for vertical play",
    ],
    assetType: "design-render",
    visualisationLabel: "Learning & Sensory",
    imageUrl: "/images/spaces/activity-room-render-02.webp",
    altText:
      "Activity Room 2 showing circular calendar board, arched porthole doors and grouped wooden activity tables",
    order: 5,
  },
  {
    id: "space-sensory-room",
    slug: "sensory-room",
    name: "Sensory Exploration Room",
    zone: "Learning & Sensory",
    summary:
      "A calm, warmly lit room designed for tactile curiosity, featuring textured wall panels, liquid colour tubes, pebble trays, a soft platform and rainbow board.",
    learningPurpose:
      "Created specifically as a calm, unhurried environment for everyday sensory exploration, quiet observation and tactile wonder.",
    highlights: [
      "Natural cork, moss, stone and fabric tactile wall reliefs",
      "Seated sensory bin tables for pouring, sorting and dry/wet material play",
      "Soft reading/resting platform and gently curved cove ceiling lighting",
    ],
    assetType: "design-render",
    visualisationLabel: "Learning & Sensory",
    imageUrl: "/images/spaces/sensory-room-render-01.webp",
    mobileImageUrl: "/images/spaces/sensory-room-render-01-mobile.webp",
    altText:
      "Sensory Exploration Room with textured cork and pebble wall reliefs, two low wooden sensory tables and rainbow drawing alcove",
    order: 6,
  },
  {
    id: "space-pretend-play",
    slug: "pretend-play",
    name: "Pretend Play & Practical Life Studio",
    zone: "Active Play",
    summary:
      "Charming miniature studio houses including a Little Repair Garage with wooden tools and a Fresh Market stall stocked with wooden produce and basket trolley.",
    learningPurpose:
      "Brings the Create and Connect pillars alive as children step into real-life roles, negotiate, count produce and weave imaginative stories.",
    highlights: [
      "Wooden repair workbench and child-safe manipulative tool boards",
      "Fresh market produce crates, play register and wooden shopping cart",
      "Soft cloud wall lighting and low house-shaped whiteboard alcoves",
    ],
    assetType: "design-render",
    visualisationLabel: "Active Play",
    imageUrl: "/images/spaces/pretend-play-render-01.webp",
    altText:
      "Pretend Play room with wooden Little Repair Garage, Fresh Market stall and miniature shopping cart",
    order: 7,
  },
  {
    id: "space-back-yard",
    slug: "back-yard",
    name: "Back Yard — Sand, Water & Nature Corridor",
    zone: "Arrival & Outdoor",
    summary:
      "A sunlit semi-outdoor play corridor featuring sand pits, split sand-and-water sensory tables, wooden picnic benches and playful wall-mounted tree cutouts.",
    learningPurpose:
      "Connects children with natural textures, sunbeams, outdoor pouring/digging play and calm side-by-side collaboration.",
    highlights: [
      "Low wooden sandbox and split water-and-sand discovery table",
      "Child-sized wooden picnic table and mobile wooden shelving",
      "Dappled natural sunlight through perimeter lattice screening",
    ],
    assetType: "design-render",
    visualisationLabel: "Arrival & Outdoor",
    imageUrl: "/images/spaces/back-yard-play.webp",
    altText:
      "Sunlit Back Yard corridor with wooden sand pit, sand-and-water table, picnic bench and crawl tunnel",
    order: 8,
  },
];

export const seedSessionSlots: SessionSlot[] = [
  {
    id: "slot-0730",
    label: "7:30 AM - 9:30 AM",
    startTime: "07:30",
    endTime: "09:30",
    timeZone: "IST",
    operatingDays: "Morning batch",
    programmeNames: ["Ages 18 months – 6 years"],
    status: "available",
    statusLabel: "Play Time Session",
    notes:
      "Early morning two-hour Play Time Session ideal for children who wake bright and ready for hands-on discovery.",
    order: 1,
  },
  {
    id: "slot-0930",
    label: "9:30 AM - 11:30 AM",
    startTime: "09:30",
    endTime: "11:30",
    timeZone: "IST",
    operatingDays: "Morning batch",
    programmeNames: ["Ages 18 months – 6 years"],
    status: "available",
    statusLabel: "Play Time Session",
    notes:
      "Mid-morning two-hour Play Time Session blending active climbing, sensory play, storytelling and social circles.",
    order: 2,
  },
  {
    id: "slot-1130",
    label: "11:30 AM - 1:30 PM",
    startTime: "11:30",
    endTime: "13:30",
    timeZone: "IST",
    operatingDays: "Midday batch",
    programmeNames: ["Ages 18 months – 6 years"],
    status: "available",
    statusLabel: "Play Time Session",
    notes:
      "Late-morning two-hour Play Time Session suited for relaxed morning schedules and unhurried small-group play.",
    order: 3,
  },
  {
    id: "slot-1600",
    label: "4:00 PM - 6:00 PM",
    startTime: "16:00",
    endTime: "18:00",
    timeZone: "IST",
    operatingDays: "Afternoon batch",
    programmeNames: ["Ages 18 months – 6 years"],
    status: "available",
    statusLabel: "Play Time Session",
    notes:
      "Afternoon two-hour Play Time Session giving children an engaging, screen-free blend of movement, art and social play.",
    order: 4,
  },
  {
    id: "slot-1800",
    label: "6:00 PM - 8:00 PM",
    startTime: "18:00",
    endTime: "20:00",
    timeZone: "IST",
    operatingDays: "Evening batch",
    programmeNames: ["Ages 18 months – 6 years"],
    status: "available",
    statusLabel: "Play Time Session",
    notes:
      "Evening two-hour Play Time Session offering working families a calm, playful studio routine later in the day.",
    order: 5,
  },
];

export const seedEvents: StudioEvent[] = [
  {
    id: "evt-parent-workshop-series",
    slug: "parent-workshops-second-fourth-saturdays",
    title: "Parent Workshops & Home-School Synergy Sessions",
    cadenceLabel: "Every 2nd & 4th Saturday",
    dateTime: null,
    endDateTime: null,
    eventType: "Parent Workshop",
    audience: "Parents & caregivers",
    summary:
      "Focused interactive workshops exploring early childhood development, positive behaviour guidance and simple Montessori-inspired routines families can enjoy at home.",
    registrationLabel: "Register interest",
    status: "open",
  },
  {
    id: "evt-studio-visit",
    slug: "guided-studio-visit-enquiry",
    title: "Family Studio Visits & Admissions Conversations",
    cadenceLabel: "By prior appointment",
    dateTime: null,
    endDateTime: null,
    eventType: "Open Visit",
    audience: "Prospective parents of children aged 18 months to 6 years",
    summary:
      "Meet the WonderSprout team, walk through our learning spaces and discuss which age-band programme and Play Time Session fits your family's daily rhythm.",
    registrationLabel: "Enquire Now",
    status: "open",
  },
];

export const seedFaqs: FAQItem[] = [
  {
    id: "faq-age-groups",
    question: "What age groups does WonderSprout welcome?",
    answer:
      "WonderSprout welcomes children aged 18 months to 6 years across five age-band programmes: Toddlers (18 months – 2 years), Play Group (2 – 3 years), Pre-Nursery (3 – 4 years), Nursery (4 – 5 years), and Kindergarten (5 – 6 years).",
    category: "Programmes & Routine",
    confirmationStatus: "confirmed",
    order: 1,
  },
  {
    id: "faq-session-timings",
    question: "Which Play Time Sessions are available?",
    answer:
      "WonderSprout runs five two-hour Play Time Sessions in India Standard Time (IST): 7:30 AM – 9:30 AM, 9:30 AM – 11:30 AM, 11:30 AM – 1:30 PM, 4:00 PM – 6:00 PM, and 6:00 PM – 8:00 PM. Reach out via our enquiry form to check current seat openings for your preferred slot.",
    category: "Programmes & Routine",
    confirmationStatus: "confirmed",
    order: 2,
  },
  {
    id: "faq-visit-before",
    question: "Can parents visit before enrolling?",
    answer:
      "Yes — we warmly encourage families to visit us first. Submit an enquiry using our form on the homepage so our team can schedule a guided studio walk-through for you and your child.",
    category: "Admissions & Visits",
    confirmationStatus: "confirmed",
    order: 3,
  },
  {
    id: "faq-typical-session",
    question: "What happens during a typical Play Time Session?",
    answer:
      "Guided by our Finnish & Nordic inspired, Montessori-based philosophy, each two-hour Play Time Session weaves together child-chosen hands-on exploration, gross-motor movement, creative arts, stories and songs, early language and numeracy experiences, and warm social connection.",
    category: "Programmes & Routine",
    confirmationStatus: "confirmed",
    order: 4,
  },
  {
    id: "faq-parent-communication",
    question: "How does WonderSprout communicate with parents?",
    answer:
      "Through our 360-degree observation practice and regular parent-studio dialogue, keeping families closely connected with their child's everyday discoveries and emerging interests.",
    category: "Parent Partnership & Privacy",
    confirmationStatus: "confirmed",
    order: 5,
  },
  {
    id: "faq-parent-workshops",
    question: "When are parent workshops held?",
    answer:
      "Parent workshops take place on weekends — every 2nd and 4th Saturday — bringing parents and educators together around practical early-childhood topics and home-school synergy.",
    category: "Parent Partnership & Privacy",
    confirmationStatus: "confirmed",
    order: 6,
  },
  {
    id: "faq-what-to-bring",
    question: "What should children bring to a session?",
    answer:
      "A clear checklist covering comfortable play-friendly clothing, a labelled water bottle, snack guidance and personal comfort items is shared with parents during admission.",
    category: "Admissions & Visits",
    confirmationStatus: "confirmed",
    order: 7,
  },
  {
    id: "faq-fees-admissions",
    question: "What are the fees and admission steps?",
    answer:
      "Submit an enquiry with your child's age band and preferred Play Time Session. Our team will walk you through current programme availability, fees and enrolment steps directly.",
    category: "Admissions & Visits",
    confirmationStatus: "confirmed",
    order: 8,
  },
  {
    id: "faq-settling-in",
    question: "What is the settling-in process for new toddlers?",
    answer:
      "Every child adjusts at their own pace. We partner gently with parents during the earliest days to understand your child's comfort cues and support a calm, trusting transition.",
    category: "Admissions & Visits",
    confirmationStatus: "confirmed",
    order: 9,
  },
  {
    id: "faq-photos-privacy",
    question: "How does the studio protect family privacy?",
    answer:
      "WonderSprout keeps family information private. Our online enquiry form asks only for essential parent contact details and your child's general age band with your explicit consent.",
    category: "Parent Partnership & Privacy",
    confirmationStatus: "confirmed",
    order: 10,
  },
];

export const seedUpdates: UpdatePost[] = [
  {
    id: "upd-learning-pillars",
    slug: "inside-our-six-learning-pillars",
    title: "How Our Six Learning Pillars Shape Every Day at WonderSprout",
    publishedAt: "2026-12-20",
    category: "Learning Philosophy",
    excerpt:
      "Explore, Move, Create, Think, Connect and Include — a closer look at how Finnish & Nordic inspiration and Montessori-based play work together.",
    body: [
      "At WonderSprout, learning is never treated as a race toward early testing. Inspired by Finnish & Nordic early childhood traditions and grounded in Montessori-based prepared environments, our studio invites children aged 18 months to 6 years to learn through real-life exploration.",
      "Every day balances six connected pillars: Explore (nature and tactile inquiry), Move (purposeful gross and fine motor confidence), Create (art, music, drama and open-ended materials), Think (everyday problem-solving), Connect (warm community and empathy) and Include (respecting diverse pacing and individuality).",
      "Alongside these six pillars, Language Development (listen, speak, read, write) and Numeracy Development (explore, count, compare, solve) grow naturally out of stories, songs, pretend play and hands-on materials.",
    ],
    coverImage: "/images/spaces/sensory-room-render-01.webp",
    coverAlt: "WonderSprout Sensory Exploration Room with tactile wall panels and low wooden tables",
    imageType: "design-render",
    seo: {
      title: "Inside Our Six Learning Pillars | WonderSprout Updates",
      description:
        "Discover how WonderSprout weaves Explore, Move, Create, Think, Connect and Include into play-led early learning.",
    },
  },
  {
    id: "upd-spaces-visualisation",
    slug: "exploring-our-planned-jamnagar-spaces",
    title: "A Look Inside Our Learning Spaces in Jamnagar",
    publishedAt: "2026-12-18",
    category: "Studio Notice",
    excerpt:
      "From the sunlit covered climbing porch to the pretend-play Fresh Market and tactile Sensory Room — explore every thoughtful zone.",
    body: [
      "A child’s environment shapes how calm, curious and capable they feel. WonderSprout’s Jamnagar studio has been designed with child-height furniture, warm timber finishes, ample natural daylight and clearly zoned play areas.",
      "Each space — from the Arrival & Cubby Transition Zone to the Covered Porch, Activity Studios, Sensory Exploration Room, Pretend Play corner and sunlit Back Yard — invites independence and joyful discovery.",
      "Parents wishing to experience the spaces in person and meet our leadership team can submit a visit enquiry anytime.",
    ],
    coverImage: "/images/spaces/front-elevation.webp",
    coverAlt: "WonderSprout studio facade in Jamnagar with greenery and wooden gate",
    imageType: "design-render",
    seo: {
      title: "Learning Spaces in Jamnagar | WonderSprout Updates",
      description:
        "Explore WonderSprout's child-height indoor, sensory, pretend-play and outdoor spaces in Jamnagar, Gujarat.",
    },
  },
  {
    id: "upd-parent-partnership",
    slug: "home-school-synergy-and-parent-workshops",
    title: "Home-School Synergy: Partnering with Parents from Day One",
    publishedAt: "2026-12-15",
    category: "Parent Partnership",
    excerpt:
      "Why parent workshops, warm dialogue and continuous observation sit at the heart of WonderSprout’s mission.",
    body: [
      "A child’s early years unfold across both home and studio. That is why Parent Workshops form one of WonderSprout’s four foundational mission themes alongside Child Behaviour guidance, our 360-degree observation practice and Future-Ready life skills.",
      "Weekend parent sessions on every 2nd and 4th Saturday bring mothers, fathers and caregivers together with our academic team for meaningful dialogue and practical everyday ideas.",
      "If you would like to join an upcoming session or speak with us about your child’s settling-in journey, please share your details via our Enquire Now form.",
    ],
    coverImage: "/images/spaces/pretend-play-render-01.webp",
    coverAlt: "WonderSprout Pretend Play studio with repair garage and market stall",
    imageType: "design-render",
    seo: {
      title: "Home-School Synergy & Parent Workshops | WonderSprout",
      description:
        "Learn how WonderSprout partners with parents through workshops, everyday observations and supportive communication.",
    },
  },
];

export const seedTestimonials: VerifiedTestimonial[] = [];
