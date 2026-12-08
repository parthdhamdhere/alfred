"use client";

import { useState } from "react";

const cohortSize = 200;
const windows = [
  { days: 30, returns: 48 },
  { days: 60, returns: 68 },
  { days: 90, returns: 82 },
];

export function RetentionChart() {
  const [selected, setSelected] = useState(windows[0]);
  const rate = selected.returns / cohortSize * 100;

  return (
    <div className="alf-retention">
      <div className="alf-retention-summary">
        <p className="alf-retention-note">Illustrative data</p>
        <div className="alf-retention-controls" role="group" aria-label="Return window">
          {windows.map((window) => (
            <button key={window.days} type="button" aria-pressed={selected === window} onClick={() => setSelected(window)}>
              {window.days} days
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className="alf-retention-rate">{rate}%</p>
          <p>{selected.returns} of {cohortSize} first-time customers returned within {selected.days} days.</p>
        </div>
      </div>
      <figure className="alf-retention-figure">
        <figcaption>Share who made a second purchase</figcaption>
        <ol>
          {windows.map((window) => {
            const share = window.returns / cohortSize * 100;
            return (
              <li key={window.days} className={selected === window ? "alf-retention-selected" : undefined}>
                <span>{window.days} days</span>
                <span className="alf-retention-track" aria-hidden="true">
                  <span style={{ width: share + "%" }} />
                </span>
                <strong>{share}%</strong>
              </li>
            );
          })}
        </ol>
        <p>Measured from each customer’s first purchase. Each longer window includes earlier returns.</p>
      </figure>
    </div>
  );
}
