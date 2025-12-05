import React, { useState, useEffect } from "react";
import "./ChristmasTree.css";

export default function ChristmasTree() {
  const [lightsOn, setLightsOn] = useState(true);
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      animationDuration: Math.random() * 3 + 2,
      opacity: Math.random() * 0.8 + 0.2,
    }));
    setSnowflakes(flakes);
  }, []);

  const layers = Array.from({ length: 25 });

  const ornaments = [
    { id: 1, color: "red", size: "large", top: "20%", left: "48%" },
    { id: 2, color: "gold", size: "medium", top: "28%", left: "35%" },
    { id: 3, color: "blue", size: "medium", top: "32%", left: "60%" },
    { id: 4, color: "pink", size: "large", top: "40%", left: "45%" },
    { id: 5, color: "white", size: "small", top: "45%", left: "30%" },
    { id: 6, color: "green", size: "medium", top: "48%", left: "65%" },
    { id: 7, color: "purple", size: "small", top: "55%", left: "40%" },
    { id: 8, color: "cyan", size: "large", top: "60%", left: "55%" },
    { id: 9, color: "red", size: "medium", top: "65%", left: "25%" },
    { id: 10, color: "gold", size: "small", top: "70%", left: "70%" },
  ];

  const lights = Array.from({ length: 30 }, (_, i) => {
    const colors = [
      "#ff0000",
      "#00ff00",
      "#0000ff",
      "#ffff00",
      "#ff00ff",
      "#00ffff",
    ];
    const angle = (i / 30) * Math.PI * 2;
    const radius = 80 + (i % 3) * 30;
    const height = 20 + (i / 30) * 60;

    return {
      id: i,
      color: colors[i % colors.length],
      top: `${height}%`,
      left: `${50 + (Math.cos(angle) * radius) / 5}%`,
      animationDelay: `${i * 0.1}s`,
    };
  });

  return (
    <div className="christmas-scene">
      <div className="tree-container">
        <div className="tree-wrapper">
          <div className="tree-star"></div>

          <div className="tree-layers">
            {layers.map((_, i) => {
              const progress = i / layers.length;
              const width = 20 + progress * 60;

              return (
                <div
                  key={i}
                  className="tree-layer"
                  style={{
                    width: `${width}%`,
                    transform: `translateY(${i * 1.5}%)`,
                    opacity: 0.9 + progress * 0.1,
                  }}
                ></div>
              );
            })}
          </div>

          {ornaments.map((ornament) => (
            <div
              key={ornament.id}
              className={`orn ${ornament.color} ${ornament.size}`}
              style={{
                top: ornament.top,
                left: ornament.left,
              }}
            ></div>
          ))}

          {lights.map((light) => (
            <div
              key={light.id}
              className={`light-bulb ${lightsOn ? "on" : "off"}`}
              style={{
                top: light.top,
                left: light.left,
                backgroundColor: lightsOn ? light.color : "#333",
                animationDelay: light.animationDelay,
              }}
            ></div>
          ))}

          <div className="tree-trunk"></div>
        </div>
      </div>

      <div className="snow-container">
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            className="snowflake"
            style={{
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              left: `${flake.left}%`,
              animationDuration: `${flake.animationDuration}s`,
              opacity: flake.opacity,
            }}
          ></div>
        ))}
      </div>

      <div className="controls">
        <button
          className={`light-switch ${lightsOn ? "on" : "off"}`}
          onClick={() => setLightsOn(!lightsOn)}
        >
          {lightsOn ? "Turn Off Lights" : "Turn On Lights"}
        </button>
      </div>
    </div>
  );
}
