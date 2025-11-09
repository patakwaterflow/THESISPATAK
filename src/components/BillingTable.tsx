import React from "react";
import { billingData } from "../data/sampleData";

const BillingTable: React.FC = () => (
  <section>
    <h2 style={{ color: "#0057b8" }}>Automated Billing</h2>
    <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
      <thead>
        <tr style={{ background: "#0057b8", color: "#fff" }}>
          <th style={{ padding: "0.5rem" }}>Household</th>
          <th style={{ padding: "0.5rem" }}>Usage (m³)</th>
          <th style={{ padding: "0.5rem" }}>Amount Due (₱)</th>
          <th style={{ padding: "0.5rem" }}>Due Date</th>
          <th style={{ padding: "0.5rem" }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {billingData.map(({ household, usage, amount, due, status }, idx) => (
          <tr key={idx}>
            <td style={{ padding: "0.5rem" }}>{household}</td>
            <td style={{ padding: "0.5rem" }}>{usage}</td>
            <td style={{ padding: "0.5rem" }}>₱{amount.toFixed(2)}</td>
            <td style={{ padding: "0.5rem" }}>{due}</td>
            <td style={{ padding: "0.5rem", color: status === "Paid" ? "#0c7b21" : "#c70039" }}>
              {status}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

export default BillingTable;