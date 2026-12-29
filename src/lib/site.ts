export const SITE = {
  name: "The Nesting Place",
  phone: "8699328455",
  phoneDisplay: "+91 86993 28455",
  email: "thenestingplace01@gmail.com",
  instagram: "https://www.instagram.com/thenestingplace_01/",
  facebook: "https://www.facebook.com/share/1buoixAQgG/",
  address: "#822, Ph-2, Urban Estate, Dugri, Ludhiana, Punjab",
  mapUrl: "https://maps.app.goo.gl/UKr8yjXavzASaJRg8",
};

export const WHATSAPP_URL = `https://wa.me/91${SITE.phone}?text=Hey`;
export const GOOGLE_MAPS_EMBED_URL = "https://maps.google.com/maps?q=30.8652968,75.8408017&z=15&output=embed";

export type Service = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  helps: string[];
  approach: string[];
  tone: "coral" | "teal" | "sun" | "sky" | "leaf";
};

export const SERVICES: Service[] = [
  {
    slug: "special-education",
    name: "Special Education",
    short: "Individual learning plans that turn 'I can't' into 'I did it!'",
    intro:
      "Led by an RCI-certified special educator with 12 years of experience, our special education sessions help children build reading, writing, number and life skills at their own pace.",
    helps: ["Learning difficulties and slow progress at school", "Attention and focus challenges", "Intellectual or developmental delays", "School readiness and daily living skills"],
    approach: ["Educational assessment of strengths and needs", "An Individualised Education Plan (IEP)", "Multi-sensory teaching methods", "Coordination with parents and schools"],
    tone: "sky",
  },
  {
    slug: "early-intervention",
    name: "Early Intervention",
    short: "Gentle, structured support in the early years that helps children connect, communicate and thrive.",
    intro:
      "The early years are when children learn the fastest. Our early intervention programme supports young children, including those with autism or developmental delays, meeting them where they are and building skills step by step through play, routine and lots of encouragement.",
    helps: ["Limited eye contact or social interaction", "Difficulty with change and transitions", "Delayed language or communication", "Repetitive behaviours or narrow interests"],
    approach: ["A detailed first assessment and conversation with parents", "An individual plan with small, clear goals", "Play-based, structured sessions", "Regular updates and home strategies for families"],
    tone: "coral",
  },
  {
    slug: "speech-therapy",
    name: "Speech Therapy",
    short: "Helping little voices find words, sounds and the confidence to be heard.",
    intro:
      "Communication is how children share their needs, ideas and feelings. Our speech therapy supports talking, understanding and social communication in a warm, pressure-free space.",
    helps: ["Late talking or limited vocabulary", "Unclear speech or sound errors", "Stammering", "Difficulty understanding instructions"],
    approach: ["Speech and language assessment", "Fun activities using pictures, songs and games", "Support for alternative communication where needed", "Simple exercises parents can practise at home"],
    tone: "teal",
  },
  {
    slug: "sensory-integration",
    name: "Sensory Integration",
    short: "Helping children feel calm, balanced and comfortable in their bodies and surroundings.",
    intro:
      "Some children experience sounds, touch, movement or light more or less intensely than others. Sensory integration therapy helps them understand and manage these sensations so daily life feels easier.",
    helps: ["Strong reactions to noise, textures or crowds", "Constant movement or seeking pressure", "Picky eating linked to textures", "Poor balance, coordination or body awareness"],
    approach: ["Sensory profile and observation", "Guided play with swings, textures and movement", "A personalised 'sensory diet' for home and school", "Calming strategies the whole family can use"],
    tone: "sun",
  },
  {
    slug: "occupational-therapy",
    name: "Occupational Therapy",
    short: "Building the everyday skills children need to play, learn and do more for themselves.",
    intro:
      "Occupational therapy helps children gain independence in daily activities, from holding a pencil and buttoning a shirt to eating, dressing and playing with others.",
    helps: ["Difficulty with handwriting, cutting or grasping", "Delays in dressing, eating or self-care", "Weak muscle tone, balance or coordination", "Trouble with attention and sitting still for tasks"],
    approach: ["Assessment of motor and daily living skills", "Fun, goal-based activities for fine and gross motor skills", "Practice of real-life routines", "Home activities and guidance for parents"],
    tone: "coral",
  },
  {
    slug: "behavioural-therapy",
    name: "Behavioural Therapy",
    short: "Positive, kind strategies that help children manage big feelings and behaviours.",
    intro:
      "Behaviour is a form of communication. We work to understand what your child is telling us, then gently teach new skills and positive habits that last.",
    helps: ["Frequent tantrums or meltdowns", "Aggression or self-injury", "Difficulty following routines", "Trouble sitting, waiting or taking turns"],
    approach: ["Understanding the reasons behind behaviours", "Positive reinforcement and clear routines", "Teaching replacement skills", "Parent guidance for consistency at home"],
    tone: "leaf",
  },
  {
    slug: "parents-training-programme",
    name: "Parents Training Programme",
    short: "Practical guidance to help parents support their child's learning and development at home.",
    intro:
      "The Parents Training Programme offers families practical guidance and strategies to support their child's learning, communication, daily routines and development at home. Sessions are shaped around each family's questions and the child's needs.",
    helps: ["Wanting ideas to support your child at home", "Looking for consistent ways to encourage communication and learning", "Needing guidance with daily routines and independence", "Building confidence as part of your child's support team"],
    approach: ["Discuss your child's strengths and your family's priorities", "Explore practical strategies for everyday routines", "Try approaches that encourage communication, learning and independence", "Review what is working and adjust together"],
    tone: "leaf",
  },
];

export const toneClasses: Record<Service["tone"], { soft: string; solid: string; text: string }> = {
  coral: { soft: "bg-coral-soft", solid: "bg-primary", text: "text-primary" },
  teal: { soft: "bg-teal-soft", solid: "bg-secondary", text: "text-secondary" },
  sun: { soft: "bg-sun-soft", solid: "bg-accent", text: "text-accent-foreground" },
  sky: { soft: "bg-sky-soft", solid: "bg-sky", text: "text-sky" },
  leaf: { soft: "bg-leaf-soft", solid: "bg-leaf", text: "text-leaf" },
};
