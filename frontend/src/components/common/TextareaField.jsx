const TextareaField = ({
  label,
  name,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  rows = 5,
  required = false,
  disabled = false,
  className = "",
  ...props
}) => {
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

      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#111827] outline-none resize-y transition placeholder:text-[#9AA9BA] focus:border-[#0CA6B7] focus:ring-2 focus:ring-[#0CA6B7]/10 disabled:bg-gray-100 disabled:cursor-not-allowed ${
          error ? "border-red-400" : "border-[#E5EAF0]"
        }`}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-500 mt-2">{error}</p>
      )}
    </div>
  );
};

export default TextareaField;