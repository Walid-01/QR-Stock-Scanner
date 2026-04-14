import React from "react";

export default function ScannerHeader({ title, subtitle }) {
  return (
    <div>
      <h1 className="qr-page-title">{title}</h1>
      <p className="qr-page-subtitle">{subtitle}</p>
    </div>
  );
}
