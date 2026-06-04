import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const features = [
    {
        title: "Modern Dashboard",
        description: "Professional admin dashboard with analytics, charts, and a fully responsive dark UI.",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
            </svg>
        ),
        color: "#a78bfa",
    },
    {
        title: "Advanced Analytics",
        description: "Track users, products, orders, and revenue with visual sparklines and live stats.",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
            </svg>
        ),
        color: "#60a5fa",
    },
    {
        title: "Secure Auth",
        description: "JWT authentication with protected routes, role-based access, and secure sessions.",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        color: "#34d399",
    },
    {
        title: "Easy Management",
        description: "Manage products, users, and orders from a single unified interface with real-time updates.",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
            </svg>
        ),
        color: "#fb923c",
    },
];

const stack = [
    { label: "React.js", detail: "Frontend UI", color: "#60a5fa" },
    { label: "Node.js", detail: "Runtime", color: "#34d399" },
    { label: "Express.js", detail: "REST API", color: "#fb923c" },
    { label: "MongoDB", detail: "Database", color: "#a78bfa" },
    { label: "JWT", detail: "Auth", color: "#f472b6" },
    { label: "MUI", detail: "Components", color: "#38bdf8" },
];

const About = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 50);
        return () => clearTimeout(t);
    }, []);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nx-about-root {
          display: flex;
          min-height: 100vh;
          background: #080a14;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .nx-aurora {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; z-index: 0;
        }
        .nx-aurora-1 {
          position: absolute; top: -200px; right: -100px; width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%);
          animation: float-1 12s ease-in-out infinite;
        }
        .nx-aurora-2 {
          position: absolute; bottom: -100px; left: 100px; width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(96,165,250,0.05) 0%, transparent 70%);
          animation: float-2 15s ease-in-out infinite;
        }
        @keyframes float-1 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-30px,30px); } }
        @keyframes float-2 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(25px,-20px); } }

        .nx-about-main {
          flex: 1;
          margin-left: 240px;
          padding: 88px 32px 40px;
          position: relative;
          z-index: 1;
        }

        .nx-fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .nx-fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .nx-about-header {
          margin-bottom: 36px;
        }

        .nx-about-eyebrow {
          font-size: 0.72rem;
          color: #a78bfa;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .nx-about-h1 {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2.2rem;
          color: #f1f5f9;
          letter-spacing: -0.5px;
          line-height: 1.1;
          margin-bottom: 10px;
        }

        .nx-about-h1 span {
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nx-about-sub {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.7;
          max-width: 520px;
        }

        /* Overview card */
        .nx-overview-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 28px;
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
        }

        .nx-overview-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #a78bfa, #60a5fa, #34d399);
        }

        .nx-overview-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.05rem;
          color: #e2e8f0;
          margin-bottom: 12px;
        }

        .nx-overview-text {
          font-size: 0.85rem;
          color: #64748b;
          line-height: 1.8;
        }

        /* Features grid */
        .nx-features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 28px;
        }

        @media (max-width: 1100px) {
          .nx-features-grid { grid-template-columns: repeat(2, 1fr); }
        }

        .nx-feature-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          padding: 20px;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .nx-feature-card:hover {
          transform: translateY(-4px);
        }

        .nx-feature-icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
        }

        .nx-feature-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          color: #e2e8f0;
          margin-bottom: 7px;
        }

        .nx-feature-desc {
          font-size: 0.78rem;
          color: #475569;
          line-height: 1.6;
        }

        /* Stack chips */
        .nx-stack-section { margin-bottom: 28px; }

        .nx-section-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #475569;
          margin-bottom: 14px;
        }

        .nx-stack-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .nx-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 10px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          transition: border-color 0.2s;
        }

        .nx-chip:hover { border-color: rgba(255,255,255,0.14); }

        .nx-chip-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .nx-chip-label {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 0.82rem;
          color: #e2e8f0;
        }

        .nx-chip-detail {
          font-size: 0.72rem;
          color: #475569;
        }

        /* Dev card */
        .nx-dev-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 32px;
          text-align: center;
          max-width: 360px;
          margin: 0 auto;
        }

        .nx-dev-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.6rem;
          color: #fff;
        }

        .nx-dev-name {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.2rem;
          color: #f1f5f9;
          margin-bottom: 4px;
        }

        .nx-dev-role {
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 20px;
        }

        .nx-contact-btn {
          padding: 10px 28px;
          border-radius: 10px;
          background: linear-gradient(135deg, #a78bfa, #7c3aed);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 0.85rem;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }

        .nx-contact-btn:hover { opacity: 0.88; transform: scale(1.03); }
      `}</style>

            <div className="nx-about-root">
                <div className="nx-aurora">
                    <div className="nx-aurora-1" />
                    <div className="nx-aurora-2" />
                </div>

                <Navbar />
                <Sidebar />

                <main className="nx-about-main">
                    <div className={`nx-fade-in ${visible ? "visible" : ""}`}>
                        <div className="nx-about-header">
                            <div className="nx-about-eyebrow">Platform Documentation</div>
                            <h1 className="nx-about-h1">About <span>Nexus Admin</span></h1>
                            <p className="nx-about-sub">
                                A complete MERN Stack admin dashboard built with React.js, Node.js, Express.js, and MongoDB.
                            </p>
                        </div>

                        {/* Overview */}
                        <div className="nx-overview-card">
                            <div className="nx-overview-title">Project Overview</div>
                            <p className="nx-overview-text">
                                This admin dashboard is a complete content management and analytics system.
                                It includes authentication, protected routes, dashboard analytics, products management,
                                users management, orders handling, a responsive UI with dark theme, and interactive data visualization.
                                Built with modern best practices for performance, security, and maintainability.
                            </p>
                        </div>

                        {/* Features */}
                        <div className="nx-section-label">Core Features</div>
                        <div className="nx-features-grid">
                            {features.map((f, i) => (
                                <div
                                    key={f.title}
                                    className="nx-feature-card"
                                    style={{ transitionDelay: `${i * 0.06}s`, borderColor: `${f.color}20` }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = `${f.color}40`}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = `${f.color}20`}
                                >
                                    <div
                                        className="nx-feature-icon"
                                        style={{ background: `${f.color}15`, color: f.color }}
                                    >
                                        {f.icon}
                                    </div>
                                    <div className="nx-feature-title">{f.title}</div>
                                    <div className="nx-feature-desc">{f.description}</div>
                                </div>
                            ))}
                        </div>

                        {/* Stack */}
                        <div className="nx-stack-section">
                            <div className="nx-section-label">Tech Stack</div>
                            <div className="nx-stack-chips">
                                {stack.map((s) => (
                                    <div key={s.label} className="nx-chip">
                                        <span className="nx-chip-dot" style={{ background: s.color }} />
                                        <span className="nx-chip-label">{s.label}</span>
                                        <span className="nx-chip-detail">{s.detail}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Developer */}
                        <div className="nx-section-label" style={{ textAlign: "center", marginBottom: 16 }}>Developer</div>
                        <div className="nx-dev-card">
                            <div className="nx-dev-avatar">H</div>
                            <div className="nx-dev-name">Harsh Rana</div>
                            <div className="nx-dev-role">MERN Stack Developer</div>
                            <button className="nx-contact-btn">Contact Developer</button>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default About;