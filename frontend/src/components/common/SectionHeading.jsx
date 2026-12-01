const SectionHeading = ({
  badge,
  title,
  highlight,
  description,
  align = "center",
  className = "",
}) => {
  return (
    <div
      className={`max-w-3xl mb-12 ${
        align === "center" ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F8F9] text-[#0CA6B7] text-xs md:text-sm font-bold mb-5">
          <span className="w-2 h-2 rounded-full bg-[#0CA6B7]" />
          {badge}
        </span>
      )}

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#111827] leading-tight">
        {title}{" "}
        {highlight && (
          <span className="text-[#0CA6B7]">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="text-[#536B89] text-base md:text-lg leading-8 mt-5">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;