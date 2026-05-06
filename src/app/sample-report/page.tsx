import { ArrowLeft, CheckCircle2, FileText, Gauge, MapPinned, Target, Workflow } from "lucide-react";
import Link from "next/link";

const fixes = [
  "Add a clear above-the-fold booking action on the website.",
  "Refresh Google Business Profile services and photos.",
  "Create one page for the highest-margin service.",
  "Ask recent satisfied customers for reviews using a simple follow-up message.",
  "Track calls and form submissions weekly for 30 days.",
];

export default function SampleReportPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f6] text-[#101614]">
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#147d6f]">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to OpportunityAtlas
        </Link>
        <div className="mt-8 rounded-[8px] border border-[#dfe5df] bg-white p-6 shadow-xl shadow-[#26332d]/8 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e3e9e5] pb-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#147d6f]">
                Sample report template
              </p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
                Business Opportunity Audit for Harbor Street Dental
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#53605b]">
                This is placeholder content showing the type of report a client could receive.
                It is not a real client audit and does not claim verified business results.
              </p>
            </div>
            <span className="rounded-[8px] bg-[#fff4df] px-3 py-2 text-sm font-semibold text-[#a46715]">
              Demo only
            </span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <Metric icon={Gauge} label="Opportunity score" value="91/100" />
            <Metric icon={MapPinned} label="Local visibility" value="Strong" />
            <Metric icon={Target} label="Conversion gap" value="High" />
            <Metric icon={Workflow} label="Action window" value="30 days" />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <section className="rounded-[8px] border border-[#dfe5df] bg-[#fbfcfa] p-6">
              <FileText className="h-6 w-6 text-[#147d6f]" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-semibold">Executive summary</h2>
              <p className="mt-4 text-sm leading-7 text-[#53605b]">
                The business has strong reputation signals but loses momentum when customers
                try to book or compare services. The first improvement area is conversion
                clarity: make services, proof, contact options, and booking steps easier to
                understand in under 30 seconds.
              </p>
            </section>
            <section className="rounded-[8px] border border-[#dfe5df] bg-white p-6">
              <h2 className="text-2xl font-semibold">Priority fix list</h2>
              <div className="mt-5 grid gap-3">
                {fixes.map((fix) => (
                  <div key={fix} className="flex gap-3 rounded-[8px] bg-[#f5f7f5] p-3 text-sm text-[#53605b]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#147d6f]" aria-hidden="true" />
                    <span>{fix}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-8 rounded-[8px] bg-[#101614] p-6 text-white">
            <h2 className="text-2xl font-semibold">30-day action path</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                ["Week 1", "Fix website hero message, phone CTA, and booking path."],
                ["Week 2", "Update profile services, photos, and review request process."],
                ["Weeks 3-4", "Publish one service page and track calls/forms weekly."],
              ].map(([label, text]) => (
                <div key={label} className="rounded-[8px] border border-white/12 bg-white/6 p-4">
                  <p className="font-semibold text-[#8be0d0]">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-white/68">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gauge;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[8px] border border-[#dfe5df] bg-[#fbfcfa] p-4">
      <Icon className="h-5 w-5 text-[#147d6f]" aria-hidden="true" />
      <p className="mt-3 text-sm text-[#66736e]">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}
