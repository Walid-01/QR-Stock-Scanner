import React, { useState } from "react";
import SlideBare from "../Components/SlideBare";
import ScannerHeader from "../Components/ScannerHeader";
import ThemeToggle from "../Components/ThemeToggle";
import TransactionTypeSelector from "../Components/TransactionTypeSelector";
import ScanPanel from "../Components/ScanPanel";
import RecentTransactions from "../Components/RecentTransactions";

export default function QRStockScanner() {
  const [transactionType, setTransactionType] = useState("input");
  const [transactions, setTransactions] = useState([]);
  const [scannedValue, setScannedValue] = useState("");

  const handleScan = (value) => {
    setScannedValue(value);

    const newTransaction = {
      id: Date.now(),
      material: value,
      type: transactionType,
      date: new Date().toLocaleString(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  };

  return (
    <div className="qr-layout">
      <SlideBare activeLabel="QR Scanner" />

      <main className="qr-main">
        <div className="qr-page-shell">
          <div className="qr-topbar">
            <ScannerHeader
              title="QR Stock Scanner"
              subtitle="Scan QR codes to manage inventory input/output"
            />
            <ThemeToggle />
          </div>

          <TransactionTypeSelector
            value={transactionType}
            onChange={setTransactionType}
          />

          <ScanPanel onScan={handleScan} />

          {scannedValue ? (
            <section className="qr-card">
              <h3 className="qr-section-title">Scanned Result</h3>
              <div className="qr-result-box big">
                <strong>QR Value:</strong>
                <span>{scannedValue}</span>
              </div>
            </section>
          ) : null}

          <RecentTransactions transactions={transactions} />
        </div>
      </main>
    </div>
  );
}