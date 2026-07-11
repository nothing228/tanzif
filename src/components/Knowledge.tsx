import { useState } from "react";
import { useLang } from "../i18n/LangContext";
import { useReveal } from "../hooks/useReveal";
import { SectionTag } from "./SectionTag";
import { CareHand, IconSearch } from "./icons";
import "./Knowledge.scss";

export function Knowledge() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <section className="section section--white" id="knowledge">
      <div className="container">
        <div className="section-head">
          <SectionTag num="16" label={t.module} icon={<CareHand size={18} />} />
          <h2>{t.knowledge.title}</h2>
          <p>{t.knowledge.lead}</p>
        </div>

        <div className="knowledge reveal" ref={ref}>
          <div className="knowledge__cards">
            {t.knowledge.cards.map((c, i) => (
              <article key={c.title} className="knowledge__card">
                <span className="knowledge__num mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </article>
            ))}
          </div>

          <div className="knowledge__search">
            <h3>{t.knowledge.searchTitle}</h3>
            <div className="knowledge__input">
              <IconSearch size={18} />
              <input type="text" placeholder={t.knowledge.searchPlaceholder} readOnly />
            </div>
            <div className="knowledge__chips" key={lang}>
              {t.knowledge.chips.map((chip, i) => (
                <button
                  key={chip.q}
                  className={`knowledge__chip ${picked === i ? "is-active" : ""}`}
                  onClick={() => setPicked(picked === i ? null : i)}
                >
                  {chip.q}
                </button>
              ))}
            </div>
            {picked !== null && (
              <p className="knowledge__answer">
                <strong>{t.knowledge.chips[picked].q}:</strong> {t.knowledge.chips[picked].a}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
