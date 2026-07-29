"use client";

import { useState } from "react";

export default function Home() {
  const [online, setOnline] = useState(true);
  const [relay1, setRelay1] = useState("OFF");
  const [relay2, setRelay2] = useState("ON");

  const toggleRelay = (num) => {
    if (!online) return;
    if (num === 1) setRelay1(relay1 === "ON" ? "OFF" : "ON");
    if (num === 2) setRelay2(relay2 === "ON" ? "OFF" : "ON");
  };

  const temperature = online ? 24.5 : null;
  const humidity = online ? 67 : null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8faf7",
        color: "#2d3a25",
        fontFamily: "monospace, system-ui, sans-serif",
      }}
    >
      <header
        style={{
          background: "#ffffff",
          borderBottom: "2px solid #e0e6dc",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#2e7d32",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          SmartPlanter
        </h1>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
            background: online ? "#4caf50" : "#c62828",
            color: "#ffffff",
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#ffffff",
              animation: online ? "pulse 2s infinite" : "none",
            }}
          />
          {online ? "ONLINE" : "OFFLINE"}
        </div>
      </header>

      <main style={{ padding: "60px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 20,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              background: "#ffffff",
              border: `2px solid ${online ? "#d7ccc8" : "#e0e0e0"}`,
              borderRadius: 12,
              padding: 24,
              opacity: online ? 1 : 0.5,
              transition: "none",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  color: "#8d6e63",
                }}
              >
                Relay 1
              </span>
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                marginBottom: 16,
                color: relay1 === "ON" ? "#2e7d32" : "#8d6e63",
              }}
            >
              {relay1}
            </div>
            <button
              onClick={() => toggleRelay(1)}
              disabled={!online}
              style={{
                width: "100%",
                padding: 12,
                border: "2px solid #5d4037",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 700,
                cursor: online ? "pointer" : "not-allowed",
                background: online ? "#5d4037" : "#f5f5f5",
                color: online ? "#ffffff" : "#bdbdbd",
              }}
            >
              {online ? "TOGGLE" : "DISABLED"}
            </button>
          </div>

          <div
            style={{
              background: "#ffffff",
              border: `2px solid ${online ? "#d7ccc8" : "#e0e0e0"}`,
              borderRadius: 12,
              padding: 24,
              opacity: online ? 1 : 0.5,
              transition: "none",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  color: "#8d6e63",
                }}
              >
                Relay 2
              </span>
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                marginBottom: 16,
                color: relay2 === "ON" ? "#2e7d32" : "#8d6e63",
              }}
            >
              {relay2}
            </div>
            <button
              onClick={() => toggleRelay(2)}
              disabled={!online}
              style={{
                width: "100%",
                padding: 12,
                border: "2px solid #5d4037",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 700,
                cursor: online ? "pointer" : "not-allowed",
                background: online ? "#5d4037" : "#f5f5f5",
                color: online ? "#ffffff" : "#bdbdbd",
              }}
            >
              {online ? "TOGGLE" : "DISABLED"}
            </button>
          </div>

          <div
            style={{
              gridColumn: "span 2",
              background: "#ffffff",
              border: `2px solid ${online ? "#d7ccc8" : "#e0e0e0"}`,
              borderRadius: 12,
              padding: 24,
              opacity: online ? 1 : 0.5,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 30,
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    color: "#8d6e63",
                    marginBottom: 12,
                  }}
                >
                  Temperature
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 56,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: online ? "#2e7d32" : "#bdbdbd",
                    }}
                  >
                    {temperature !== null ? temperature.toFixed(1) : "--"}
                  </span>
                  <span
                    style={{ fontSize: 24, fontWeight: 500, color: "#8d6e63" }}
                  >
                    °C
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 10,
                    background: "#efebe9",
                    borderRadius: 5,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      borderRadius: 5,
                      width:
                        temperature !== null
                          ? `${Math.min((temperature / 50) * 100, 100)}%`
                          : "0%",
                      background: online ? "#66bb6a" : "#d7ccc8",
                    }}
                  />
                </div>
              </div>

              <div
                style={{ width: 1, background: "#e0e6dc", margin: "0 10px" }}
              />

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    color: "#8d6e63",
                    marginBottom: 12,
                  }}
                >
                  Humidity
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 56,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: online ? "#2e7d32" : "#bdbdbd",
                    }}
                  >
                    {humidity !== null ? humidity : "--"}
                  </span>
                  <span
                    style={{ fontSize: 24, fontWeight: 500, color: "#8d6e63" }}
                  >
                    %
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 10,
                    background: "#efebe9",
                    borderRadius: 5,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      borderRadius: 5,
                      width: humidity !== null ? `${humidity}%` : "0%",
                      background: online ? "#66bb6a" : "#d7ccc8",
                    }}
                  />
                </div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#8d6e63", marginTop: 16 }}>
              Last reading: {online ? "14:32:07" : "--"}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "32px 40px",
            background: "#ffffff",
            border: "2px solid #e0e6dc",
            borderRadius: 12,
            fontSize: 13,
            color: "#8d6e63",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}
        >
          <span>Location: Greenhouse A</span>
          <span>
            {online ? "Updated 3 seconds ago" : "Waiting for connection..."}
          </span>
        </div>
      </main>
    </div>
  );
}
