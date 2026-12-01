import { forwardRef } from "react";

const InputField = forwardRef(
  (
    {
      label,
      name,
      type = "text",
      placeholder,
      value,
      onChange,
      onBlur,
      error,
      required = false,
      disabled = false,
      icon: Icon,
      className = "",
      ...props
    },
    ref
  ) => {
    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label
            htmlFor={name}
            className="block text-sm font-semibold text-[#111827] mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <Icon
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A9AAF]"
            />
          )}

          <input
            ref={ref}
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(error)}
            className={`w-full min-h-[48px] rounded-xl border bg-white px-4 py-3 text-sm text-[#111827] outline-none transition placeholder:text-[#9AA9BA] focus:border-[#0CA6B7] focus:ring-2 focus:ring-[#0CA6B7]/10 disabled:bg-gray-100 disabled:cursor-not-allowed ${
              Icon ? "pl-11" : ""
            } ${
              error ? "border-red-400" : "border-[#E5EAF0]"
            }`}
            {...props}
          />
        </div>

        {error && (
          <p className="text-xs text-red-500 mt-2">{error}</p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;