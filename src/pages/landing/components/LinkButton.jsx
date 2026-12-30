import { Link } from "react-router-dom";

const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors",
  primary: "bg-action text-white hover:bg-action-hover",
  secondary: "border border-line-strong bg-card text-fg hover:bg-page",
  ghost: "text-action hover:bg-action-soft",
};

const LinkButton = ({
  to,
  variant = "primary",
  size = "md",
  className = "",
  children,
}) => (
  <Link
    to={to}
    className={`${btn.base} ${btn[variant]} ${size === "lg" ? "h-12 px-6" : "h-11 px-5"} ${className}`}
  >
    {children}
  </Link>
);

export default LinkButton