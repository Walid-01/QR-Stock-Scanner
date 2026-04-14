import React from "react";
import { History } from "lucide-react";

export default function RecentTransactions({ transactions = [] }) {
  return (
    <section className="qr-card qr-history-card">
      <h3 className="qr-section-title with-icon">
        <History size={14} />
        <span>Recent Transactions</span>
      </h3>

      {transactions.length === 0 ? (
        <div className="qr-empty-history">No transactions yet</div>
      ) : (
        <div className="qr-history-list">
          {transactions.map((item) => (
            <div key={item.id} className="qr-history-item">
              <div className="qr-history-left">
                <strong>{item.material}</strong>
                <span>{item.date}</span>
              </div>

              <div
                className={`qr-history-badge ${
                  item.type === "input" ? "input" : "output"
                }`}
              >
                {item.type}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}