"use client";

import { useState } from "react";

const target = 5;

export function StampDemo() {
  const [stamps, setStamps] = useState(3);
  const [notice, setNotice] = useState("");
  const ready = stamps === target;

  function advanceCard() {
    if (ready) {
      setStamps(0);
      setNotice("Reward redeemed. Your new card is ready.");
      return;
    }

    const next = stamps + 1;
    setStamps(next);
    setNotice(next === target ? "Your reward is ready to redeem." : "One stamp added.");
  }

  return (
    <div className="alf-pass" id="stamp-demo" role="group" aria-labelledby="alf-pass-title" tabIndex={-1}>
      <div className="alf-pass-label"><span aria-hidden="true">✳</span> Interactive demo</div>
      <strong id="alf-pass-title">Your rewards</strong>
      <div className="alf-pass-stamps" aria-hidden="true">
        {Array.from({ length: target }, (_, index) => (
          <span key={index} className={index < stamps ? "alf-stamp-filled" : undefined}>
            {index < stamps ? "✳" : null}
          </span>
        ))}
      </div>
      <p>{stamps} of {target} stamps earned · One stamp per bill of ₹250+</p>
      <div className="alf-pass-actions">
        <button type="button" onClick={advanceCard}>{ready ? "Redeem reward" : "Try ₹250 bill"}</button>
        <button type="button" onClick={() => setNotice("This bill is below the ₹250 minimum.")} hidden={ready}>
          Try ₹200 bill
        </button>
      </div>
      <p className="alf-pass-status" role="status">{notice}</p>
    </div>
  );
}
