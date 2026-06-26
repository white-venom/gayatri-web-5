import { Link } from "react-router-dom";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 rounded-lg ${className}`}
      aria-hidden="true"
    >
      <img
        src="/images/logo.jpeg"
        alt="Gayatri Enterprises mark"
        className="absolute max-w-none"
        style={{ width: "217%", height: "217%", left: "-58.7%", top: "-39.1%" }}
      />
    </span>
  );
}

export function LogoLockup({
  className = "",
  size = "sm",
  variant = "dark",
}: {
  className?: string;
  size?: "sm" | "lg";
  variant?: "light" | "dark";
}) {
  const isLight = variant === "light";

  return (
    <Link
      to="/"
      className={`group flex items-center ${size === "sm" ? "gap-2.5" : "gap-3.5"} ${className}`}
    >
      <LogoMark className={`shrink-0 rounded-lg ${size === "sm" ? "h-9 w-9" : "h-14 w-14"}`} />
      <span className="leading-tight text-left">
        <span
          className={`block font-heading font-bold tracking-tight transition-colors ${
            isLight ? "text-white group-hover:text-moss-light" : "text-ink group-hover:text-moss"
          } ${size === "sm" ? "text-lg" : "text-2xl"}`}
        >
          Gayatri <span className="text-moss">Enterprises</span>
        </span>
        {size === "lg" && (
          <span className={`block text-xs mt-0.5 ${isLight ? "text-white/60" : "text-slate"}`}>
            Laboratory Chemicals &amp; Reagents
          </span>
        )}
      </span>
    </Link>
  );
}
