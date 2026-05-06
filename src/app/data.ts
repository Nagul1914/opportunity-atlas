import {
  BarChart3,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  Database,
  FileText,
  Gauge,
  HandCoins,
  Landmark,
  LineChart,
  LockKeyhole,
  MapPinned,
  MessageSquareText,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from "lucide-react";

export const navigation = [
  { label: "Audit", href: "#platform" },
  { label: "Deliverable", href: "#deliverable" },
  { label: "How it works", href: "#revenue" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Pricing", href: "#pricing" },
  { label: "Sample Report", href: "/sample-report" },
];

export const heroMetrics = [
  { label: "Priority fixes in starter audit", value: "5" },
  { label: "Action plan window", value: "30 days" },
  { label: "Entry audit price", value: "$79" },
];

export const productPillars = [
  {
    icon: MapPinned,
    title: "Local visibility review",
    text: "Review how customers find your business across search, maps, website, reviews, and local competitors.",
  },
  {
    icon: Gauge,
    title: "Opportunity score",
    text: "Summarize the biggest gaps into a simple score so owners can see what needs attention first.",
  },
  {
    icon: Workflow,
    title: "Practical action plan",
    text: "Deliver clear next steps for visibility, lead flow, customer trust, and conversion improvements.",
  },
  {
    icon: BarChart3,
    title: "Owner-ready report",
    text: "Package findings in plain business language that can be used for internal decisions or vendor conversations.",
  },
];

export const useCases = [
  {
    icon: HandCoins,
    title: "Restaurants and cafes",
    text: "Find missing local visibility, menu friction, weak review signals, and easy conversion improvements.",
  },
  {
    icon: Landmark,
    title: "Clinics and wellness offices",
    text: "Identify trust gaps, booking friction, map presence issues, and competitor positioning opportunities.",
  },
  {
    icon: Target,
    title: "Contractors and trades",
    text: "Spot where stronger proof, local pages, reviews, and follow-up systems can produce better inquiries.",
  },
  {
    icon: Building2,
    title: "Auto shops, salons, and local services",
    text: "Compare online presence against nearby competitors and prioritize fixes that owners can actually execute.",
  },
];

export const reportDeliverables = [
  {
    icon: FileText,
    title: "Executive summary",
    text: "A short business-owner summary explaining the biggest gaps, why they matter, and what should happen first.",
  },
  {
    icon: MapPinned,
    title: "Local visibility check",
    text: "Review of public-facing search, map, website, review, and competitor signals that influence customer trust.",
  },
  {
    icon: Gauge,
    title: "Opportunity score",
    text: "A simple score that helps the owner compare urgency across visibility, trust, conversion, and follow-up gaps.",
  },
  {
    icon: Target,
    title: "Priority fix list",
    text: "A ranked set of actions, starting with the easiest fixes that can improve calls, inquiries, and credibility.",
  },
  {
    icon: Workflow,
    title: "30-day action path",
    text: "A practical timeline for what to fix this week, this month, and what can wait until later.",
  },
  {
    icon: MessageSquareText,
    title: "Follow-up options",
    text: "Clear next steps if the owner wants help implementing website, profile, review, or lead-flow improvements.",
  },
];

export const sampleLeads = [
  {
    company: "Harbor Street Dental",
    sector: "Healthcare services",
    location: "Tampa, FL",
    score: 91,
    signal: "Strong reputation, but booking and conversion signals are weak.",
    need: "Booking flow + website clarity",
    value: "High priority",
    status: "Sample",
  },
  {
    company: "Metroline Auto Repair",
    sector: "Automotive",
    location: "Phoenix, AZ",
    score: 84,
    signal: "Good demand nearby, but listings and service pages look inconsistent.",
    need: "Map profile + service pages",
    value: "Medium-high",
    status: "Sample",
  },
  {
    company: "Northbridge Catering Co.",
    sector: "Hospitality",
    location: "Charlotte, NC",
    score: 79,
    signal: "Seasonal demand opportunity, but proof and inquiry flow need tightening.",
    need: "Local proof + inquiry flow",
    value: "Medium",
    status: "Sample",
  },
];

export const revenueModels = [
  {
    icon: CircleDollarSign,
    title: "1. Request",
    text: "The owner shares their business details, location, current link, and biggest growth challenge.",
    amount: "No database stored in this version",
  },
  {
    icon: FileText,
    title: "2. Review",
    text: "Nagul reviews public visibility, competitor positioning, conversion gaps, and practical growth opportunities.",
    amount: "Manual quality control",
  },
  {
    icon: MessageSquareText,
    title: "3. Report",
    text: "The client receives a focused audit with priority fixes, a 30-day action path, and optional follow-up support.",
    amount: "Delivered by email",
  },
];

export const trustItems = [
  {
    icon: ShieldCheck,
    title: "Public-data posture",
    text: "Audits are based on information owners submit plus public-facing business visibility signals.",
  },
  {
    icon: LockKeyhole,
    title: "No app storage yet",
    text: "The current request form opens an email draft and does not save client submissions in a database.",
  },
  {
    icon: ClipboardCheck,
    title: "Decision clarity",
    text: "Reports should explain the reason behind each recommendation so owners know exactly what to fix.",
  },
];

export const pricingPlans = [
  {
    name: "Opportunity Snapshot",
    price: "$79",
    cadence: "one-time report",
    description: "For one local business that needs a fast, practical visibility review.",
    features: ["One business review", "Online visibility check", "5 priority fixes", "Plain-language summary"],
  },
  {
    name: "Growth Audit",
    price: "$130",
    cadence: "one-time report",
    description: "For owners who want a deeper plan and competitor context.",
    features: ["Everything in Snapshot", "Competitor comparison", "30-day action plan", "Growth opportunity score"],
    highlighted: true,
  },
  {
    name: "Market Desk",
    price: "$380",
    cadence: "custom report",
    description: "For multi-location businesses or owners entering a local market.",
    features: ["Multi-location review", "Local market opportunity map", "Priority ranking", "Follow-up strategy call"],
  },
];

export const architecture = [
  {
    icon: Database,
    title: "Backend later",
    text: "Add saved requests, client workspaces, report delivery history, and secure admin review queues.",
  },
  {
    icon: LineChart,
    title: "Analytics later",
    text: "Add real scoring rules, competitor benchmarks, visibility trend tracking, and report export tools.",
  },
  {
    icon: Users,
    title: "Payments later",
    text: "Add Stripe checkout once the first report offer and delivery workflow are validated.",
  },
  {
    icon: CheckCircle2,
    title: "Quality layer",
    text: "Keep sample data labeled, recommendations explainable, and client details handled with care.",
  },
];
