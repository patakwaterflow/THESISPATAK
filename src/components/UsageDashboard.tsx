import React from "react";
import { usageData } from "../data/sampleData";

const UsageDashboard: React.FC = () => {
  // Summing today's usage for display
  const totalUsage = usageData.reduce((sum, entry) => sum + entry.usage, 0);

  return (
    <section>
      <h2 style={{ color: "#0057b8" }}>Real-Time Water Usage Overview</h2>
      <div style={{ display: "flex", gap: "2rem", marginTop: "1rem", flexWrap: "wrap" }}>
        <div style={{ padding: "2rem", background: "#e2f3ff", borderRadius: "12px", flex: "1 1 300px", boxShadow: "0 2px 8px #0057b822" }}>
          <h3>Total Usage Today</h3>
          <p style={{ fontSize: "2.5rem", margin: "0.5rem 0", color: "#0057b8" }}>{totalUsage} m³</p>
          <small>Across all monitored households</small>
        </div>
        <div style={{ flex: "2 1 500px" }}>
          <h3>Usage Breakdown</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff" }}>
            <thead>
              <tr style={{ background: "#0057b8", color: "#fff" }}>
                <th style={{ padding: "0.5rem" }}>Household</th>
                <th style={{ padding: "0.5rem" }}>Usage (m³)</th>
                <th style={{ padding: "0.5rem" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {usageData.map(({ household, usage, status }, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "0.5rem" }}>{household}</td>
                  <td style={{ padding: "0.5rem" }}>{usage}</td>
                  <td style={{ padding: "0.5rem", color: status === "Normal" ? "#0c7b21" : "#c70039" }}>
                    {status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default UsageDashboard;