import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext";
import { useReveal } from "../hooks/useReveal";
import { SectionTag } from "./SectionTag";
import { CareDryClean, IconSend } from "./icons";
import "./Concierge.scss";

/* chat plays in stages: 0 nothing, 1 user msg, 2 typing, 3 ai reply, 4 operator btn */
export function Concierge() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const [stage, setStage] = useState(0);
  const timers = useRef<number[]>([]);

  const play = () => {
    timers.current.forEach(clearTimeout);
    setStage(0);
    const delays: [number, number][] = [
      [300, 1],
      [1100, 2],
      [2600, 3],
      [3400, 4],
    ];
    timers.current = delays.map(([ms, s]) =>
      window.setTimeout(() => setStage(s), ms),
    );
  };

  // start when scrolled into view; replay on language change
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.current.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <section className="section" id="concierge">
      <div className="container">
        <div className="section-head">
          <SectionTag num="07" label={t.module} icon={<CareDryClean size={18} />} />
          <h2>{t.concierge.title}</h2>
          <p>{t.concierge.lead}</p>
        </div>

        <div className="concierge reveal" ref={ref}>
          <div className="concierge__phone">
            <div className="concierge__head">
              <span className="concierge__avatar">AI</span>
              <div>
                <strong>TANZIF AI</strong>
                <span className="concierge__status">
                  <i /> online
                </span>
              </div>
            </div>

            <div className="concierge__chat">
              {stage >= 1 && (
                <div className="concierge__msg concierge__msg--user">
                  <span className="concierge__photo mono">📎 {t.concierge.photo}</span>
                  <p>{t.concierge.userMsg}</p>
                </div>
              )}

              {stage === 2 && (
                <div className="concierge__msg concierge__msg--ai concierge__msg--typing">
                  <span className="concierge__typing">
                    <i />
                    <i />
                    <i />
                  </span>
                  {t.concierge.typing}
                </div>
              )}

              {stage >= 3 && (
                <div className="concierge__msg concierge__msg--ai">
                  <div className="concierge__verdict">
                    <span className="concierge__chance mono">85%</span>
                    <span>{t.concierge.aiChance}</span>
                  </div>
                  <dl className="concierge__facts">
                    <div>
                      <dt>{t.concierge.aiPrice}</dt>
                      <dd className="mono">{t.concierge.aiPriceV}</dd>
                    </div>
                    <div>
                      <dt>{t.concierge.aiTime}</dt>
                      <dd className="mono">{t.concierge.aiTimeV}</dd>
                    </div>
                  </dl>
                </div>
              )}

              {stage >= 4 && (
                <button className="btn btn--primary concierge__operator">
                  <IconSend size={16} />
                  {t.concierge.operator}
                </button>
              )}
            </div>

            <button className="concierge__replay mono" onClick={play}>
              ↺ {t.concierge.replay}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
