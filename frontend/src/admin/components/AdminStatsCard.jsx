import {
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const AdminStatsCard = ({
  title,
  value,
  icon: Icon,
  change,
  trend = "up",
  description,
}) => {
  const isPositive = trend === "up";

  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-start justify-between">

        <div>
          <p className="text-sm font-medium text-[#536B89]">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-[#111827]">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F9] text-[#0CA6B7]">
            <Icon size={23} />
          </div>
        )}

      </div>

      {(change || description) && (
        <div className="mt-5 flex items-center gap-2">

          {change && (
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold ${
                isPositive
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-500"
              }`}
            >
              {isPositive ? (
                <ArrowUpRight size={14} />
              ) : (
                <ArrowDownRight size={14} />
              )}

              {change}
            </span>
          )}

          {description && (
            <span className="text-xs text-[#8A9AAF]">
              {description}
            </span>
          )}

        </div>
      )}

    </div>
  );
};

export default AdminStatsCard;