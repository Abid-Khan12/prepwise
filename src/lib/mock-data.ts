// All mock data for PrepWise lives here.
// Do not put inline data arrays inside JSX components.

export interface MockUser {
  id: string;
  name: string;
  email: string;
}

export const MOCK_USER: MockUser = {
  id: "user-001",
  name: "Student",
  email: "student@university.edu",
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Features", href: "#features" },
  { label: "Preview", href: "#inside-product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export interface SamplePdf {
  id: string;
  label: string;
  fileName: string;
  pages: number;
  topics: number;
  statusLabel: string;
}

export const SAMPLE_PDFS: SamplePdf[] = [
  {
    id: "bio-304",
    label: "Biology 03",
    fileName: "BIO-304_Neurobiology_Lec03.pdf",
    pages: 42,
    topics: 18,
    statusLabel: "Ready to Practice",
  },
  {
    id: "econ-201",
    label: "Economics 201",
    fileName: "ECON-201_Macro_Monetary_Policy.pdf",
    pages: 68,
    topics: 24,
    statusLabel: "Ready to Practice",
  },
];

export const UNIVERSITIES: string[] = ["MIT", "Stanford", "Oxford", "NUS"];

export interface QuizTypeOption {
  id: "mcq" | "tf" | "short";
  label: string;
  question: string;
  progress: string;
}

export const QUIZ_TYPE_OPTIONS: QuizTypeOption[] = [
  {
    id: "mcq",
    label: "MCQ",
    question: "Q4. Which ion channel triggers rapid depolarization?",
    progress: "04 / 15",
  },
  {
    id: "tf",
    label: "True / False",
    question: "Q7. Voltage-gated K+ channels open faster than Na+ channels.",
    progress: "07 / 15",
  },
  {
    id: "short",
    label: "Short Answer",
    question: "Q11. Explain why myelin speeds up conduction velocity.",
    progress: "11 / 15",
  },
];

export interface DifficultyMode {
  id: "easy" | "midterm" | "final";
  label: string;
  caption: string;
}

export const DIFFICULTY_MODES: DifficultyMode[] = [
  { id: "easy", label: "Easy", caption: "Recall & Definitions" },
  { id: "midterm", label: "Midterm", caption: "Applied Problems" },
  { id: "final", label: "Final Exam", caption: "Exam Challenges" },
];

export interface WorkspaceTabMeta {
  id: "quiz" | "tutor" | "analytics";
  label: string;
}

export const WORKSPACE_TABS: WorkspaceTabMeta[] = [
  { id: "quiz", label: "Quiz Generator" },
  { id: "tutor", label: "AI Tutor" },
  { id: "analytics", label: "Exam Readiness" },
];

export interface PreviewQuizOption {
  id: string;
  key: string;
  text: string;
  isCorrect: boolean;
}

export const PREVIEW_QUIZ_OPTIONS: PreviewQuizOption[] = [
  {
    id: "a",
    key: "A",
    text: "The membrane becomes more negative.",
    isCorrect: false,
  },
  {
    id: "b",
    key: "B",
    text: "The membrane becomes less negative.",
    isCorrect: true,
  },
  {
    id: "c",
    key: "C",
    text: "The membrane potential stays unchanged.",
    isCorrect: false,
  },
];

export interface ReadinessTopic {
  id: string;
  name: string;
  percent: number;
  label: string;
  tone: "success" | "primary" | "destructive";
}

export const READINESS_TOPICS: ReadinessTopic[] = [
  {
    id: "action-potential",
    name: "Action Potential Propagation",
    percent: 92,
    label: "92%",
    tone: "success",
  },
  {
    id: "synaptic-vesicle",
    name: "Synaptic Vesicle Release",
    percent: 78,
    label: "78%",
    tone: "primary",
  },
  {
    id: "nernst-ghk",
    name: "Nernst & GHK",
    percent: 54,
    label: "54% · Review",
    tone: "destructive",
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Upload Your PDFs",
    description:
      "Add lecture slides, notes, textbooks, or syllabi. PrepWise analyzes and organizes your material.",
  },
  {
    number: "02",
    title: "Generate a Quiz",
    description:
      "Choose your question types, set difficulty, and create a quiz from your PDFs.",
  },
  {
    number: "03",
    title: "Practice and Improve",
    description:
      "Answer questions, review explanations, check PDF references, and improve weak topics.",
  },
];

export interface OutcomeStat {
  value: string;
  label: string;
  tone: "primary" | "success" | "neutral";
}

export const OUTCOME_STATS: OutcomeStat[] = [
  { value: "3x", label: "Faster Revision", tone: "primary" },
  { value: "92%", label: "Exam Confidence", tone: "success" },
  { value: "4.8/5", label: "Student Rating", tone: "neutral" },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  meta: string;
  avatar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "claire",
    quote:
      "Every question linked to my lecture slides. It saved me hours during finals.",
    name: "Claire Lin",
    meta: "Biochemistry · +18% Final Score",
    avatar: "/images/claire-lin.png",
  },
  {
    id: "marcus",
    quote: "Weak-topic tracking helped me focus on what I needed to improve.",
    name: "Marcus Okafor",
    meta: "Economics · 74% to 91%",
    avatar: "/images/marcus-okafor.png",
  },
  {
    id: "priya",
    quote:
      "Uploading notes, taking quizzes, and asking the AI tutor feels effortless.",
    name: "Priya Nair",
    meta: "Computer Science · A+",
    avatar: "/images/priya-nair.png",
  },
];

export type BillingCycle = "monthly" | "semester";

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: string;
  monthlyPeriod: string;
  semesterPrice: string;
  semesterPeriod: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
  href: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    description: "Start learning for free.",
    monthlyPrice: "$0",
    monthlyPeriod: "/ month",
    semesterPrice: "$0",
    semesterPeriod: "/ semester",
    features: [
      "3 PDFs per month",
      "MCQ & True/False quizzes",
      "PDF page references",
      "Basic progress tracking",
    ],
    ctaLabel: "Start for Free",
    href: "/register",
  },
  {
    id: "pro",
    name: "Pro Student",
    description: "Your complete study toolkit.",
    monthlyPrice: "$9",
    monthlyPeriod: "/ month",
    semesterPrice: "$29",
    semesterPeriod: "/ semester",
    badge: "Most Popular",
    highlighted: true,
    features: [
      "Unlimited PDFs and courses",
      "AI Tutor with PDF references",
      "Progress and weak-topic tracking",
      "All quiz types",
      "Midterm and Final Exam modes",
    ],
    ctaLabel: "Get PrepWise Pro",
    href: "/register",
  },
  {
    id: "semester-pass",
    name: "Semester Pass",
    description: "One payment for the semester.",
    monthlyPrice: "$39",
    monthlyPeriod: "one-time",
    semesterPrice: "$39",
    semesterPeriod: "one-time",
    features: [
      "Everything in Pro",
      "No recurring payments",
      "Full-semester access",
      "Exportable study archive",
    ],
    ctaLabel: "Get Semester Access",
    href: "/register",
  },
];

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Quiz Generator", href: "#features" },
      { label: "AI Study Tutor", href: "#inside-product" },
      { label: "Study Analytics", href: "#inside-product" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Help Center", href: "#how-it-works" },
      { label: "Study Guides", href: "#features" },
      { label: "Contact Us", href: "/register" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Academic Integrity", href: "#" },
    ],
  },
];
