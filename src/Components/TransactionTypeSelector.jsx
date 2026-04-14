import React from "react";

export default function TransactionTypeSelector({ value, onChange }) {
  return (
    <section className="qr-card">
      <h3 className="qr-section-title">Select Transaction Type</h3>

      <div className="qr-type-grid">
        <button
          type="button"
          className={`qr-type-card ${value === "input" ? "active input" : ""}`}
          onClick={() => onChange("input")}
        >
          <div className="qr-type-text">
            <strong>INPUT</strong>
            <span>(Add to Stock)</span>
          </div>
        </button>

        <button
          type="button"
          className={`qr-type-card ${value === "output" ? "active output" : ""}`}
          onClick={() => onChange("output")}
        >
          <div className="qr-type-text">
            <strong>OUTPUT</strong>
            <span>(Remove from Stock)</span>
          </div>
        </button>
      </div>
    </section>
  );
}