import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col bg-bg text-fg">
      <div className="container-narrow flex flex-1 flex-col justify-center py-24">
        <p className="font-mono text-[11px] uppercase tracking-[.18em] text-teal">ERROR / 404</p>
        <h1 className="mt-5 font-display text-[clamp(4rem,14vw,9rem)] leading-[.82] tracking-[-.08em]">Not found.</h1>
        <p className="mt-7 max-w-[520px] text-[15px] leading-7 text-muted">
          This page may have moved, or the address may be incorrect. Head back to the portfolio and continue exploring.
        </p>
        <Link href="/" className="pill-primary mt-8 inline-flex w-fit items-center gap-2">
          <ArrowLeft size={15}/> Back to portfolio <ArrowUpRight size={14}/>
        </Link>
      </div>
      <footer className="border-t border-line py-5">
        <div className="container-narrow font-mono text-[9px] uppercase tracking-wider text-muted">WANYOIKE MARK EDWARDS · SOFTWARE · SYSTEMS · AUTOMATION</div>
      </footer>
    </main>
  );
}
