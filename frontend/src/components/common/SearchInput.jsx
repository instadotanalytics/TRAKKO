import { Search, X } from "lucide-react";

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}) => {
  return (
    <div className={`relative w-full ${className}`}>
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
      />

      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full min-h-[46px] rounded-xl border border-[#E5EAF0] bg-white pl-11 pr-11 py-3 text-sm outline-none focus:border-[#0CA6B7] focus:ring-2 focus:ring-[#0CA6B7]/10"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange({ target: { value: "" } })}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A9AAF] hover:text-red-500"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;