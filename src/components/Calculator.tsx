import { useMemo, useState } from "react";
import { useLang } from "../i18n/LangContext";
import { useReveal } from "../hooks/useReveal";
import { SectionTag } from "./SectionTag";
import {
  CareWash,
  IconBag,
  IconCarpet,
  IconCoat,
  IconCurtain,
  IconShoe,
  IconSofa,
  IconSuit,
} from "./icons";
import "./Calculator.scss";

type ItemKey = "palto" | "kostyum" | "gilam" | "divan" | "parda" | "poyabzal" | "sumka";

const CATALOG: { key: ItemKey; price: number; days: number; icon: React.ReactNode }[] = [
  { key: "palto", price: 90_000, days: 2, icon: <IconCoat /> },
  { key: "kostyum", price: 85_000, days: 2, icon: <IconSuit /> },
  { key: "gilam", price: 130_000, days: 3, icon: <IconCarpet /> },
  { key: "divan", price: 350_000, days: 3, icon: <IconSofa /> },
  { key: "parda", price: 75_000, days: 2, icon: <IconCurtain /> },
  { key: "poyabzal", price: 120_000, days: 2, icon: <IconShoe /> },
  { key: "sumka", price: 160_000, days: 2, icon: <IconBag /> },
];

const FREE_COURIER_FROM = 100_000;

const fmt = (n: number) => n.toLocaleString("ru-RU").replace(/,/g, " ");

export function Calculator() {
  const { t } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const [counts, setCounts] = useState<Record<ItemKey, number>>({
    palto: 0,
    kostyum: 1,
    gilam: 1,
    divan: 0,
    parda: 0,
    poyabzal: 0,
    sumka: 0,
  });

  const change = (key: ItemKey, delta: number) =>
    setCounts((c) => ({ ...c, [key]: Math.max(0, Math.min(9, c[key] + delta)) }));

  const { total, days, hasItems } = useMemo(() => {
    let total = 0;
    let days = 0;
    for (const item of CATALOG) {
      const n = counts[item.key];
      if (n > 0) {
        total += item.price * n;
        days = Math.max(days, item.days);
      }
    }
    return { total, days, hasItems: total > 0 };
  }, [counts]);

  const courierFree = total >= FREE_COURIER_FROM;

  return (
    <section className="section section--white" id="calc">
      <div className="container">
        <div className="section-head">
          <SectionTag num="02" label={t.module} icon={<CareWash size={18} />} />
          <h2>{t.calc.title}</h2>
          <p>{t.calc.lead}</p>
        </div>

        <div className="calc reveal" ref={ref}>
          <div className="calc__items">
            {CATALOG.map((item) => {
              const n = counts[item.key];
              return (
                <div key={item.key} className={`calc__item ${n > 0 ? "is-picked" : ""}`}>
                  <span className="calc__item-icon">{item.icon}</span>
                  <span className="calc__item-name">{t.calc.items[item.key]}</span>
                  <span className="calc__item-price mono">
                    {fmt(item.price)} {t.calc.sum}
                  </span>
                  <div className="calc__stepper">
                    <button
                      onClick={() => change(item.key, -1)}
                      aria-label={`− ${t.calc.items[item.key]}`}
                      disabled={n === 0}
                    >
                      −
                    </button>
                    <span className="mono">{n}</span>
                    <button
                      onClick={() => change(item.key, 1)}
                      aria-label={`+ ${t.calc.items[item.key]}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="calc__receipt">
            <div className="calc__receipt-hole" aria-hidden />
            <h3 className="mono">TANZIF</h3>

            {hasItems ? (
              <>
                <ul className="calc__receipt-lines">
                  {CATALOG.filter((i) => counts[i.key] > 0).map((i) => (
                    <li key={i.key}>
                      <span>
                        {t.calc.items[i.key]} × {counts[i.key]}
                      </span>
                      <span className="mono">{fmt(i.price * counts[i.key])}</span>
                    </li>
                  ))}
                </ul>
                <div className="calc__receipt-row calc__receipt-row--total">
                  <span>{t.calc.total}</span>
                  <span className="mono">
                    {fmt(total)} {t.calc.sum}
                  </span>
                </div>
                <div className="calc__receipt-row">
                  <span>{t.calc.courier}</span>
                  <span className={courierFree ? "calc__free" : "mono"}>
                    {courierFree ? t.calc.free : `20 000 ${t.calc.sum}`}
                  </span>
                </div>
                <div className="calc__receipt-row">
                  <span>{t.calc.time}</span>
                  <span className="mono">
                    {days} {t.calc.days}
                  </span>
                </div>
                <button className="btn btn--primary calc__order">{t.calc.order}</button>
                <p className="calc__note">{t.calc.courierNote}</p>
              </>
            ) : (
              <p className="calc__empty">{t.calc.empty}</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
