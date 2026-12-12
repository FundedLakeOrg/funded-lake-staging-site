import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="fl-home-hero" aria-labelledby="fl-hero-title">
      <style>{`
        .fl-home-hero{position:relative;overflow:hidden;background:#06080e;color:#fff;padding:72px 24px 80px}
        .fl-hero-inner{position:relative;max-width:1152px;margin:0 auto;display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:40px}
        .fl-hero-copy{position:relative;z-index:1}
        .fl-hero-eyebrow{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--primary-color);margin-bottom:20px}
        .fl-home-hero h1{font-size:clamp(40px,4.5vw,64px);font-weight:800;line-height:1.08;letter-spacing:-.035em;margin:0}
        .fl-home-hero h1 span{display:block}
        .fl-hero-description{font-size:18px;line-height:1.7;color:#cbd2df;max-width:535px;margin:24px 0}
        .fl-hero-benefits{display:flex;flex-wrap:wrap;gap:12px 20px;margin:0 0 32px;padding:0;list-style:none;font-size:12px;font-weight:600}
        .fl-hero-benefits li{display:flex;align-items:center;gap:7px}
        .fl-hero-benefits svg{color:var(--primary-color);flex-shrink:0}
        .fl-hero-cta{display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:56px;padding:16px 26px;border-radius:8px;background:var(--primary-color);color:#06080e;font-size:15px;font-weight:800;text-align:center;transition:transform .2s,filter .2s}
        .fl-hero-cta:hover{transform:translateY(-2px);filter:brightness(1.1)}
        .fl-hero-cta:focus-visible{outline:3px solid #fff;outline-offset:5px}
        .fl-hero-offer{margin-top:20px;color:#aebbd0;font-size:12px;line-height:1.7}
        .fl-hero-offer strong{color:var(--primary-color)}
        .fl-hero-art{position:relative;width:100%;max-width:470px;justify-self:center}
        .fl-hero-art svg{width:100%;height:auto}
        @media(max-width:767px){.fl-home-hero{padding:48px 20px 44px}.fl-hero-inner{grid-template-columns:1fr;gap:8px}.fl-hero-copy{text-align:center}.fl-home-hero h1{font-size:clamp(38px,9vw,58px)}.fl-hero-description{font-size:15px;margin:20px auto}.fl-hero-benefits{justify-content:center;gap:12px;margin-bottom:26px}.fl-hero-cta{width:100%;max-width:360px}.fl-hero-art{max-width:300px;margin-top:8px}}
        @media(prefers-reduced-motion:reduce){.fl-hero-cta{transition:none}}
      `}</style>
      <div className="fl-hero-inner">
        <div className="fl-hero-copy">
          <p className="fl-hero-eyebrow">Where traders empower traders</p>
          <h1 id="fl-hero-title">
            <span>Your Skills.</span>
            <span style={{color:"var(--primary-color)"}}>Our Capital.</span>
            <span>Your Profits.</span>
          </h1>
          <p className="fl-hero-description">Take on a trading challenge with up to $400,000 in simulated capital. Keep up to 90% of your profits.</p>
          <ul className="fl-hero-benefits">
            {["No time limits", "Flexible account sizes", "Clear trading rules"].map(text => (
              <li key={text}><CheckCircle2 size={16} aria-hidden="true" />{text}</li>
            ))}
          </ul>
          <a className="fl-hero-cta" href="#choose-your-challenge">Choose Your Challenge <ArrowRight size={19} aria-hidden="true" /></a>
          <p className="fl-hero-offer">December offer: 40% off Challenge plans<br />Use code <strong>WINTERGOLD26</strong> at checkout. Ends December 31.</p>
        </div>
        <div className="fl-hero-art" aria-hidden="true">
          <svg viewBox="0 0 480 470" fill="none">
            <defs>
              <linearGradient id="fl-bar-front" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#032070" /><stop offset="1" stopColor="#091534" /></linearGradient>
              <linearGradient id="fl-bar-top" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#00c4f4" stopOpacity=".65" /><stop offset="1" stopColor="#032070" /></linearGradient>
              <radialGradient id="fl-art-bg"><stop stopColor="#032070" stopOpacity=".4" /><stop offset="1" stopColor="#06080e" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse cx="245" cy="265" rx="230" ry="205" fill="url(#fl-art-bg)" />
            {[0,1,2,3,4].map(i=><path key={i} d={`M25 ${390+i*10} Q245 ${490+i*10} 455 ${335+i*10}`} stroke="#00c4f4" strokeOpacity=".09" />)}
            {[{x:75,y:255,h:125},{x:195,y:185,h:195},{x:315,y:100,h:280}].map(({x,y,h})=>(
              <g key={x}>
                <path d={`M${x} ${y} l65 16 v${h} l-65 -16 Z`} fill="url(#fl-bar-front)" stroke="#00c4f4" strokeOpacity=".55" />
                <path d={`M${x} ${y} l35 -22 65 16 -35 22 Z`} fill="url(#fl-bar-top)" stroke="#00c4f4" strokeOpacity=".7" />
                <path d={`M${x+65} ${y+16} l35 -22 v${h} l-35 22 Z`} fill="#032070" fillOpacity=".65" stroke="#00c4f4" strokeOpacity=".35" />
                <path d={`M${x} ${y} l65 16`} stroke="#00c4f4" strokeWidth="2" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
