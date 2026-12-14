import { X } from "lucide-react";
import { useEffect, useState } from "react";


function TopBar() {
  const [visible, setVisible] = useState(true);

  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  if (!visible) return null;

  return (
    <div className="relative z-70 w-full bg-[#091c2b] border-b border-[#24465e] flex flex-col justify-center items-center gap-y-2 pt-[2px] px-4 md:px-6">
      <X
        onClick={() => setVisible(false)}
        className="text-white size-6 md:size-7 absolute md:top-4 border rounded-full p-1 top-1 right-1 md:right-24 cursor-pointer"
        aria-label="Close promo" />
      <div className="flex flex-col gap-3 text-white text-center py-3">

  <div className="flex flex-col sm:flex-row items-center gap-2 justify-center px-8 md:px-24">
    <p className="text-[13px] md:text-[15px] font-medium leading-relaxed text-[#dbe7ef]">
      40% off Challenge plans · 25% off Instant Funding · Free Rapid Daily Payouts add-on with both · Ends Dec 31
    </p>

    <button type="button" className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-lg border border-[#00c4f4] bg-[#103b50] px-4 text-center font-bold leading-none text-[#00c4f4] hover:bg-[#164b60]" onClick={async () => {
      try { await navigator.clipboard.writeText("WINTERGOLD26"); setCopied(count => Number(count) + 1); } catch { setCopied(false); }
    }}>{copied ? "Copied!" : "Copy code: WINTERGOLD26"}</button>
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
