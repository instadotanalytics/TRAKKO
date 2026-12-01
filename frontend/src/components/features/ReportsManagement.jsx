import { useRef, useState } from "react";
import {
  BarChart3,
  CalendarDays,
  Users,
  Wallet,
  Clock3,
  FileSpreadsheet,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const reportTypes = [
  {
    id: "employees",
    shortLabel: "Employees",
    icon: Users,
    title: "Employee Reports",
    description: "Employee profiles, departments and workforce information.",
    overviewTitle: "Workforce Directory Overview",
    kpiOneLabel: "Employees",
    kpiOneValue: "248",
    kpiTwoLabel: "Departments",
    kpiTwoValue: "08",
    chartTitle: "Department Distribution",
    unit: "%",
    bars: [
      ["Ops", 85],
      ["Sales", 72],
      ["Tech", 64],
      ["HR", 48],
      ["Fin", 42],
      ["Field", 90],
      ["Admin", 38],
    ],
  },
  {
    id: "attendance",
    shortLabel: "Attendance",
    icon: CalendarDays,
    title: "Attendance Reports",
    description: "Daily attendance, absences and working hour summaries.",
    overviewTitle: "Weekly Workforce Overview",
    kpiOneLabel: "Employees",
    kpiOneValue: "248",
    kpiTwoLabel: "Attendance",
    kpiTwoValue: "87%",
    chartTitle: "Attendance Activity",
    unit: "%",
    bars: [
      ["Mon", 70],
      ["Tue", 85],
      ["Wed", 60],
      ["Thu", 90],
      ["Fri", 95],
      ["Sat", 55],
      ["Sun", 40],
    ],
  },
  {
    id: "payroll",
    shortLabel: "Payroll",
    icon: Wallet,
    title: "Payroll Reports",
    description: "Salary records, payslips and payroll summaries.",
    overviewTitle: "Payroll Summary Overview",
    kpiOneLabel: "Payslips",
    kpiOneValue: "248",
    kpiTwoLabel: "Processed",
    kpiTwoValue: "100%",
    chartTitle: "Monthly Payroll Cycles",
    unit: "%",
    bars: [
      ["May", 72],
      ["Jun", 78],
      ["Jul", 80],
      ["Aug", 84],
      ["Sep", 88],
      ["Oct", 92],
      ["Nov", 96],
    ],
  },
  {
    id: "timesheets",
    shortLabel: "Timesheets",
    icon: Clock3,
    title: "Timesheet Reports",
    description: "Daily, weekly and monthly timesheet records.",
    overviewTitle: "Timesheet Hours Overview",
    kpiOneLabel: "Logged Hrs",
    kpiOneValue: "1,940",
    kpiTwoLabel: "Approved",
    kpiTwoValue: "98%",
    chartTitle: "Weekly Logged Hours",
    unit: "%",
    bars: [
      ["Mon", 82],
      ["Tue", 90],
      ["Wed", 86],
      ["Thu", 92],
      ["Fri", 88],
      ["Sat", 48],
      ["Sun", 30],
    ],
  },
];

/* Smooth Catmull-Rom spline builder for SVG Area Chart */
const buildSplinePaths = (bars) => {
  const left = 22;
  const span = 306; // total width 350 -> 22..328
  const top = 26;
  const height = 84; // 26..110
  const baseLine = 122;

  const pts = bars.map(([label, val], i) => ({
    label,
    val,
    x: left + (i * span) / Math.max(1, bars.length - 1),
    y: top + height - (val / 100) * height,
  }));

  let line = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.min(116, Math.max(10, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.min(116, Math.max(10, p2.y - (p3.y - p1.y) / 6));

    line += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }

  const area = `${line} L ${pts[pts.length - 1].x} ${baseLine} L ${pts[0].x} ${baseLine} Z`;
  return { pts, line, area };
};

const SplineAreaChart = ({ bars, unit }) => {
  const peakIndex = bars.reduce(
    (best, item, idx) => (item[1] > bars[best][1] ? idx : best),
    0
  );
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const activeIdx = hoveredIdx !== null ? hoveredIdx : peakIndex;

  const { pts, line, area } = buildSplinePaths(bars);
  const activePt = pts[activeIdx] || pts[0];

  return (
    <div className="mt-4 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5 sm:p-4">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#536B89]">
          {hoveredIdx !== null ? "Selected:" : "Peak:"}{" "}
          <strong className="text-[#111827]">
            {activePt.label} &middot; {activePt.val}
            {unit}
          </strong>
        </span>
        <span className="text-[10px] font-medium text-[#8493A7]">
          Hover or tap points
        </span>
      </div>

      <svg
        viewBox="0 0 350 132"
        className="h-36 w-full overflow-visible sm:h-40"
        role="img"
        aria-label="Workforce trend area chart"
      >
        <defs>
          <linearGradient id="tk-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0CA6B7" stopOpacity="0.32" />
            <stop offset="85%" stopColor="#0CA6B7" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0CA6B7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal dashed reference lines */}
        {[34, 66, 98].map((y) => (
          <line
            key={y}
            x1="12"
            y1={y}
            x2="338"
            y2={y}
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        ))}

        {/* Area Fill & Smooth Curve */}
        <path d={area} fill="url(#tk-area-grad)" />
        <path
          d={line}
          fill="none"
          stroke="#0CA6B7"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Vertical Highlight Drop Line */}
        <line
          x1={activePt.x}
          y1={activePt.y}
          x2={activePt.x}
          y2="122"
          stroke="#0CA6B7"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          opacity="0.65"
        />

        {/* Data Nodes & Interactive Hit Targets */}
        {pts.map((pt, i) => {
          const isFocus = i === activeIdx;
          return (
            <g
              key={pt.label}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(i)}
            >
              {/* Soft outer halo for active point */}
              {isFocus && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="10"
                  fill="#0CA6B7"
                  fillOpacity="0.18"
                />
              )}

              <circle
                cx={pt.x}
                cy={pt.y}
                r={isFocus ? "5" : "3.5"}
                fill={isFocus ? "#0CA6B7" : "#FFFFFF"}
                stroke="#0CA6B7"
                strokeWidth="2.2"
              />

              {/* Floating Pill Badge above active node */}
              {isFocus && (
                <g
                  transform={`translate(${Math.min(
                    308,
                    Math.max(42, pt.x)
                  )}, ${Math.max(16, pt.y - 14)})`}
                >
                  <rect
                    x="-22"
                    y="-12"
                    width="44"
                    height="18"
                    rx="9"
                    fill="#06343B"
                  />
                  <text
                    x="0"
                    y="0"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="sans-serif"
                  >
                    {pt.val}
                    {unit}
                  </text>
                </g>
              )}

              {/* Invisible wide hit area for smooth mobile/desktop hover */}
              <rect
                x={pt.x - 20}
                y="0"
                width="40"
                height="132"
                fill="transparent"
              />
            </g>
          );
        })}
      </svg>

      {/* X-Axis Labels */}
      <div className="mt-1 flex justify-between px-2">
        {pts.map((pt, i) => (
          <button
            key={pt.label}
            type="button"
            onClick={() => setHoveredIdx(i)}
            className={`text-[11px] font-semibold transition-colors ${
              i === activeIdx ? "text-[#0CA6B7]" : "text-[#64748B]"
            }`}
          >
            {pt.label}
          </button>
        ))}
      </div>
    </div>
  );
};

