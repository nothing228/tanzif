import { useState } from "react";
import { useLang } from "../i18n/LangContext";
import { useReveal } from "../hooks/useReveal";
import { SectionTag } from "./SectionTag";
import { IconPin, CareHand } from "./icons";
import "./Pickup.scss";

export function Pickup() {
  const { t } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const [noCall, setNoCall] = useState(true);

  const fields = [
    { label: t.pickup.door, value: t.pickup.doorV },
    { label: t.pickup.intercom, value: t.pickup.intercomV },
    { label: t.pickup.floor, value: t.pickup.floorV },
    { label: t.pickup.entrance, value: t.pickup.entranceV },
  ];

  return (
    <section className="section" id="pickup">
      <div className="container">
        <div className="section-head">
          <SectionTag num="03" label={t.module} icon={<CareHand size={18} />} />
          <h2>{t.pickup.title}</h2>
          <p>{t.pickup.lead}</p>
        </div>

        <div className="pickup reveal" ref={ref}>
          {/* stylised map */}
          <div className="pickup__map" aria-hidden>
            <svg viewBox="0 0 520 360" preserveAspectRatio="xMidYMid slice">
              <rect width="520" height="360" fill="#e3edeb" />
              {/* blocks */}
              <g fill="#d3e2df">
                <rect x="20" y="20" width="130" height="90" rx="8" />
                <rect x="180" y="20" width="150" height="90" rx="8" />
                <rect x="360" y="20" width="140" height="90" rx="8" />
                <rect x="20" y="140" width="130" height="80" rx="8" />
                <rect x="360" y="140" width="140" height="80" rx="8" />
                <rect x="20" y="250" width="130" height="90" rx="8" />
                <rect x="180" y="250" width="150" height="90" rx="8" />
                <rect x="360" y="250" width="140" height="90" rx="8" />
              </g>
              {/* park */}
              <rect x="180" y="140" width="150" height="80" rx="8" fill="#cfe6d9" />
              {/* roads */}
              <g stroke="#f2f7f6" strokeWidth="18">
                <path d="M0 125h520" />
                <path d="M0 235h520" />
                <path d="M165 0v360" />
                <path d="M345 0v360" />
              </g>
              {/* route */}
              <path
                className="pickup__route"
                d="M60 340 V 235 H 255 V 180"
                fill="none"
                stroke="var(--aqua-deep)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="10 8"
              />
              <circle cx="60" cy="340" r="8" fill="var(--aqua-deep)" />
            </svg>
            <div className="pickup__pin">
              <IconPin size={30} />
            </div>
            <div className="pickup__address">
              <span className="pickup__address-label mono">{t.pickup.addressLabel}</span>
              <strong>{t.pickup.address}</strong>
            </div>
          </div>

          {/* form mock */}
          <div className="pickup__form">
            <div className="pickup__fields">
              {fields.map((f) => (
                <div key={f.label} className="pickup__field">
                  <span className="pickup__field-label">{f.label}</span>
                  <span className="pickup__field-value mono">{f.value}</span>
                </div>
              ))}
            </div>

            <button
              className={`pickup__toggle ${noCall ? "is-on" : ""}`}
              role="switch"
              aria-checked={noCall}
              onClick={() => setNoCall(!noCall)}
            >
              <span className="pickup__toggle-track">
                <span className="pickup__toggle-thumb" />
              </span>
              {t.pickup.noCall}
            </button>

            <label className="pickup__note">
              <span className="pickup__field-label">{t.pickup.note}</span>
              <input type="text" placeholder={t.pickup.notePlaceholder} />
            </label>

            <button className="btn btn--primary pickup__call">{t.pickup.call}</button>
            <p className="pickup__eta mono">{t.pickup.eta}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
