// All mock data for PrepWise lives here.
// Do not put inline data arrays inside JSX components.

import type {
  MasteryPoint,
  StudySet,
  UserProfile,
  WeakTopic,
} from "@/types/types";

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

export const DEFAULT_DEMO_USER: UserProfile = {
  id: "demo-alex",
  name: "Alex Rivera",
  email: "alex@stanford.edu",
  major: "Biology & Medicine",
  plan: "Pro Student",
  streakDays: 7,
  avatarInitials: "AR",
};

export const INITIAL_STUDY_SETS: StudySet[] = [
  {
    id: "bio-204",
    title: "Molecular Biology",
    courseCode: "BIO-204",
    subject: "Biology",
    mastery: 84,
    updatedAt: "2 hours ago",
    sources: [
      {
        id: "src-bio-1",
        name: "Lecture_04_Membrane_Transport.pdf",
        pages: 42,
        uploadedAt: "2 days ago",
        activeInContext: true,
        snippetPreview:
          "At rest, P_K is roughly 25 times greater than P_Na, pulling the resting membrane potential close to E_K (-75 mV).",
      },
      {
        id: "src-bio-2",
        name: "Campbell_Ch9_Cellular_Respiration.pdf",
        pages: 38,
        uploadedAt: "5 days ago",
        activeInContext: true,
        snippetPreview:
          "ATP synthase uses the proton-motive force (H+ gradient across the inner mitochondrial membrane) to phosphorylate ADP into ATP.",
      },
      {
        id: "src-bio-3",
        name: "Lab_Guide_Enzyme_Kinetics.pdf",
        pages: 19,
        uploadedAt: "1 week ago",
        activeInContext: false,
        snippetPreview:
          "Competitive inhibitors increase apparent Km without changing Vmax, whereas noncompetitive inhibitors decrease Vmax.",
      },
    ],
    quizzes: [
      {
        id: "quiz-bio-1",
        title: "Midterm Practice — Membrane Potential",
        difficulty: "standard",
        score: 88,
        totalQuestions: 3,
        createdAt: "Yesterday",
        questions: [
          {
            id: "q-bio-1",
            type: "mcq",
            prompt: "What happens when extracellular K+ concentration doubles?",
            options: [
              "The membrane becomes more negative.",
              "The membrane becomes less negative (depolarizes).",
              "The membrane potential stays unchanged.",
              "Voltage-gated Na+ channels permanently close.",
            ],
            correctAnswer: "The membrane becomes less negative (depolarizes).",
            explanation:
              "Increasing extracellular K+ reduces the K+ concentration gradient across the membrane, shifting E_K toward a less negative value.",
            citation: {
              id: "cit-bio-q1",
              sourceId: "src-bio-1",
              sourceName: "Lecture_04_Membrane_Transport.pdf",
              page: 14,
              excerpt:
                "At rest, P_K is roughly 25 times greater than P_Na, so raising [K+]out depolarizes Vm.",
            },
          },
          {
            id: "q-bio-2",
            type: "tf",
            prompt:
              "ATP synthase relies directly on a Na+/K+ pump potential to synthesize ATP.",
            options: ["True", "False"],
            correctAnswer: "False",
            explanation:
              "ATP synthase is powered by the proton (H+) gradient across the inner mitochondrial membrane.",
            citation: {
              id: "cit-bio-q2",
              sourceId: "src-bio-2",
              sourceName: "Campbell_Ch9_Cellular_Respiration.pdf",
              page: 11,
              excerpt:
                "ATP synthase harnesses the H+ gradient across the inner mitochondrial membrane.",
            },
          },
          {
            id: "q-bio-3",
            type: "mcq",
            prompt: "How does a competitive inhibitor affect Km and Vmax?",
            options: [
              "Increases Km, Vmax unchanged",
              "Decreases Km, decreases Vmax",
              "Km unchanged, decreases Vmax",
              "Increases both Km and Vmax",
            ],
            correctAnswer: "Increases Km, Vmax unchanged",
            explanation:
              "Competitive inhibitors bind the active site and can be outcompeted by high substrate concentrations, leaving Vmax unchanged while increasing apparent Km.",
            citation: {
              id: "cit-bio-q3",
              sourceId: "src-bio-3",
              sourceName: "Lab_Guide_Enzyme_Kinetics.pdf",
              page: 7,
              excerpt:
                "Competitive inhibitors raise apparent Km while Vmax remains constant at saturating [S].",
            },
          },
        ],
      },
    ],
    messages: [
      {
        id: "msg-bio-1",
        role: "user",
        content:
          "Why doesn't an action potential travel backward down the axon?",
        timestamp: "10:12 AM",
      },
      {
        id: "msg-bio-2",
        role: "assistant",
        content:
          "During the absolute refractory period immediately after depolarization, voltage-gated Na+ channels enter an inactivated state. Because they cannot reopen until the membrane repolarizes, the signal can only propagate forward.",
        citations: [
          {
            id: "cit-bio-m1",
            sourceId: "src-bio-1",
            sourceName: "Lecture_04_Membrane_Transport.pdf",
            page: 18,
            excerpt:
              "Inactivated Na+ channels enforce unidirectional propagation via the absolute refractory period.",
          },
        ],
        inlineQuiz: {
          id: "inline-bio-1",
          type: "mcq",
          prompt: "Which channel state prevents backward propagation?",
          options: [
            "Open K+ leak channels",
            "Inactivated voltage-gated Na+ channels",
            "Closed Cl- channels",
          ],
          correctAnswer: "Inactivated voltage-gated Na+ channels",
          explanation:
            "Inactivated Na+ channels cannot reopen immediately regardless of stimulus strength.",
          citation: {
            id: "cit-bio-inline",
            sourceId: "src-bio-1",
            sourceName: "Lecture_04_Membrane_Transport.pdf",
            page: 18,
            excerpt:
              "The inactivation gate plugs the Na+ pore until Vm returns near rest.",
          },
        },
        timestamp: "10:12 AM",
      },
    ],
  },
  {
    id: "econ-201",
    title: "Macroeconomics",
    courseCode: "ECON-201",
    subject: "Economics",
    mastery: 72,
    updatedAt: "Yesterday",
    sources: [
      {
        id: "src-econ-1",
        name: "Lecture_06_Monetary_Policy.pdf",
        pages: 54,
        uploadedAt: "3 days ago",
        activeInContext: true,
        snippetPreview:
          "Open market purchases raise bank reserves, lowering the federal funds rate and stimulating aggregate demand.",
      },
      {
        id: "src-econ-2",
        name: "IS_LM_Model_Summary.pdf",
        pages: 22,
        uploadedAt: "1 week ago",
        activeInContext: true,
        snippetPreview:
          "Fiscal expansion shifts the IS curve right, raising equilibrium output and interest rates in the short run.",
      },
    ],
    quizzes: [
      {
        id: "quiz-econ-1",
        title: "Central Banking & IS-LM Quiz",
        difficulty: "standard",
        score: 72,
        totalQuestions: 2,
        createdAt: "3 days ago",
        questions: [
          {
            id: "q-econ-1",
            type: "mcq",
            prompt:
              "When the central bank buys government bonds on the open market, what happens to the money supply?",
            options: [
              "Money supply decreases",
              "Money supply increases",
              "Interest rates rise immediately",
              "Bank reserves are frozen",
            ],
            correctAnswer: "Money supply increases",
            explanation:
              "Buying bonds injects reserves into the banking system, expanding the money supply and lowering short-term interest rates.",
            citation: {
              id: "cit-econ-q1",
              sourceId: "src-econ-1",
              sourceName: "Lecture_06_Monetary_Policy.pdf",
              page: 12,
              excerpt:
                "Open market purchases expand the monetary base by crediting bank reserve accounts.",
            },
          },
          {
            id: "q-econ-2",
            type: "tf",
            prompt:
              "An increase in government spending shifts the IS curve to the right.",
            options: ["True", "False"],
            correctAnswer: "True",
            explanation:
              "Higher autonomous spending raises equilibrium output at every given interest rate.",
            citation: {
              id: "cit-econ-q2",
              sourceId: "src-econ-2",
              sourceName: "IS_LM_Model_Summary.pdf",
              page: 5,
              excerpt:
                "Expansionary fiscal policy shifts IS rightward by ΔG × multiplier.",
            },
          },
        ],
      },
    ],
    messages: [
      {
        id: "msg-econ-1",
        role: "user",
        content: "What is the liquidity trap in the IS-LM model?",
        timestamp: "4:20 PM",
      },
      {
        id: "msg-econ-2",
        role: "assistant",
        content:
          "In a liquidity trap, nominal interest rates approach zero so money and short-term bonds become near-perfect substitutes. The LM curve flattens, making conventional monetary expansion largely ineffective while fiscal policy gains potency.",
        citations: [
          {
            id: "cit-econ-m1",
            sourceId: "src-econ-2",
            sourceName: "IS_LM_Model_Summary.pdf",
            page: 17,
            excerpt:
              "At the zero lower bound, the LM curve becomes horizontal and monetary shifts fail to lower r.",
          },
        ],
        timestamp: "4:20 PM",
      },
    ],
  },
  {
    id: "law-105",
    title: "Constitutional Law",
    courseCode: "LAW-105",
    subject: "Law",
    mastery: 61,
    updatedAt: "3 days ago",
    sources: [
      {
        id: "src-law-1",
        name: "Casebook_Commerce_Clause.pdf",
        pages: 64,
        uploadedAt: "6 days ago",
        activeInContext: true,
        snippetPreview:
          "Under United States v. Lopez, Congress may regulate channels, instrumentalities, and activities substantially affecting interstate commerce.",
      },
    ],
    quizzes: [
      {
        id: "quiz-law-1",
        title: "Federalism & Commerce Clause Check",
        difficulty: "exam-hard",
        score: 61,
        totalQuestions: 2,
        createdAt: "4 days ago",
        questions: [
          {
            id: "q-law-1",
            type: "mcq",
            prompt:
              "Which case first set modern limits on Congress's Commerce Clause power?",
            options: [
              "Marbury v. Madison",
              "United States v. Lopez",
              "Brown v. Board of Education",
              "Miranda v. Arizona",
            ],
            correctAnswer: "United States v. Lopez",
            explanation:
              "In Lopez (1995), the Supreme Court held that carrying a firearm near a school did not substantially affect interstate commerce.",
            citation: {
              id: "cit-law-q1",
              sourceId: "src-law-1",
              sourceName: "Casebook_Commerce_Clause.pdf",
              page: 29,
              excerpt:
                "Lopez identified three broad categories of activity Congress may regulate under the Commerce Clause.",
            },
          },
          {
            id: "q-law-2",
            type: "tf",
            prompt:
              "Strict scrutiny requires a law to be narrowly tailored to serve a compelling government interest.",
            options: ["True", "False"],
            correctAnswer: "True",
            explanation:
              "Strict scrutiny is the highest standard of judicial review applied to fundamental rights and suspect classifications.",
            citation: {
              id: "cit-law-q2",
              sourceId: "src-law-1",
              sourceName: "Casebook_Commerce_Clause.pdf",
              page: 41,
              excerpt:
                "Strict scrutiny demands both a compelling interest and narrow tailoring.",
            },
          },
        ],
      },
    ],
    messages: [
      {
        id: "msg-law-1",
        role: "assistant",
        content:
          "Ready to review Constitutional Law. Ask about the Commerce Clause categories, federalism limits, or judicial scrutiny tiers.",
        citations: [
          {
            id: "cit-law-m1",
            sourceId: "src-law-1",
            sourceName: "Casebook_Commerce_Clause.pdf",
            page: 1,
            excerpt:
              "Course overview covering Article I powers and judicial review standards.",
          },
        ],
        timestamp: "9:00 AM",
      },
    ],
  },
  {
    id: "cs-101",
    title: "Data Structures",
    courseCode: "CS-101",
    subject: "Computer Science",
    mastery: 91,
    updatedAt: "4 hours ago",
    sources: [
      {
        id: "src-cs-1",
        name: "Lecture_09_Trees_and_Heaps.pdf",
        pages: 36,
        uploadedAt: "2 days ago",
        activeInContext: true,
        snippetPreview:
          "A binary heap supports insert and extract-min in O(log n) time and peek in O(1) time using an array representation.",
      },
      {
        id: "src-cs-2",
        name: "Recitation_Graph_Traversals.pdf",
        pages: 28,
        uploadedAt: "5 days ago",
        activeInContext: true,
        snippetPreview:
          "Breadth-first search uses a queue and finds shortest paths in unweighted graphs in O(V + E) time.",
      },
    ],
    quizzes: [
      {
        id: "quiz-cs-1",
        title: "Heaps & Graph Traversals",
        difficulty: "standard",
        score: 91,
        totalQuestions: 2,
        createdAt: "Yesterday",
        questions: [
          {
            id: "q-cs-1",
            type: "mcq",
            prompt:
              "What is the time complexity of finding the minimum element in a min-heap?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
            correctAnswer: "O(1)",
            explanation:
              "The minimum element is always stored at the root of the min-heap (index 0).",
            citation: {
              id: "cit-cs-q1",
              sourceId: "src-cs-1",
              sourceName: "Lecture_09_Trees_and_Heaps.pdf",
              page: 9,
              excerpt: "peek() returns heap[0] in constant O(1) time.",
            },
          },
          {
            id: "q-cs-2",
            type: "mcq",
            prompt:
              "Which data structure powers standard Breadth-First Search (BFS)?",
            options: ["Stack", "Queue", "Min-Heap", "Hash Set only"],
            correctAnswer: "Queue",
            explanation:
              "A FIFO queue ensures vertices are explored level by level in order of distance from the source.",
            citation: {
              id: "cit-cs-q2",
              sourceId: "src-cs-2",
              sourceName: "Recitation_Graph_Traversals.pdf",
              page: 4,
              excerpt:
                "BFS enqueues unvisited neighbors to guarantee shortest unweighted paths.",
            },
          },
        ],
      },
    ],
    messages: [
      {
        id: "msg-cs-1",
        role: "assistant",
        content:
          "You're at 91% mastery in Data Structures. Want a quick quiz on graph traversals or heapify runtime proofs?",
        citations: [
          {
            id: "cit-cs-m1",
            sourceId: "src-cs-2",
            sourceName: "Recitation_Graph_Traversals.pdf",
            page: 4,
            excerpt:
              "BFS and DFS both run in O(V + E) time using adjacency lists.",
          },
        ],
        timestamp: "11:05 AM",
      },
    ],
  },
];

export const INITIAL_WEAK_TOPICS: WeakTopic[] = [
  {
    id: "wt-1",
    topic: "Commerce Clause Limits",
    studySetId: "law-105",
    studySetTitle: "Constitutional Law",
    mastery: 52,
  },
  {
    id: "wt-2",
    topic: "IS-LM Liquidity Trap",
    studySetId: "econ-201",
    studySetTitle: "Macroeconomics",
    mastery: 64,
  },
  {
    id: "wt-3",
    topic: "Nernst & GHK Equation",
    studySetId: "bio-204",
    studySetTitle: "Molecular Biology",
    mastery: 68,
  },
];

export const INITIAL_MASTERY_HISTORY: MasteryPoint[] = [
  { day: "Mon", score: 62 },
  { day: "Tue", score: 66 },
  { day: "Wed", score: 70 },
  { day: "Thu", score: 69 },
  { day: "Fri", score: 74 },
  { day: "Sat", score: 76 },
  { day: "Sun", score: 78 },
];
