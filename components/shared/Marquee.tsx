import { TRUSTED_LOGOS } from "@/content/site";

type MarqueeProps = {
  variant: "v1" | "v2";
};

export function Marquee({ variant }: MarqueeProps) {
  const logoClass = variant === "v2" ? "trusted-logo-dark" : "";
  const opacity = variant === "v2" ? "opacity-55 hover:opacity-90" : "";
  const duration = variant === "v1" ? "55s" : "60s";

  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div
        className="marquee-track flex-nowrap"
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 flex-nowrap items-center gap-12 pr-12 md:gap-14 md:pr-14"
            aria-hidden={copy === 1}
          >
            {TRUSTED_LOGOS.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${copy}-${logo.src}`}
                src={logo.src}
                alt={copy === 0 ? logo.alt : ""}
                className={`h-8 w-auto max-w-none shrink-0 md:h-9 ${logoClass} ${opacity}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
