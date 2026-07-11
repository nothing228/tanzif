import { useLang } from "../i18n/LangContext";
import { useReveal } from "../hooks/useReveal";
import { CareIron, IconCheck } from "./icons";
import "./Business.scss";

export function Business() {
  const { t } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const c = t.business.corp;
  const f = t.business.franchise;

  return (
    <section className="section section--dark" id="business">
      <div className="container">
        <div className="section-head">
          <h2>{t.business.title}</h2>
          <p>{t.business.lead}</p>
        </div>

        <div className="business reveal" ref={ref}>
          <article className="business__card business__card--corp">
            <span className="care-tag">
              <span className="care-tag__icon">
                <CareIron size={17} />
              </span>
              <span className="care-tag__num">{c.tag}</span>
            </span>
            <h3>{c.title}</h3>
            <p className="business__desc">{c.desc}</p>

            <div className="business__clients">
              {c.clients.map((cl) => (
                <span key={cl} className="business__client">
                  {cl}
                </span>
              ))}
            </div>

            <ul className="business__features">
              {c.features.map((feat) => (
                <li key={feat}>
                  <IconCheck size={15} />
                  {feat}
                </li>
              ))}
            </ul>
          </article>

          <article className="business__card business__card--franchise">
            <span className="care-tag">
              <span className="care-tag__icon">
                <CareIron size={17} />
              </span>
              <span className="care-tag__num">{f.tag}</span>
            </span>
            <h3>{f.title}</h3>
            <p className="business__desc">{f.desc}</p>

            {/* mini dashboard mock */}
            <div className="business__dash" aria-hidden>
              <div className="business__dash-row">
                <span className="mono">TASHKENT-01</span>
                <span className="business__spark">
                  {[40, 62, 48, 75, 58, 82, 90].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </span>
              </div>
              <div className="business__dash-row">
                <span className="mono">TASHKENT-02</span>
                <span className="business__spark">
                  {[30, 44, 58, 52, 66, 60, 74].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </span>
              </div>
              <div className="business__dash-row">
                <span className="mono">SAMARKAND-01</span>
                <span className="business__spark">
                  {[22, 35, 30, 46, 52, 61, 70].map((h, i) => (
                    <i key={i} style={{ height: `${h}%` }} />
                  ))}
                </span>
              </div>
            </div>

            <span className="business__soon mono">{f.soon}</span>
          </article>
        </div>
      </div>
    </section>
  );
}
