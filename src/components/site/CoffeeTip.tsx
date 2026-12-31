"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import {
  COFFEE_TIP_AMOUNT_KES,
  formatMpesaInternational,
  formatMpesaLocal,
  isMpesaConfigured,
  mpesaLocalDigits,
} from "@/lib/portfolio-config";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { getAdditionsCopy } from "@/components/i18n/additions-content";

export function CoffeeTip() {
  const { locale } = useLanguage();
  const copy = getAdditionsCopy(locale);
  const [copied, setCopied] = useState(false);
  const configured = isMpesaConfigured();
  const localDisplay = formatMpesaLocal();
  const internationalDisplay = formatMpesaInternational();

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(mpesaLocalDigits());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      id="coffee"
      className={
        "mt-6 rounded-[5px] border border-line px-4 py-4 " +
        (configured ? "bg-bg" : "bg-elev/40 opacity-80")
      }
    >
      <p className="font-mono text-[10px] uppercase tracking-[.14em] text-teal">{copy.coffeeEyebrow}</p>
      <h3 className="mt-2 text-[16px] font-semibold text-fg">{copy.coffeeTitle}</h3>
      <p className="mt-2 text-[13px] leading-6 text-muted">{copy.coffeeKesNote}</p>
      {typeof COFFEE_TIP_AMOUNT_KES === "number" && COFFEE_TIP_AMOUNT_KES > 0 ? (
        <p className="mt-1 text-[13px] leading-6 text-muted">
          {copy.coffeeAmountLabel}: KES {COFFEE_TIP_AMOUNT_KES}
        </p>
      ) : (
        <p className="mt-1 text-[13px] leading-6 text-muted">{copy.coffeeAmountTodo}</p>
      )}
      {configured ? (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.12em] text-muted">{copy.coffeeSendMoney}</p>
            <p className="mt-1 text-[18px] font-semibold tracking-wide text-fg">{localDisplay}</p>
            <p className="text-[12px] text-muted">{internationalDisplay}</p>
          </div>
          <button
            type="button"
            onClick={copyNumber}
            className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[12px] text-fg transition-colors hover:bg-elev"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? copy.coffeeCopied : copy.coffeeCopy}
          </button>
        </div>
      ) : (
        <p className="mt-2 text-[13px] leading-6 text-muted">{copy.coffeeUnset}</p>
      )}
    </aside>
  );
}
