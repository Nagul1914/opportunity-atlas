import { ArrowLeft, Clock3, FileCheck2, Inbox, Users } from "lucide-react";
import Link from "next/link";

const requests = [
  {
    business: "Harbor Street Dental",
    packageName: "Growth Audit",
    status: "Reviewing",
    priority: "High",
    owner: "Sample Owner",
  },
  {
    business: "Metroline Auto Repair",
    packageName: "Opportunity Snapshot",
    status: "Needs research",
    priority: "Medium",
    owner: "Sample Owner",
  },
  {
    business: "Northbridge Catering Co.",
    packageName: "Market Desk",
    status: "Report draft",
    priority: "Medium",
    owner: "Sample Owner",
  },
];

export default function AdminDemoPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f6] text-[#101614]">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#147d6f]">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to OpportunityAtlas
        </Link>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#147d6f]">
              Mock admin dashboard
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Audit request command center
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#53605b]">
              Demo-only dashboard showing how future saved requests, report status, and
              client follow-up could work after adding a database and authentication.
            </p>
          </div>
          <span className="rounded-[8px] bg-[#fff4df] px-3 py-2 text-sm font-semibold text-[#a46715]">
            Demo data only
          </span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <Metric icon={Inbox} label="New requests" value="8" />
          <Metric icon={Clock3} label="In review" value="5" />
          <Metric icon={FileCheck2} label="Reports ready" value="3" />
          <Metric icon={Users} label="Pilot leads" value="21" />
        </div>

        <div className="mt-8 overflow-hidden rounded-[8px] border border-[#dfe5df] bg-white">
          <div className="grid grid-cols-1 gap-3 border-b border-[#e1e7e3] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#66736e] md:grid-cols-[1fr_0.8fr_0.7fr_0.6fr_0.8fr]">
            <span>Business</span>
            <span>Owner</span>
            <span>Package</span>
            <span>Priority</span>
            <span>Status</span>
          </div>
          {requests.map((request) => (
            <div
              key={request.business}
              className="grid grid-cols-1 gap-2 border-b border-[#edf1ee] px-4 py-4 last:border-b-0 md:grid-cols-[1fr_0.8fr_0.7fr_0.6fr_0.8fr]"
            >
              <strong>{request.business}</strong>
              <span className="text-sm text-[#53605b]">{request.owner}</span>
              <span className="text-sm text-[#53605b]">{request.packageName}</span>
              <span className="text-sm font-semibold text-[#a46715]">{request.priority}</span>
              <span className="w-fit rounded-[8px] bg-[#edf5f2] px-2.5 py-1 text-xs font-semibold text-[#147d6f]">
                {request.status}
              </span>
            </div>
          ))}
        </div>

        <section className="mt-8 rounded-[8px] bg-[#101614] p-6 text-white">
          <h2 className="text-2xl font-semibold">Future production flow</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ["Capture", "Save requests securely with authenticated client and admin accounts."],
              ["Manage", "Track audit status, notes, report drafts, and follow-up timing."],
              ["Deliver", "Send PDF reports, payment links, and implementation options."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-[8px] border border-white/12 bg-white/6 p-4">
                <p className="font-semibold text-[#8be0d0]">{title}</p>
                <p className="mt-2 text-sm leading-6 text-white/68">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Inbox;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[8px] border border-[#dfe5df] bg-white p-5">
      <Icon className="h-5 w-5 text-[#147d6f]" aria-hidden="true" />
      <p className="mt-3 text-sm text-[#66736e]">{label}</p>
      <p className="mt-1 text-3xl font-semibold">{value}</p>
    </div>
  );
}
