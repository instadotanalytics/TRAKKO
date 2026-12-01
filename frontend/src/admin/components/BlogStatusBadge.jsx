import { CheckCircle, Clock, XCircle } from "lucide-react";

const BlogStatusBadge = ({ status = "Draft" }) => {
  const statusConfig = {
    Published: {
      className: "bg-green-50 text-green-700 border-green-200",
      icon: CheckCircle,
      label: "Published",
    },

    Draft: {
      className: "bg-amber-50 text-amber-700 border-amber-200",
      icon: Clock,
      label: "Draft",
    },

    Inactive: {
      className: "bg-red-50 text-red-600 border-red-200",
      icon: XCircle,
      label: "Inactive",
    },
  };

  const config = statusConfig[status] || statusConfig.Draft;

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${config.className}`}
    >
      <Icon size={13} />
      {config.label}
    </span>
  );
};

export default BlogStatusBadge;