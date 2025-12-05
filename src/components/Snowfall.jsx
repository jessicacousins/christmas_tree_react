import React from "react";
import "./Snowfall.css";

export default function Snowfall() {
  const flakes = Array.from({ length: 70 });

  return (
    <div className="snow-container">
      {flakes.map((_, i) => {
        const x = Math.random(); // 0–1 across the width
        const d = Math.random(); // 0–1 for duration/offset
        return (
          <div key={i} className="snowflake" style={{ "--x": x, "--d": d }} />
        );
      })}
    </div>
  );
}
