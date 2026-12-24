export function SideLabel({ text }: { text: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 min-[1440px]:flex"
    >
      <span className="origin-center -rotate-90 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F6D68]">
        {text}
      </span>
    </div>
  );
}
