import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Headphones, Info, Layers3, Zap } from "lucide-react";
import FutureStandardProPriceTab from "./FutureStandardProPriceTab";
import data from "./homepage-data.json";
import { FaDiscord } from "react-icons/fa";
import "./homepage-experience.css";

const steps = [
  ["Choose your program", "Select the trading program, account type, and capital size that fit your goals."],
  ["Complete your challenge", "Reach the profit target while trading within your plan’s risk limits."],
  ["Qualify for payouts", "Get funded and keep up to 90% of your profits, subject to your plan’s rules."],
];
const benefits = [
  [Zap, "Fast payout processing", "A streamlined payout process so you can focus on your trading."],
  [Layers3, "Flexible programs", "A range of programs, account types, and sizes to fit your trading style."],
  [Clock3, "No time limits", "Complete your challenge at your own pace, without a maximum time limit."],
  [Headphones, "Trader support", "A dedicated team ready to help with your questions and account needs."],
];
function Title({ children, id }) {
  return <div className="flx-section-title"><h2 id={id}>{children}</h2><span aria-hidden="true" /></div>;
}
function ChoiceGroup({ label, options, value, onChange, className = "" }) {
  return <div className={`flx-choices ${className}`} role="group" aria-label={label}>
    {options.map(([id, text]) => <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>)}
  </div>;
}
function RulesTable({ type }) {
  const [open, setOpen] = useState(null);
  useEffect(() => setOpen(null), [type]);
  const columns = data.rules[type];
  const titles = type === "instant" ? ["Instant Funding"] : type === "one" ? ["Evaluation", "Funded"] : ["Phase One", "Phase Two", "Funded"];
  const rows = columns[0];
  return <div className="flx-table-wrap">
    <table className="flx-rules">
      <caption className="flx-sr-only">Trading rules for the selected program</caption>
      <thead><tr><th scope="col"><span className="flx-sr-only">Trading rule</span></th>{titles.map(t => <th scope="col" key={t}>{t}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={row.label}>
        <th scope="row">{row.label}</th>
        {columns.map((column, j) => {
          const cell = column[i];
          const key = `${j}-${i}`;
          return <td key={key}>
            <div className="flx-rule-value"><span>{cell.value === "-" ? "—" : cell.value}</span>{cell.description && <button className="flx-info" aria-label={`About ${row.label}, ${titles[j]}`} aria-expanded={open === key} aria-controls={`flx-detail-${key}`} onClick={() => setOpen(open === key ? null : key)}><Info size={13} /></button>}</div>
            {open === key && <p className="flx-rule-detail" id={`flx-detail-${key}`}>{cell.description}</p>}
          </td>;
        })}
      </tr>)}</tbody>
    </table>
  </div>;
}
function Pricing() {
  const [market, setMarket] = useState("forex");
  const [program, setProgram] = useState("two");
  const [tier, setTier] = useState("standard");
  const [size, setSize] = useState("5K");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  const type = program === "two" ? tier : program;
  const plans = data.plans[type];
  const plan = plans.find(p => p.size === size) || plans[0];
  const name = program === "two" ? `Two Step ${tier === "standard" ? "Standard" : "Pro"}` : program === "one" ? "One Step" : "Instant Funding";
  return <section className="flx-pricing flx-container" id="choose-your-challenge" aria-labelledby="flx-pricing-title">
    <Title id="flx-pricing-title">Choose Your Challenge</Title>
    <div className="flx-pricing-card" id="forex-cfd">
      <ChoiceGroup label="Market" options={[["forex", "Forex / CFD"], ["futures", "Futures"]]} value={market} onChange={setMarket} className="flx-market" />
      {market === "forex" ? <>
        <ChoiceGroup label="Program" options={[["one", "One Step"], ["two", "Two Step"], ["instant", "Instant"]]} value={program} onChange={setProgram} className="flx-program" />
        {program === "two" && <ChoiceGroup label="Plan tier" options={[["standard", "Standard"], ["pro", "Pro"]]} value={tier} onChange={setTier} className="flx-tier" />}
        <ChoiceGroup label="Account size" options={plans.map(p => [p.size, `$${p.size}`])} value={plan.size} onChange={setSize} className="flx-sizes" />
        <RulesTable type={type} />
        <div className="flx-checkout" aria-live="polite" aria-atomic="true">
          <p className="flx-price"><del>{plan.old}</del><strong>{plan.price}</strong></p>
          <p className="flx-plan-description">for a ${plan.size} {name}{program === "instant" ? " account" : " challenge"}</p>
          <button className="flx-coupon" type="button" onClick={async () => { try { await navigator.clipboard.writeText(plan.code); setCopied(n => Number(n) + 1); } catch { setCopied(false); } }}>{copied ? "Copied!" : <>{plan.discount} off with <strong>{plan.code}</strong></>}</button>
          <a className="flx-button flx-buy" href={plan.url}>Start My ${plan.size} {program === "instant" ? "Account" : "Challenge"}<ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </> : <div className="flx-futures"><FutureStandardProPriceTab /></div>}
    </div>
  </section>;
}
export default function HomepageExperience() {
  return <div className="flx-home">
    <section className="flx-hero" aria-labelledby="flx-hero-title">
      <div className="flx-hero-art" aria-hidden="true"><img src="/assets/hero-glass-bars.svg" alt="" fetchPriority="high" width="1536" height="1024" /></div>
      <div className="flx-container flx-hero-content">
        <h1 id="flx-hero-title"><span>Your Skills.</span><span>Our Capital.</span><span>Your Profits.</span></h1>
        <p className="flx-hero-description">Take on a trading challenge with up to $400,000 in simulated capital. Keep up to 90% of your profits.</p>
        <ul className="flx-hero-chips">{["No time limits", "Flexible account sizes", "Clear trading rules"].map(t => <li key={t}><CheckCircle2 size={16} aria-hidden="true" />{t}</li>)}</ul>
        <div className="flx-hero-actions">
          <a className="flx-button flx-hero-button" href="#choose-your-challenge">Choose Your Challenge<ArrowRight size={18} aria-hidden="true" /></a>
          <a className="flx-button flx-discord-button" href="https://discord.gg/vDSnjmxndy" target="_blank" rel="noopener noreferrer"><FaDiscord size={21} aria-hidden="true" />Join Our Discord Community</a>
        </div>
        <p className="flx-hero-offer">December offer · Code <strong>WINTERGOLD26</strong></p>
      </div>
    </section>
    <section className="flx-how flx-container" aria-labelledby="flx-how-title">
      <Title id="flx-how-title">How It Works</Title>
      <div className="flx-step-grid">{steps.map(([title, text], i) => <article className="flx-small-card" key={title}><div className="flx-step-heading"><span className="flx-step-number">0{i + 1}</span><h3>{title}</h3></div><p>{text}</p></article>)}</div>
    </section>
    <Pricing />
    <section className="flx-stats flx-container" aria-label="FundedLake in numbers">
      <div className="flx-stats-card">{[["11K+", "Active Traders"], ["32+", "Countries"], ["$1M+", "Payouts Processed"]].map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
    </section>
    <section className="flx-why flx-container" id="why-choose-us" aria-labelledby="flx-why-title">
      <Title id="flx-why-title">Why Choose Us</Title>
      <div className="flx-benefit-grid">{benefits.map(([Icon, title, text]) => <article className="flx-small-card flx-benefit" key={title}><Icon size={36} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
  </div>;
}
