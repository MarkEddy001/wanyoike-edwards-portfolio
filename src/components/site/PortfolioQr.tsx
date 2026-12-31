import { PORTFOLIO_LIVE_URL } from "@/lib/portfolio-config";

type PortfolioQrProps = {
  caption: string;
  alt: string;
};

export function PortfolioQr({ caption, alt }: PortfolioQrProps) {
  return (
    <figure className="flex items-center gap-3">
      <a
        href={PORTFOLIO_LIVE_URL}
        target="_blank"
        rel="noreferrer"
        className="block overflow-hidden rounded-[4px] border border-line bg-white p-1.5"
      >
        <img
          src="/qr/portfolio-live.svg"
          alt={alt}
          width={88}
          height={88}
          className="h-[88px] w-[88px]"
        />
      </a>
      <figcaption className="max-w-[220px] font-mono text-[9px] leading-4 text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