const ReportsManagement = () => {
  const [selectedId, setSelectedId] = useState("attendance");
  const chartSectionRef = useRef(null);

  const activeReport =
    reportTypes.find((r) => r.id === selectedId) || reportTypes[1];

  const handleSelectReport = (id, shouldScrollMobile = false) => {
    setSelectedId(id);

    if (
      shouldScrollMobile &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024
    ) {
      chartSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="bg-[#F7FAFC] py-12 lg:py-16">
      <style>{`
        @keyframes tk-chart-fade {
          from { opacity: 0.45; transform: translateY(4px); }
          to { opacity: 1; transform: none; }
        }
        .tk-chart-fade {
          animation: tk-chart-fade 0.35s ease-out;
        }
      `}</style>

      <div className="container-custom">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-white px-4 py-1.5 text-xs font-semibold text-[#0CA6B7] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#0CA6B7]" />
            Reports &amp; Analytics
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#111827] sm:text-4xl">
            Workforce Reports{" "}
            <span className="block text-[#0CA6B7] sm:inline">
              That Keep You Informed
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-[#536B89] sm:text-base">
            Review workforce information through organized daily, weekly and
            monthly reports.
          </p>
        </div>

        {/* Main 2-Column Executive Workspace */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-7">
          {/* LEFT COLUMN: 2x2 Report Cards + Information & CTA */}
          <div className="flex min-w-0 w-full flex-col justify-between gap-4">
            {/* 2x2 Interactive Report Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
              {reportTypes.map((report, index) => {
                const Icon = report.icon;
                const isActive = report.id === selectedId;

                return (
                  <button
                    key={report.title}
                    type="button"
                    onClick={() => handleSelectReport(report.id, true)}
                    aria-pressed={isActive}
                    className={`group relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                      isActive
                        ? "border-[#0CA6B7] bg-white shadow-lg shadow-[#0CA6B7]/10 ring-1 ring-[#0CA6B7]/15"
                        : "border-[#E5EAF0] bg-white hover:-translate-y-0.5 hover:border-[#BCE9EC] hover:shadow-md"
                    }`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-1 transition-colors ${
                        isActive ? "bg-[#0CA6B7]" : "bg-transparent"
                      }`}
                    />

                    <div className="min-w-0">
                      <div className="flex w-full items-center justify-between gap-2">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors sm:h-10 sm:w-10 ${
                            isActive
                              ? "bg-[#0CA6B7] text-white"
                              : "bg-[#EAF9FA] text-[#0CA6B7] group-hover:bg-[#0CA6B7] group-hover:text-white"
                          }`}
                        >
                          <Icon size={18} />
                        </div>

                        <span
                          className={`font-mono text-xs font-bold ${
                            isActive ? "text-[#0CA6B7]" : "text-[#94A3B8]"
                          }`}
                        >
                          0{index + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-bold leading-snug text-[#111827] sm:text-[15px]">
                        {report.title}
                      </h3>

                      <p className="mt-1 text-[11px] leading-4 text-[#536B89] sm:text-xs sm:leading-5">
                        {report.description}
                      </p>
                    </div>

                    <span className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-semibold text-[#0CA6B7] sm:text-[11px] lg:hidden">
                      {isActive ? "Active chart" : "View chart"}
                      <ArrowRight size={11} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom-Left Info & CTA Card */}
            <div className="rounded-2xl border border-[#E5EAF0] bg-white p-4 shadow-xs sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7]">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#111827] sm:text-lg">
                    Make Better Use of Workforce Information
                  </h3>
                  <p className="mt-0.5 text-xs leading-5 text-[#536B89] sm:text-[13px]">
                    Bring employee and operational records into one centralized
                    reporting view.
                  </p>
                </div>
              </div>

              <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                {[
                  "Daily workforce summaries",
                  "Weekly and monthly reports",
                  "Employee and attendance records",
                  "Payroll and timesheet information",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex min-w-0 items-center gap-2 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3 py-2"
                  >
                    <CheckCircle2
                      size={14}
                      className="shrink-0 text-[#0CA6B7]"
                    />
                    <span className="truncate text-xs font-semibold text-[#334155]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF0] pt-3.5">
                <span className="text-xs text-[#8493A7]">
                  Daily, weekly &amp; monthly views
                </span>

                <a
                  href="/book-a-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0CA6B7] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#0CA6B7]/20 transition hover:-translate-y-0.5 hover:bg-[#098C9B] sm:text-sm"
                >
                  Explore Reporting Features
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Ocean-Teal & White BI Analytics Console */}
          <div
            ref={chartSectionRef}
            className="scroll-mt-24 flex min-w-0 w-full flex-col overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white shadow-2xl shadow-slate-200/70"
          >
            {/* Dark Ocean-Teal Console Header */}
            <div className="bg-gradient-to-br from-[#06343B] via-[#052B31] to-[#031F24] p-4 sm:p-5">
              {/* Inline Report Switcher Pills */}
              <div className="mb-3.5 grid grid-cols-2 gap-1.5 rounded-xl bg-white/10 p-1 sm:grid-cols-4">
                {reportTypes.map((report) => {
                  const isActive = report.id === selectedId;
                  return (
                    <button
                      key={report.id}
                      type="button"
                      onClick={() => handleSelectReport(report.id, false)}
                      className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                        isActive
                          ? "bg-[#10B8C9] text-white shadow-xs"
                          : "text-[#B7D5D9] hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {report.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div key={`head-${selectedId}`} className="tk-chart-fade">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="truncate text-base font-bold sm:text-lg">
                      <span className="text-white" style={{ color: "#FFFFFF" }}>
                        {activeReport.overviewTitle}
                      </span>
                    </h4>
                    <p className="text-[11px] text-[#9BC0C6]">
                      Illustrative demo chart
                    </p>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#5EEAD4]">
                    <TrendingUp size={18} />
                  </span>
                </div>

                {/* Frosted Glass KPI Tiles */}
                <div className="mt-3.5 grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-3">
                    <p className="truncate text-[11px] text-[#9BC0C6]">
                      {activeReport.kpiOneLabel}
                    </p>
                    <h4 className="mt-0.5 text-xl font-extrabold sm:text-2xl">
                      <span className="text-white" style={{ color: "#FFFFFF" }}>
                        {activeReport.kpiOneValue}
                      </span>
                    </h4>
                  </div>

                  <div className="min-w-0 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-3">
                    <p className="truncate text-[11px] text-[#9BC0C6]">
                      {activeReport.kpiTwoLabel}
                    </p>
                    <h4 className="mt-0.5 text-xl font-extrabold text-[#5EEAD4] sm:text-2xl">
                      {activeReport.kpiTwoValue}
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* White Smooth Spline Area Chart Canvas */}
            <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
              <div key={`chart-${selectedId}`} className="tk-chart-fade">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-sm font-bold text-[#111827] sm:text-base">
                    {activeReport.chartTitle}
                  </h4>
                  <span className="shrink-0 rounded-full border border-[#CBEFF2] bg-[#F0FBFC] px-2.5 py-0.5 text-[11px] font-bold text-[#0CA6B7]">
                    {activeReport.title}
                  </span>
                </div>

                <SplineAreaChart
                  bars={activeReport.bars}
                  unit={activeReport.unit}
                />
              </div>

              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#CBEFF2] bg-[#EAF9FA] px-3.5 py-2.5">
                <FileSpreadsheet
                  size={18}
                  className="shrink-0 text-[#0CA6B7]"
                />
                <p className="text-xs font-semibold text-[#536B89]">
                  Reporting dashboard preview – sample data only.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[#8493A7]">
          All figures and charts are illustrative demo data.
        </p>
      </div>
    </section>
  );
};

export default ReportsManagement;