import { Inbox } from "lucide-react";

const EmptyState = ({
  title = "No Data Found",
  description = "There is no information available right now.",
  icon: Icon = Inbox,
  action = null,
}) => {
  return (
    <div className="w-full flex flex-col items-center justify-center text-center py-16 px-5 rounded-2xl border border-dashed border-[#DCE5EC] bg-[#F7FAFC]">

      <div className="w-16 h-16 rounded-2xl bg-[#E8F8F9] flex items-center justify-center mb-5">
        <Icon size={30} className="text-[#0CA6B7]" />
      </div>

      <h3 className="text-xl font-bold text-[#111827]">
        {title}
      </h3>

      <p className="text-sm text-[#536B89] mt-2 max-w-md">
        {description}
      </p>

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}

    </div>
  );
};

export default EmptyState;