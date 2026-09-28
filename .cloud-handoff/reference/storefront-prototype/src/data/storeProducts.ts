export interface ProductFAQ {
  question: string;
  answer: string;
}

export type ProductStatus = "available" | "coming-soon" | "hidden";

export type ProductCategory =
  | "Beginner Guides"
  | "Training Plans"
  | "Outdoor Skills"
  | "Field Notes"
  | "Digital Tools"
  | "Community Resources";

export interface StoreProduct {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  coverImage?: string;
  category: ProductCategory;
  tags?: string[];
  format?: string;
  deliveryMethod?: string;
  checkoutUrl?: string;
  featured?: boolean;
  status: ProductStatus;
  included?: string[];
  outcomes?: string[];
  faq?: ProductFAQ[];
  updatedAt?: string;
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: "rucking-starter-guide",
    slug: "rucking-starter-guide",
    title: "Rucking Starter Guide",
    subtitle: "A practical beginner guide for walking with weight safely and sustainably.",
    shortDescription:
      "Learn how to choose a starting weight, fit a pack, plan early walks, and build consistency without turning fitness into performance theater.",
    description:
      "This guide is for people who want a clear, low-drama way to begin rucking. It covers starting loads, route choices, pack fit, posture checks, and weekly progression for ordinary schedules and mixed fitness levels.",
    price: 9,
    compareAtPrice: 17,
    currency: "EUR",
    category: "Beginner Guides",
    tags: ["Beginner", "Walking", "Load carriage"],
    format: "PDF and EPUB",
    deliveryMethod: "External checkout and digital delivery",
    checkoutUrl: "https://checkout.stripe.com/c/pay/placeholder_starter_guide",
    featured: true,
    status: "available",
    included: [
      "Simple starting-weight guidance for deconditioned and active beginners",
      "Pack fit notes for everyday backpacks and basic rucksacks",
      "A four-week walking log with distance, weight, and recovery prompts",
      "Plain-language checks for knees, shoulders, feet, and lower back",
    ],
    outcomes: [
      "Start with a load and route that match your current capacity",
      "Build a repeatable outdoor walking habit",
      "Recognize early signs that weight, distance, or pace should be adjusted",
    ],
    faq: [
      {
        question: "Is this built around military-style training?",
        answer:
          "No. The guide is written for civilians who want a practical and sustainable way to build endurance through walking with weight.",
      },
      {
        question: "Do I need special equipment?",
        answer:
          "No. The guide starts with ordinary backpacks and household weight, then explains when purpose-built gear may become useful.",
      },
    ],
    updatedAt: "2026-06-02",
  },
  {
    id: "four-week-rucking-plan",
    slug: "four-week-rucking-plan",
    title: "Four-Week Rucking Plan",
    subtitle: "A gradual training plan for building endurance without guessing every session.",
    shortDescription:
      "A simple progression for distance, carried weight, pacing, recovery, and mobility across four realistic weeks.",
    description:
      "This plan gives beginners and returning exercisers a structured month of rucking. It is intentionally conservative: the aim is to build trust in your body, not to win a private competition against a spreadsheet.",
    price: 19,
    currency: "EUR",
    category: "Training Plans",
    tags: ["Training", "Endurance", "Progression"],
    format: "PDF training plan",
    deliveryMethod: "External checkout and digital delivery",
    checkoutUrl: "https://checkout.stripe.com/c/pay/placeholder_four_week_plan",
    featured: true,
    status: "available",
    included: [
      "Four weekly schedules with optional easier and harder variants",
      "Warm-up, cool-down, and foot-care reminders",
      "Guidance for adjusting distance before adding weight",
      "Printable progress log for walks, effort, and recovery notes",
    ],
    outcomes: [
      "Build a weekly rhythm that can survive normal life",
      "Increase confidence carrying weight over distance",
      "Know when to hold steady rather than forcing progression",
    ],
    faq: [
      {
        question: "Can I repeat the plan?",
        answer:
          "Yes. The plan is designed to be repeated with small adjustments to distance, weight, or terrain once the first block feels manageable.",
      },
      {
        question: "Is a gym required?",
        answer:
          "No. The plan focuses on walking, basic mobility, and simple recovery habits.",
      },
    ],
    updatedAt: "2026-06-02",
  },
  {
    id: "trail-comfort-footcare",
    slug: "trail-comfort-footcare",
    title: "Trail Comfort and Footcare Guide",
    subtitle: "Reduce friction, blisters, and avoidable discomfort before longer walks.",
    shortDescription:
      "Practical notes on socks, footwear fit, hot spots, lacing, toenails, and small kit choices that matter on real walks.",
    description:
      "A field-notes style guide for keeping your feet usable. It focuses on the ordinary problems that stop people from building consistency: friction, poor sock choices, shoe fit, damp feet, and waiting too long to address hot spots.",
    price: 14,
    currency: "EUR",
    category: "Outdoor Skills",
    tags: ["Footcare", "Hiking", "Outdoor skills"],
    format: "PDF guide",
    deliveryMethod: "External checkout and digital delivery",
    checkoutUrl: "https://checkout.stripe.com/c/pay/placeholder_footcare_guide",
    featured: false,
    status: "available",
    included: [
      "Hot-spot prevention and treatment checklist",
      "Sock and footwear fit principles",
      "Simple lacing adjustments for common pressure points",
      "Small footcare kit suggestions for day walks",
    ],
    outcomes: [
      "Catch friction problems before they become walk-ending blisters",
      "Choose footwear and socks based on use, weather, and foot shape",
      "Carry a small kit that solves likely problems without overpacking",
    ],
    faq: [
      {
        question: "Is this only for long-distance hikers?",
        answer:
          "No. It is useful for anyone increasing walking distance, carrying weight, or spending more time outdoors.",
      },
    ],
    updatedAt: "2026-06-02",
  },
  {
    id: "community-walk-planner",
    slug: "community-walk-planner",
    title: "Community Walk Planner",
    subtitle: "A lightweight planning tool for organizing low-barrier group rucks.",
    shortDescription:
      "A practical template for planning route, pace, expectations, safety notes, and follow-up for civilian community walks.",
    description:
      "This resource is for people who want to host simple, welcoming group rucks without making the event feel exclusive or performative. It helps define route length, pace, meeting points, weather notes, and what beginners need to know before showing up.",
    price: 0,
    currency: "EUR",
    category: "Community Resources",
    tags: ["Community", "Planning", "Events"],
    format: "PDF template",
    deliveryMethod: "Free download link",
    checkoutUrl: "https://ruckingrevolution.org/downloads/community-walk-planner-placeholder.pdf",
    featured: false,
    status: "available",
    included: [
      "Route and meeting-point planning worksheet",
      "Beginner expectations checklist",
      "Weather and safety note prompts",
      "Post-walk reflection questions for organizers",
    ],
    outcomes: [
      "Make a group walk easier for new people to join",
      "Set clear expectations without gatekeeping",
      "Reduce preventable confusion before and during the event",
    ],
    faq: [
      {
        question: "Can this be used by local clubs?",
        answer:
          "Yes. It is intentionally generic and can be adapted for local walking groups, community events, or informal meetups.",
      },
    ],
    updatedAt: "2026-06-02",
  },
  {
    id: "companion-app-access",
    slug: "companion-app-access",
    title: "Rucking Revolution Companion App",
    subtitle: "A future tool for logging walks, routes, and community progress.",
    shortDescription:
      "Planned PWA access for tracking carries, saving routes, and supporting local community activity.",
    description:
      "The companion app is planned as a practical logging and community tool. It is not available for purchase yet; this page exists so the future product has a clear place in the resource structure without pretending it is ready.",
    price: 49,
    currency: "EUR",
    category: "Digital Tools",
    tags: ["PWA", "Logging", "Community"],
    format: "Planned PWA access",
    deliveryMethod: "Future invite flow",
    featured: false,
    status: "coming-soon",
    included: [
      "Walk and load logging",
      "Route notes and repeatable sessions",
      "Community event support",
      "Exportable progress history",
    ],
    outcomes: [
      "Track consistency without turning rucking into social media",
      "Support group activity with simple shared records",
      "Connect digital tools to practical outdoor habits",
    ],
    faq: [
      {
        question: "Can I buy app access now?",
        answer:
          "No. The app is listed as coming soon and does not expose an active checkout link.",
      },
    ],
    updatedAt: "2026-06-02",
  },
  {
    id: "private-coaching-review",
    slug: "private-coaching-review",
    title: "Private Start Review",
    subtitle: "A future manual review option for individual starting plans.",
    shortDescription:
      "A hidden future offer for reviewing pack setup, starting load, route choice, and early progression.",
    description:
      "This item is intentionally hidden until the service is operationally ready.",
    price: 99,
    currency: "EUR",
    category: "Beginner Guides",
    tags: ["Review"],
    format: "Manual review",
    deliveryMethod: "Scheduling link",
    featured: false,
    status: "hidden",
    included: ["Private setup review", "Written starting notes"],
    outcomes: ["Clarify a safe and realistic first month"],
    faq: [],
    updatedAt: "2026-06-02",
  },
];

export function getVisibleProducts(): StoreProduct[] {
  return STORE_PRODUCTS.filter((product) => product.status !== "hidden");
}

export function getProductBySlug(slug: string): StoreProduct | undefined {
  const product = STORE_PRODUCTS.find((item) => item.slug === slug);
  return product?.status === "hidden" ? undefined : product;
}

export function getFeaturedProducts(): StoreProduct[] {
  return getVisibleProducts().filter((product) => product.featured);
}

export function formatPrice(product: Pick<StoreProduct, "price" | "currency">): string {
  if (product.price === 0) {
    return "Free";
  }

  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: product.currency,
      maximumFractionDigits: Number.isInteger(product.price) ? 0 : 2,
    }).format(product.price);
  } catch {
    return `${product.currency} ${product.price}`;
  }
}
