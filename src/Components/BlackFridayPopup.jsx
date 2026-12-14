import { useEffect, useState } from "react";
import { X } from "lucide-react";

const OFFER_SESSION_KEY = "fundedlake:offer:WINTERGOLD26:seen";

export default function BlackFridayPopup() {
  const [open, setOpen] = useState(() => {
    try {
      return window.sessionStorage.getItem(OFFER_SESSION_KEY) !== "1";
    } catch {
      return true;
    }
  });
  useEffect(() => {
    if (!open) return;
    try {
      window.sessionStorage.setItem(OFFER_SESSION_KEY, "1");
    } catch {
      // Keep the offer usable when browser storage is unavailable.
    }
  }, [open]);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("WINTERGOLD26");
      setCopied(count => Number(count) + 1);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center overflow-y-auto bg-[#01040bd9] p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="december-offer-title"
        className="relative my-auto w-full max-w-[760px] overflow-hidden rounded-[28px] border border-[#00c4f4] bg-[#08131f] p-6 text-white shadow-[0_0_80px_#00bfff45] sm:p-10"
      >
        <div className="absolute inset-x-0 top-0 h-2 bg-[#00c4f4]" />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close December offer"
          className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full bg-[#16244b] text-white hover:bg-[#243866]"
        >
          <X size={22} />
        </button>
        <p className="pr-12 text-sm font-bold tracking-wide text-[#00c4f4]">FUNDEDLAKE / LIMITED TIME</p>
        <h2 id="december-offer-title" className="mt-5 text-4xl font-extrabold leading-tight sm:text-6xl">December offer: Save up to 40%</h2>
        <div className="mt-7 grid text-center gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#24465e] bg-[#0c2032] p-5">
            <strong className="block text-3xl text-[#00c4f4]">40% OFF</strong>
            <span className="mt-2 block font-semibold">All Challenge plans</span>
          </div>
          <div className="rounded-2xl border border-[#24465e] bg-[#0c2032] p-5">
            <strong className="block text-3xl text-[#00c4f4]">25% OFF</strong>
            <span className="mt-2 block font-semibold">All Instant Funding plans</span>
          </div>
        </div>
        <p className="mt-4 rounded-xl border border-[#16a9ce] bg-[#092f47] p-4 text-center font-semibold text-[#dbf9ff]">
          Both offers include the Rapid Daily Payouts add-on at no extra cost.
        </p>
        <p className="mt-6 text-sm font-bold text-[#98b2cf]">USE CODE AT CHECKOUT</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <span className="flex min-h-14 flex-1 items-center justify-center rounded-xl border border-[#39789f] bg-[#101a36] px-5 text-2xl font-extrabold tracking-wide">WINTERGOLD26</span>
          <button type="button" onClick={copyCode} className="flex min-h-14 flex-1 items-center justify-center text-center leading-none rounded-xl bg-[#00c4f4] px-5 text-lg font-bold text-[#03101c] hover:bg-[#54d5f5]">
            {copied ? "COPIED!" : "Copy code: WINTERGOLD26"}
          </button>
        </div>
        <p className="mt-3 text-sm text-[#b4c7da]">Valid December 1–31, 2026</p>
      </section>
    </div>
  );
}
