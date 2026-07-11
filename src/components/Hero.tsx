import { useEffect, useState } from "react";
import { useLang } from "../i18n/LangContext";
import { CareDryClean, CareHand, CareIron, CareWash, IconStar, IconCheck } from "./icons";
import "./Hero.scss";

export function Hero() {
  const { t } = useLang();
  const steps = t.tracking.steps;
  const [step, setStep] = useState(2);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % steps.length), 2400);
    return () => clearInterval(id);
  }, [steps.length]);

  const stats = [
    { value: t.hero.statOrdersValue, label: t.hero.statOrders, stars: false },
    { value: "", label: t.hero.statRating, stars: true },
    { value: t.hero.statReturnValue, label: t.hero.statReturn, stars: false },
    { value: t.hero.statExpValue, label: t.hero.statExp, stars: false },
  ];

  return (
    <section className="hero" id="top">
      <div className="hero__pattern" aria-hidden />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow mono">{t.hero.eyebrow}</p>
          <h1 className="hero__title">{t.hero.title}</h1>
          <p className="hero__sub">{t.hero.sub}</p>
          <div className="hero__ctas">
            <a href="#calc" className="btn btn--primary">
              {t.hero.ctaOrder}
            </a>
            <a href="#calc" className="btn btn--ghost">
              {t.hero.ctaCalc}
            </a>
            <a href="#pickup" className="btn btn--ghost">
              {t.hero.ctaCourier}
            </a>
            <a href="#tracking" className="btn btn--ghost">
              {t.hero.ctaTrack}
            </a>
          </div>
        </div>

        {/* live order tag */}
        <div className="hero__ticket-wrap" aria-hidden>
          <div className="hero__ticket">
            <div className="hero__ticket-hole" />
            <div className="hero__ticket-head">
              <span className="mono">{t.hero.ticketTitle} № A-350214</span>
              <span className="hero__ticket-live">
                <span className="hero__ticket-dot" /> LIVE
              </span>
            </div>
            <p className="hero__ticket-item">{t.hero.ticketItem}</p>
            <ul className="hero__ticket-steps">
              {steps.map((s, i) => (
                <li
                  key={s}
                  className={i < step ? "is-done" : i === step ? "is-active" : ""}
                >
                  <span className="hero__ticket-mark">
                    {i < step ? <IconCheck size={11} /> : null}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
            <div className="hero__ticket-foot">
              <span className="hero__ticket-care">
                <CareWash size={16} />
                <CareHand size={16} />
                <CareIron size={16} />
                <CareDryClean size={16} />
              </span>
              <span className="mono">{t.hero.ticketEta}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="hero__stats">
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <dt className="hero__stat-value mono">
                {s.stars ? (
                  <span className="hero__stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStar key={i} size={20} />
                    ))}
                  </span>
                ) : (
                  s.value
                )}
              </dt>
              <dd className="hero__stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
