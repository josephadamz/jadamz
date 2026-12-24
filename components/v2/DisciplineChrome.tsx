import Link from "next/link";

export function DisciplineHeader({
  code,
  title,
  count,
}: {
  code: string;
  title: string;
  count: string;
}) {
  return (
    <div className="flex flex-col gap-4 pt-12 md:flex-row md:items-end md:justify-between md:pt-16">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A19C]">
          WORK / <span className="text-[#C7FF7A]">{code}</span>
        </p>
        <h1 className="mt-3 text-[clamp(2rem,1.5rem+2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.025em]">
          {title}
        </h1>
      </div>
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6F6D68]">{count}</p>
    </div>
  );
}

export function NextDiscipline({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="mt-16 flex items-center justify-between border-t border-white/8 py-10 text-[clamp(1.5rem,1.2rem+1.4vw,2.5rem)] font-medium"
    >
      <span>Next → {label}</span>
      <span>↗</span>
    </Link>
  );
}
