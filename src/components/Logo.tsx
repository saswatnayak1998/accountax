import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight text-[var(--brand-ink)]">
      <span className="inline-block h-8 w-8 rounded bg-[var(--brand-accent)] text-white grid place-items-center">A</span>
      <span className="text-lg">AccounTax Service</span>
    </Link>
  );
} 