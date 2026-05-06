import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Filter,
  LockKeyhole,
  Mail,
  MapPinned,
  Phone,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { MarketOpportunityChart, PipelineMixChart } from "@/components/atlas-charts";
import { RequestReportForm } from "@/components/request-report-form";
import {
  architecture,
  heroMetrics,
  navigation,
  pricingPlans,
  productPillars,
  reportDeliverables,
  revenueModels,
  sampleLeads,
  trustItems,
  useCases,
} from "./data";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8f6] text-[#101614]">
      <Header />
      <Hero />
      <ProductPillars />
      <UseCases />
      <ReportDeliverableSection />
      <DashboardPreview />
      <RevenueSection />
      <ArchitectureSection />
      <PricingSection />
      <FinalCta />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dfe5df] bg-[#f7f8f6]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="OpportunityAtlas home">
          <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#101614] text-white">
            <MapPinned size={20} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight">OpportunityAtlas</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#53605b] md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[#101614]">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#demo"
          className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#147d6f] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#10695e]"
        >
          Request audit
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="absolute inset-0 metric-grid opacity-70" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.96fr_1.04fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#c9d7d1] bg-white px-3 py-2 text-sm font-medium text-[#147d6f] shadow-sm">
            <Sparkles size={16} aria-hidden="true" />
            Demo project / pilot interest only
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-[#101614] sm:text-6xl lg:text-7xl">
            Find the gaps that are stopping your local business from getting better customers.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#53605b]">
            OpportunityAtlas by Nagul Meera Shaik gives small business owners a practical
            opportunity audit: local visibility, competitor position, trust signals, and a
            clear action plan you can use right away.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#101614] px-5 text-sm font-semibold text-white transition hover:bg-[#25302c]"
            >
              Request your business audit
              <ChevronRight size={17} aria-hidden="true" />
            </a>
            <a
              href="#dashboard"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[#cbd5cf] bg-white px-5 text-sm font-semibold text-[#101614] transition hover:border-[#147d6f]"
            >
              See sample dashboard
            </a>
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/sample-report"
              className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[#cbd5cf] bg-white px-4 text-sm font-semibold text-[#101614] transition hover:border-[#147d6f]"
            >
              View sample report
            </Link>
            <Link
              href="/admin-demo"
              className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[#cbd5cf] bg-white px-4 text-sm font-semibold text-[#101614] transition hover:border-[#147d6f]"
            >
              View admin demo
            </Link>
          </div>
          <p className="mt-4 max-w-2xl rounded-[8px] border border-[#dfe5df] bg-white/80 px-4 py-3 text-sm leading-6 text-[#66736e]">
            Passive validation note: this MVP collects pilot interest by email only. No
            payment, login, or stored client database is active in this version.
          </p>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="border-l border-[#cbd5cf] pl-4">
                <div className="text-2xl font-semibold text-[#101614]">{metric.value}</div>
                <div className="mt-1 text-xs leading-5 text-[#66736e]">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
        <HeroConsole />
      </div>
    </section>
  );
}

function HeroConsole() {
  return (
    <div className="noise-panel relative rounded-[8px] border border-[#d7dfd9] p-3 shadow-2xl shadow-[#26332d]/15">
      <div className="rounded-[8px] border border-[#d8e1dc] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6ebe7] p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#147d6f]">
              Sample audit workspace
            </p>
            <h2 className="mt-1 text-xl font-semibold">Tampa healthcare opportunity audit</h2>
          </div>
          <span className="rounded-[8px] bg-[#ecf8f5] px-3 py-2 text-xs font-semibold text-[#147d6f]">
            Placeholder data
          </span>
        </div>
        <div className="grid gap-4 p-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[8px] border border-[#e2e8e3] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Search size={16} aria-hidden="true" />
              Search criteria
            </div>
            <div className="mt-4 space-y-3 text-sm">
              {["Healthcare services", "15-mile radius", "Booking friction", "Weak conversion presence"].map(
                (item) => (
                  <div key={item} className="flex items-center justify-between rounded-[8px] bg-[#f5f7f5] px-3 py-2">
                    <span className="text-[#53605b]">{item}</span>
                    <Check size={15} className="text-[#147d6f]" aria-hidden="true" />
                  </div>
                ),
              )}
            </div>
            <div className="mt-5 rounded-[8px] bg-[#101614] p-4 text-white">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/65">Priority score</span>
                <TrendingUp size={17} aria-hidden="true" />
              </div>
              <div className="mt-4 text-5xl font-semibold">91</div>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Strong fit for a practical growth audit and 30-day improvement plan.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {sampleLeads.map((lead) => (
              <div key={lead.company} className="rounded-[8px] border border-[#e2e8e3] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">{lead.company}</h3>
                    <p className="mt-1 text-sm text-[#66736e]">
                      {lead.sector} - {lead.location}
                    </p>
                  </div>
                  <span className="rounded-[8px] bg-[#fff4df] px-2.5 py-1 text-xs font-semibold text-[#a46715]">
                    {lead.score}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#53605b]">{lead.signal}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                  <span className="rounded-[8px] bg-[#edf5f2] px-2.5 py-1 text-[#147d6f]">{lead.need}</span>
                  <span className="rounded-[8px] bg-[#f4f1f7] px-2.5 py-1 text-[#704567]">{lead.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductPillars() {
  return (
    <section id="platform" className="border-y border-[#dfe5df] bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Platform"
          title="Built for owners who know something is lagging, but need the exact next move."
          text="Most local businesses do not need another vague marketing pitch. They need a clear review of what customers see, where trust breaks down, and which fixes matter first."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {productPillars.map((pillar) => (
            <FeatureBlock key={pillar.title} {...pillar} />
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionIntro
            eyebrow="Client value"
            title="Focused on businesses that depend on local trust and repeat customer flow."
            text="The first version is best for service businesses where Google visibility, reviews, booking flow, website clarity, and local comparison can quickly affect revenue."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {useCases.map((item) => (
              <FeatureBlock key={item.title} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReportDeliverableSection() {
  return (
    <section id="deliverable" className="border-y border-[#dfe5df] bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionIntro
              eyebrow="What clients receive"
              title="A business audit report that turns confusion into a short action list."
              text="The deliverable is designed for busy owners. It avoids technical overload and focuses on what can improve visibility, trust, inquiries, and customer conversion."
            />
            <div className="mt-7 rounded-[8px] border border-[#dfe5df] bg-[#fbfcfa] p-5">
              <p className="text-sm font-semibold text-[#101614]">Delivery expectation</p>
              <p className="mt-2 text-sm leading-7 text-[#53605b]">
                The current website collects the request by email. Nagul can then manually
                review the business and deliver the report by email, keeping the first
                version simple and reliable.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reportDeliverables.map((item) => (
              <FeatureBlock key={item.title} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <section id="dashboard" className="bg-[#101614] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8be0d0]">
              Dashboard preview
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Show the owner what is working, what is weak, and what to fix first.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              This sample dashboard demonstrates how OpportunityAtlas can package public
              business research into an owner-ready audit: visibility signals, opportunity
              mix, priority fixes, and explainable recommendations.
            </p>
            <div className="mt-7 rounded-[8px] border border-white/12 bg-white/6 p-4 text-sm leading-7 text-white/72">
              Sample data is clearly labeled. A production version would connect to approved
              business data sources, CRM tools, billing, and authenticated workspaces.
            </div>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[8px] border border-white/12 bg-white p-5 text-[#101614]">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Opportunity by sector</h3>
                    <p className="text-sm text-[#66736e]">Sample score index</p>
                  </div>
                  <Filter size={18} className="text-[#147d6f]" aria-hidden="true" />
                </div>
                <MarketOpportunityChart />
              </div>
              <div className="rounded-[8px] border border-white/12 bg-white p-5 text-[#101614]">
                <h3 className="font-semibold">Pipeline mix</h3>
                <p className="text-sm text-[#66736e]">Sample revenue category</p>
                <PipelineMixChart />
              </div>
            </div>
            <div className="overflow-hidden rounded-[8px] border border-white/12 bg-white text-[#101614]">
              <div className="grid grid-cols-[1.1fr_0.9fr_0.6fr_0.6fr] gap-3 border-b border-[#e1e7e3] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#66736e]">
                <span>Business</span>
                <span>Need</span>
                <span>Priority</span>
                <span>Status</span>
              </div>
              {sampleLeads.map((lead) => (
                <div
                  key={lead.company}
                  className="grid grid-cols-1 gap-2 border-b border-[#edf1ee] px-4 py-4 last:border-b-0 sm:grid-cols-[1.1fr_0.9fr_0.6fr_0.6fr] sm:gap-3"
                >
                  <div>
                    <div className="font-semibold">{lead.company}</div>
                    <div className="text-sm text-[#66736e]">{lead.location}</div>
                  </div>
                  <div className="text-sm text-[#53605b]">{lead.need}</div>
                  <div className="font-semibold">{lead.value}</div>
                  <div>
                    <span className="rounded-[8px] bg-[#edf5f2] px-2.5 py-1 text-xs font-semibold text-[#147d6f]">
                      {lead.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RevenueSection() {
  return (
    <section id="revenue" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="How this can earn"
          title="A simple report workflow you can sell before building a full SaaS backend."
          text="This keeps the first paid service practical: collect the request, review the business manually, deliver the report by email, then offer follow-up help if needed."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {revenueModels.map((model) => (
            <div key={model.title} className="rounded-[8px] border border-[#dfe5df] bg-[#fbfcfa] p-6">
              <model.icon className="h-6 w-6 text-[#147d6f]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{model.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#53605b]">{model.text}</p>
              <div className="mt-5 font-mono text-sm font-semibold text-[#a46715]">{model.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <SectionIntro
              eyebrow="Production roadmap"
              title="Start manual and professional, then add automation when demand is proven."
              text="The current build is a client-facing service website with sample data. The production path can add payments, saved requests, report history, and real scoring tools."
            />
            <div className="mt-7 flex items-center gap-3 rounded-[8px] border border-[#dfe5df] bg-white p-4 text-sm text-[#53605b]">
              <LockKeyhole size={18} className="text-[#147d6f]" aria-hidden="true" />
              Privacy note: this version opens an email draft and does not store client form
              submissions in the app.
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {architecture.map((item) => (
              <FeatureBlock key={item.title} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Commercial plans"
          title="Report pricing that is simple, clear, and easier for small owners to approve."
          text="These starter prices are positioned below common lead-intelligence software benchmarks while still keeping the service commercial and professional."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[8px] border p-6 ${
                plan.highlighted
                  ? "border-[#147d6f] bg-[#eef8f5] shadow-xl shadow-[#147d6f]/10"
                  : "border-[#dfe5df] bg-[#fbfcfa]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.highlighted ? (
                  <span className="rounded-[8px] bg-[#147d6f] px-2.5 py-1 text-xs font-semibold text-white">
                    Recommended
                  </span>
                ) : null}
              </div>
              <div className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-semibold">{plan.price}</span>
                <span className="pb-1 text-sm text-[#66736e]">{plan.cadence}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#53605b]">{plan.description}</p>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm">
                    <Check size={16} className="text-[#147d6f]" aria-hidden="true" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <a
                href="#demo"
                className={`mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[8px] text-sm font-semibold transition ${
                  plan.highlighted
                    ? "bg-[#147d6f] text-white hover:bg-[#10695e]"
                    : "border border-[#cbd5cf] bg-white text-[#101614] hover:border-[#147d6f]"
                }`}
              >
                Request this report
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="demo" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[8px] bg-[#101614] p-6 text-white sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-[8px] bg-white/10 px-3 py-2 text-sm font-semibold text-[#8be0d0]">
              <BriefcaseBusiness size={16} aria-hidden="true" />
              Request a report
            </div>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Let Nagul review your business and send the exact next steps.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">
              Share your business details and main challenge. The form opens a prefilled
              email so you can send the request directly to Nagul Meera Shaik without this
              website storing your submission.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href="mailto:nagul4191@gmail.com?subject=OpportunityAtlas%20Business%20Audit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-white px-4 text-sm font-semibold text-[#101614] transition hover:bg-[#eef8f5]"
              >
                <Mail size={16} aria-hidden="true" />
                nagul4191@gmail.com
              </a>
              <a
                href="tel:+12019208281"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-white/20 px-4 text-sm font-semibold text-white transition hover:border-[#8be0d0]"
              >
                <Phone size={16} aria-hidden="true" />
                +1 2019208281
              </a>
            </div>
            <div className="mt-8 space-y-4">
              {[
                "You receive a practical audit, not generic advice",
                "Demo project / pilot interest only",
                "Sample dashboard data is clearly labeled as placeholder data",
                "Your request is sent by email and is not saved in an app database",
                "Payments and login can be added after the service is validated",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <BadgeCheck className="mt-0.5 h-5 w-5 text-[#8be0d0]" aria-hidden="true" />
                  <span className="text-sm leading-6 text-white/72">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <RequestReportForm />
        </div>
        <div className="mt-10 grid gap-4 border-t border-white/12 pt-8 md:grid-cols-3">
          {trustItems.map((item) => (
            <div key={item.title}>
              <item.icon className="h-5 w-5 text-[#8be0d0]" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/62">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#147d6f]">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#101614] sm:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-[#53605b]">{text}</p>
    </div>
  );
}

function FeatureBlock({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[8px] border border-[#dfe5df] bg-white p-6">
      <Icon className="h-6 w-6 text-[#147d6f]" aria-hidden="true" />
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#53605b]">{text}</p>
    </div>
  );
}
