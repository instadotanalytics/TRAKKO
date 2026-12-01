import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Button = ({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  icon = true,
  type = "button",
  onClick,
  disabled = false,
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#0CA6B7] text-white hover:bg-[#098B9A] shadow-md hover:shadow-lg",

    secondary:
      "bg-[#1688B5] text-white hover:bg-[#11749B]",

    outline:
      "border border-[#0CA6B7] text-[#0CA6B7] hover:bg-[#0CA6B7] hover:text-white",

    dark:
      "bg-[#111827] text-white hover:bg-[#263548]",
  };

  const buttonClass = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  const content = (
    <>
      {children}

      {icon && <ArrowRight size={17} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClass}
    >
      {content}
    </button>
  );
};

export default Button;