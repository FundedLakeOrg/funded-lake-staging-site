import { X } from "lucide-react";
import { useState } from "react";


function TopBar() {
  const [visible, setVisible] = useState(true);

  const [copied, setCopied] = useState(false);
  if (!visible) return null;

  return (
    <div className="relative z-70 w-full bg-[var(--primary-color)] flex flex-col justify-center items-center gap-y-2 pt-[2px] px-4 md:px-6">
      <X
        onClick={() => setVisible(false)}
        className="text-white size-6 md:size-7 absolute md:top-4 border rounded-full p-1 top-1 right-1 md:right-24 cursor-pointer"
        aria-label="Close promo" />
      <div className="flex flex-col gap-3 text-white text-center py-3">

  <div className="flex flex-col sm:flex-row items-center gap-2 justify-center px-8 md:px-24">
    <p className="text-[14px] md:text-xl lg:text-xl font-medium">
      Use code <strong>BF2026</strong> for 50% OFF Challenge plans / 30% OFF Instant Funding only + free Rapid daily payout add-on. Valid Nov 26–30.
    </p>

    <button type="button" className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-lg bg-white px-4 text-center font-bold leading-none text-[#102b69]" onClick={async () => {
      try { await navigator.clipboard.writeText("BF2026"); setCopied(true); } catch { setCopied(false); }
    }}>{copied ? "Copied!" : "Copy BF2026"}</button>
  </div>

  {/* <div className="flex flex-col sm:flex-row items-center gap-2 justify-center px-8 md:px-24">
    <p className="text-[14px] md:text-xl lg:text-xl font-medium">
      Use code <strong>GOAL40</strong> for 40% OFF All challenges
    </p>

    <div onClick={() => navigator.clipboard.writeText("GOAL40")}>
      <CopyCouponButton couponCode="GOAL40" />
    </div>
  </div> */}

</div>
    </div>
  );
}

export default TopBar;
