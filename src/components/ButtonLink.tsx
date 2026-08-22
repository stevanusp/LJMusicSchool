import Link from "next/link";

const variants: Record<string, string> = {
  primary:
    "bg-terra text-paper hover:bg-terra-deep shadow-[0_10px_28px_-8px_rgba(160,58,22,0.55)]",
  ink: "bg-ink text-paper hover:bg-ink-2",
  gold:
    "bg-gradient-to-br from-champagne to-gold text-ink hover:brightness-[1.04]",
  outline:
    "border border-ink/15 text-ink hover:border-terra hover:text-terra",
  ghostDark: "border border-paper/25 text-paper hover:bg-paper/10",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  icon,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  external?: boolean;
  className?: string;
  icon?: React.ReactNode;
}) {
  const cls = `inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-bold tracking-tight transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {icon}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {icon}
      {children}
    </Link>
  );
}