import React, { useEffect, useState } from "react";

const DashboardCards = ({ users = [], products = [], orders = [] }) => {
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setAnimated(true), 100);
        return () => clearTimeout(t);
    }, []);

    const revenue = orders.reduce((sum, o) => sum + (o.amount || 0), 0);

    const cards = [
        {
            title: "Total Users",
            value: users.length || 1250,
            change: "+12.5%",
            up: true,
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
            color: "#a78bfa",
            glow: "rgba(167,139,250,0.2)",
            sparkline: [40, 55, 48, 70, 60, 80, 75, 90, 85, 95],
        },
        {
            title: "Products",
            value: products.length || 350,
            change: "+4.2%",
            up: true,
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
            ),
            color: "#34d399",
            glow: "rgba(52,211,153,0.2)",
            sparkline: [60, 50, 65, 55, 70, 62, 78, 72, 80, 85],
        },
        {
            title: "Orders",
            value: orders.length || 890,
            change: "+8.1%",
            up: true,
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
                </svg>
            ),
            color: "#60a5fa",
            glow: "rgba(96,165,250,0.2)",
            sparkline: [30, 45, 40, 60, 55, 72, 65, 80, 75, 88],
        },
        {
            title: "Revenue",
            value: revenue ? `₹${(revenue / 100000).toFixed(2)}L` : "₹1.25L",
            change: "-2.3%",
            up: false,
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            ),
            color: "#fb923c",
            glow: "rgba(251,146,60,0.2)",
            sparkline: [80, 72, 85, 78, 70, 65, 72, 68, 74, 70],
        },
    ];

    const buildSparkPath = (data) => {
        const w = 80, h = 36;
        const min = Math.min(...data), max = Math.max(...data);
        const range = max - min || 1;
        const pts = data.map((v, i) => ({
            x: (i / (data.length - 1)) * w,
            y: h - ((v - min) / range) * (h - 4) - 2,
        }));
        return pts.reduce((acc, pt, i) => {
            if (i === 0) return `M${pt.x},${pt.y}`;
            const prev = pts[i - 1];
            const cpx = (prev.x + pt.x) / 2;
            return `${acc} C${cpx},${prev.y} ${cpx},${pt.y} ${pt.x},${pt.y}`;
        }, "");
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .nx-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        @media (max-width: 1100px) {
          .nx-cards-grid { grid-template-columns: repeat(2, 1fr); }
        }

        .nx-stat-card {
          border-radius: 16px;
          padding: 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          opacity: 0;
          transform: translateY(16px);
          position: relative;
          overflow: hidden;
        }

        .nx-stat-card.visible {
          animation: card-in 0.45s ease forwards;
        }

        @keyframes card-in {
          to { opacity: 1; transform: translateY(0); }
        }

        .nx-stat-card:hover {
          transform: translateY(-3px);
          border-color: rgba(255,255,255,0.12);
        }

        .nx-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .nx-card-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .nx-card-change {
          display: flex;
          align-items: center;
          gap: 3px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          font-weight: 500;
          padding: 3px 8px;
          border-radius: 20px;
        }

        .nx-change-up {
          color: #34d399;
          background: rgba(52,211,153,0.1);
        }

        .nx-change-down {
          color: #f43f5e;
          background: rgba(244,63,94,0.1);
        }

        .nx-card-value {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2rem;
          color: #f1f5f9;
          line-height: 1;
          margin-bottom: 4px;
          letter-spacing: -0.5px;
        }

        .nx-card-title {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 14px;
        }

        .nx-sparkline {
          overflow: visible;
        }
      `}</style>

            <div className="nx-cards-grid">
                {cards.map((card, i) => (
                    <div
                        key={card.title}
                        className={`nx-stat-card ${animated ? "visible" : ""}`}
                        style={{
                            animationDelay: `${i * 0.08}s`,
                            boxShadow: `0 0 0 0 ${card.glow}`,
                        }}
                        onMouseEnter={e => e.currentTarget.style.boxShadow = `0 8px 30px ${card.glow}`}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 0 0 ${card.glow}`}
                    >
                        <div className="nx-card-top">
                            <div
                                className="nx-card-icon"
                                style={{ background: `${card.color}18`, color: card.color }}
                            >
                                {card.icon}
                            </div>
                            <div className={`nx-card-change ${card.up ? "nx-change-up" : "nx-change-down"}`}>
                                {card.up ? "▲" : "▼"} {card.change}
                            </div>
                        </div>

                        <div className="nx-card-value">{card.value}</div>
                        <div className="nx-card-title">{card.title}</div>

                        <svg
                            className="nx-sparkline"
                            width="100%"
                            height="36"
                            viewBox="0 0 80 36"
                            preserveAspectRatio="none"
                        >
                            <defs>
                                <linearGradient id={`spark-${i}`} x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor={card.color} stopOpacity="0.3" />
                                    <stop offset="100%" stopColor={card.color} stopOpacity="1" />
                                </linearGradient>
                            </defs>
                            <path
                                d={buildSparkPath(card.sparkline)}
                                fill="none"
                                stroke={`url(#spark-${i})`}
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                ))}
            </div>
        </>
    );
};

export default DashboardCards;