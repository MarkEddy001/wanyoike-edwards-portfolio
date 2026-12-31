"use client";

import { useState } from "react";

type Layer = { name: string; detail: string };

export default function PortfolioEngineeringVisual({
  layers,
  label,
  architectureTag,
  systemLabel,
}: {
  layers: Layer[];
  label: string;
  architectureTag: string;
  systemLabel: string;
}) {
  const [active, setActive] = useState(0);
  const selected = layers[active] ?? layers[0];

  return (
    <section className="story-visual-shell" aria-label={label}>
      <div className="story-visual-grid" aria-hidden="true" />
      <div className="story-visual-orbit story-visual-orbit-one" aria-hidden="true" />
      <div className="story-visual-orbit story-visual-orbit-two" aria-hidden="true" />
      <div className="story-visual-heading">
        <span className="story-visual-kicker">{label.toLocaleUpperCase()} / 01</span>
        <span className="story-visual-live"><i /> {architectureTag}</span>
      </div>

      <div className="story-visual-stage">
        <div className="story-visual-stack" aria-hidden="true">
          {layers.map((layer, index) => (
            <div
              className={`story-visual-layer story-visual-layer-${index % 5}${active === index ? " is-active" : ""}`}
              key={layer.name}
              style={{ transform: `translate3d(0, ${index * 11}px, ${(layers.length - index) * 13}px) rotateX(0deg)` }}
            >
              <span className="story-visual-layer-index">0{index + 1}</span>
              <span className="story-visual-layer-name">{layer.name}</span>
              <span className="story-visual-layer-mark" />
            </div>
          ))}
        </div>
        <div className="story-visual-caption">
          <span>{systemLabel}</span>
          <strong>01—05</strong>
        </div>
      </div>

      <div className="story-visual-controls" role="tablist" aria-label={label}>
        {layers.map((layer, index) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="story-visual-detail"
            className={`story-visual-tab${active === index ? " is-active" : ""}`}
            key={layer.name}
            onClick={() => setActive(index)}
          >
            <span>0{index + 1}</span>
            {layer.name}
          </button>
        ))}
      </div>
      <div className="story-visual-detail" id="story-visual-detail" role="tabpanel">
        <span className="story-visual-detail-dot" />
        <div>
          <strong>{selected?.name}</strong>
          <p>{selected?.detail}</p>
        </div>
      </div>
    </section>
  );
}
