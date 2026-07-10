import { Rocket, TrendingUp, HeartHandshake, Workflow, Timer, Database, ShieldCheck, BarChart2, Bell, Users, BookOpen, CreditCard } from "lucide-react";

const COLORS = {
  chalkboard: "#0A1628",
  chalkboardDark: "#020610",
  paper: "#F2F5FA",
  card: "#FFFFFF",
  chalkYellow: "#2563EB",
  ink: "#0F172A",
  inkSoft: "rgba(15,23,42,0.68)",
  ruled: "#1D4ED8",
  chalkWhite: "#FFFFFF",
  chalkWhiteSoft: "rgba(255,255,255,0.78)",
};

const ADVANTAGES = [
  {
    icon: Rocket,
    title: "A Step Toward a Smarter Campus",
    desc: "Built on cloud technology, the system brings virtual classrooms to any desktop or phone. School records stay organised and accurate, backed by support that's available around the clock.",
  },
  {
    icon: TrendingUp,
    title: "Higher Productivity, Less Effort",
    desc: "Routine work that once took hours now takes minutes. Less manual effort and fewer errors mean staff can focus on what actually moves academic goals forward.",
  },
  {
    icon: HeartHandshake,
    title: "Closer Student–Teacher Collaboration",
    desc: "Teaching extends beyond the classroom walls. Teachers assign homework, clear doubts, and share feedback online, keeping every student's progress visible and supported.",
  },
  {
    icon: Workflow,
    title: "One Automated System, Lighter Workload",
    desc: "Fee collection, attendance, and daily admin tasks run through a single automated workflow, freeing staff, teachers, and parents from repetitive manual work.",
  },
  {
    icon: Timer,
    title: "Faster Operations, Lower Communication Costs",
    desc: "Administrative tasks move with fewer delays and fewer errors. Routine communication between school and home happens digitally, cutting both time and cost.",
  },
  {
    icon: Database,
    title: "One Centralized Database",
    desc: "Every school record lives in a single, secure source of truth — easy to access, simple to update, and consistent across every department.",
  },
  {
    icon: ShieldCheck,
    title: "Robust Data Security & Compliance",
    desc: "Student and staff data is protected with role-based access controls and encrypted storage, ensuring privacy compliance and peace of mind for every stakeholder.",
  },
  {
    icon: BarChart2,
    title: "Real-Time Reports & Insights",
    desc: "Instant dashboards surface attendance trends, exam results, and fee collection at a glance — giving administrators the data they need to make timely, informed decisions.",
  },
  {
    icon: Bell,
    title: "Instant Notifications & Alerts",
    desc: "Push notifications and SMS alerts keep parents and students up to date on exam schedules, fee dues, and school announcements the moment they're issued.",
  },
  {
    icon: Users,
    title: "Seamless Parent Engagement",
    desc: "A dedicated parent portal gives families real-time visibility into attendance, grades, and school events — strengthening the home–school partnership without extra admin overhead.",
  },
  {
    icon: BookOpen,
    title: "Structured Curriculum Management",
    desc: "Teachers plan lessons, map them to learning outcomes, and share resources digitally — keeping the curriculum consistent, traceable, and aligned across every class and grade.",
  },
  {
    icon: CreditCard,
    title: "Hassle-Free Online Fee Payment",
    desc: "Parents pay fees through a secure online gateway at any time. Automated receipts and ledger updates remove manual reconciliation and reduce the risk of payment errors.",
  },
];

function ChalkBadge({ Icon }) {
  return (
    <div
      className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
      style={{ border: `2px dashed ${COLORS.chalkYellow}` }}
    >
      <Icon size={24} strokeWidth={1.75} style={{ color: COLORS.ink }} />
    </div>
  );
}

function AdvantageCard({ icon, title, desc }) {
  return (
    <div
      className="relative rounded-lg p-7 transition-transform duration-200 hover:-translate-y-1"
      style={{
        backgroundColor: COLORS.card,
        boxShadow: "0 1px 2px rgba(15,23,42,0.07), 0 8px 24px rgba(15,23,42,0.08)",
        backgroundImage: `repeating-linear-gradient(transparent 0px, transparent 30px, rgba(37,99,235,0.12) 31px)`,
      }}
    >
      <ChalkBadge Icon={icon} />
      <h3
        className="mt-5 mb-2 text-lg font-semibold"
        style={{ color: COLORS.ink, fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: COLORS.inkSoft }}>
        {desc}
      </p>
    </div>
  );
}

export default function SchoolERPAdvantages() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
      `}</style>

      {/* ---------- BANNER ---------- */}
      <section
        className="relative overflow-hidden px-6 py-20 sm:py-24"
        style={{
          background: `linear-gradient(160deg, ${COLORS.chalkboard} 0%, ${COLORS.chalkboardDark} 100%)`,
        }}
      >
        {/* faint chalk dust texture */}
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 20%, white 0, transparent 1.5px), radial-gradient(circle at 80% 35%, white 0, transparent 1.5px), radial-gradient(circle at 35% 75%, white 0, transparent 1.5px), radial-gradient(circle at 65% 85%, white 0, transparent 1.5px), radial-gradient(circle at 92% 65%, white 0, transparent 1.5px)",
            backgroundSize: "100% 100%",
          }}
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <span
            className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-5"
            style={{ color: COLORS.chalkYellow }}
          >
            Why School ERP
          </span>

          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6"
            style={{ color: COLORS.chalkWhite, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Advantages &amp; Benefits of{" "}
            <span style={{ borderBottom: `3px dashed ${COLORS.chalkYellow}` }}>School ERP</span>
          </h1>

          <p
            className="text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-9"
            style={{ color: COLORS.chalkWhiteSoft }}
          >
            A cloud-based ERP built for the whole academic community — administrators steering
            daily operations, teachers shaping lessons, students tracking progress, and parents
            staying in the loop. One platform, run with less effort and more clarity.
          </p>

          <button
            type="button"
            className="px-7 py-3 rounded-full text-sm font-semibold transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              backgroundColor: COLORS.chalkYellow,
              color: COLORS.chalkboardDark,
              outlineColor: COLORS.chalkYellow,
            }}
          >
            Book a Free Demo
          </button>
        </div>
      </section>

      {/* ---------- BENEFITS GRID ---------- */}
      <section className="px-6 py-20" style={{ backgroundColor: COLORS.paper }}>
        <div className="max-w-6xl mx-auto">
          <p
            className="text-center text-sm font-semibold tracking-[0.18em] uppercase mb-12"
            style={{ color: COLORS.ruled }}
          >
            Twelve ways a connected school runs better
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {ADVANTAGES.map((item) => (
              <AdvantageCard key={item.title} icon={item.icon} title={item.title} desc={item.desc} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
