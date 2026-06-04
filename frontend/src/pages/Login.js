import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPass, setShowPass] = useState(false);
    const navigate = useNavigate();

    const loginHandler = async () => {
        if (!formData.email || !formData.password) {
            setError("Please fill in all fields.");
            return;
        }
        setLoading(true);
        setError("");
        try {
            const { data } = await axios.post("http://localhost:5000/api/auth/login", formData);
            localStorage.setItem("userInfo", JSON.stringify(data));
            navigate("/dashboard");
        } catch (e) {
            setError(e.response?.data?.message || "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    const handleKey = (e) => { if (e.key === "Enter") loginHandler(); };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #080a14; }

        .lx-root {
          min-height: 100vh;
          background: #080a14;
          display: flex;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* ── Aurora blobs ── */
        .lx-aurora { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .lx-blob {
          position: absolute; border-radius: 50%;
          filter: blur(1px);
        }
        .lx-blob-1 {
          width: 700px; height: 700px; top: -250px; left: -200px;
          background: radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 65%);
          animation: bFloat1 14s ease-in-out infinite;
        }
        .lx-blob-2 {
          width: 600px; height: 600px; bottom: -200px; right: -150px;
          background: radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 65%);
          animation: bFloat2 17s ease-in-out infinite;
        }
        .lx-blob-3 {
          width: 400px; height: 400px; top: 50%; left: 50%; transform: translate(-50%,-50%);
          background: radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%);
          animation: bFloat3 20s ease-in-out infinite;
        }
        @keyframes bFloat1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(40px,40px)} }
        @keyframes bFloat2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-30px,-30px)} }
        @keyframes bFloat3 { 0%,100%{transform:translate(-50%,-50%)} 50%{transform:translate(-48%,-52%)} }

        /* ── Grid noise texture overlay ── */
        .lx-grid {
          position: fixed; inset: 0; pointer-events: none; z-index: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* ── Left panel (branding) ── */
        .lx-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 900px) { .lx-left { display: none; } }

        .lx-brand {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2.6rem;
          letter-spacing: -1px;
          background: linear-gradient(135deg, #a78bfa, #60a5fa, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 12px;
        }

        .lx-brand-sub {
          font-size: 0.95rem;
          color: #475569;
          line-height: 1.7;
          max-width: 340px;
          margin-bottom: 52px;
        }

        .lx-features { display: flex; flex-direction: column; gap: 16px; }

        .lx-feature {
          display: flex; align-items: center; gap: 14px;
          padding: 16px 20px;
          border-radius: 14px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          max-width: 360px;
          transition: border-color 0.2s, transform 0.2s;
        }
        .lx-feature:hover { border-color: rgba(255,255,255,0.1); transform: translateX(4px); }

        .lx-feature-icon {
          width: 40px; height: 40px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .lx-feature-title {
          font-family: 'Syne', sans-serif;
          font-weight: 600; font-size: 0.88rem; color: #e2e8f0;
          margin-bottom: 2px;
        }
        .lx-feature-desc { font-size: 0.75rem; color: #475569; line-height: 1.4; }

        .lx-left-footer {
          position: absolute; bottom: 32px; left: 60px;
          font-size: 0.72rem; color: #334155;
        }

        /* ── Right panel (form) ── */
        .lx-right {
          width: 480px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 48px;
          position: relative;
          z-index: 1;
          background: rgba(255,255,255,0.018);
          border-left: 1px solid rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        @media (max-width: 900px) {
          .lx-right { width: 100%; border-left: none; padding: 40px 24px; }
        }

        .lx-form-wrap { width: 100%; max-width: 360px; }

        /* Welcome text */
        .lx-welcome-eyebrow {
          font-size: 0.72rem;
          color: #475569;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 8px;
          display: flex; align-items: center; gap: 8px;
        }
        .lx-dot { width: 6px; height: 6px; border-radius: 50%; background: #a78bfa; display: inline-block; animation: pDot 2s infinite; }
        @keyframes pDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.4)} }

        .lx-welcome-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 2rem;
          color: #f1f5f9;
          letter-spacing: -0.5px;
          line-height: 1.1;
          margin-bottom: 6px;
        }
        .lx-welcome-title span {
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .lx-welcome-sub {
          font-size: 0.83rem; color: #475569; margin-bottom: 36px;
        }

        /* Fields */
        .lx-field { margin-bottom: 18px; }
        .lx-field label {
          display: block;
          font-size: 0.7rem; font-weight: 500;
          letter-spacing: 1px; text-transform: uppercase;
          color: #64748b; margin-bottom: 8px;
        }

        .lx-input-wrap {
          display: flex; align-items: center;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 11px;
          transition: border-color 0.2s, box-shadow 0.2s;
          overflow: hidden;
        }
        .lx-input-wrap:focus-within {
          border-color: rgba(167,139,250,0.5);
          box-shadow: 0 0 0 3px rgba(167,139,250,0.08);
        }

        .lx-input-icon {
          padding: 0 14px;
          color: #475569;
          display: flex; align-items: center;
          flex-shrink: 0;
        }

        .lx-input {
          flex: 1;
          padding: 13px 0 13px 0;
          background: none;
          border: none;
          outline: none;
          color: #e2e8f0;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.88rem;
        }
        .lx-input::placeholder { color: #334155; }

        .lx-eye-btn {
          padding: 0 14px;
          background: none; border: none;
          color: #475569; cursor: pointer;
          display: flex; align-items: center;
          transition: color 0.18s;
        }
        .lx-eye-btn:hover { color: #a78bfa; }

        /* Error */
        .lx-error {
          display: flex; align-items: center; gap: 8px;
          padding: 11px 14px;
          border-radius: 10px;
          background: rgba(244,63,94,0.08);
          border: 1px solid rgba(244,63,94,0.2);
          color: #f43f5e;
          font-size: 0.8rem;
          margin-bottom: 18px;
          animation: shakeIn 0.3s ease;
        }
        @keyframes shakeIn { 0%{transform:translateX(-6px)} 50%{transform:translateX(6px)} 100%{transform:translateX(0)} }

        /* Submit */
        .lx-submit {
          width: 100%;
          padding: 14px;
          border-radius: 11px;
          background: linear-gradient(135deg, #a78bfa, #7c3aed);
          color: #fff;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.92rem;
          border: none;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          letter-spacing: 0.3px;
          margin-top: 4px;
          position: relative;
          overflow: hidden;
        }
        .lx-submit::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent);
          opacity: 0; transition: opacity 0.2s;
        }
        .lx-submit:hover::before { opacity: 1; }
        .lx-submit:hover { box-shadow: 0 8px 24px rgba(124,58,237,0.35); transform: translateY(-1px); }
        .lx-submit:active { transform: translateY(0); }
        .lx-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        /* Spinner */
        .lx-spinner {
          width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          animation: spin 0.65s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Divider */
        .lx-divider {
          display: flex; align-items: center; gap: 12px;
          margin: 24px 0;
        }
        .lx-divider-line { flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
        .lx-divider-text { font-size: 0.72rem; color: #334155; }

        /* Demo credentials */
        .lx-demo {
          border-radius: 11px;
          border: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
          padding: 14px 16px;
        }
        .lx-demo-title {
          font-size: 0.68rem; font-weight: 500;
          letter-spacing: 1px; text-transform: uppercase;
          color: #475569; margin-bottom: 10px;
          display: flex; align-items: center; gap: 6px;
        }
        .lx-demo-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 6px 0;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          font-size: 0.78rem;
        }
        .lx-demo-row:last-child { border-bottom: none; padding-bottom: 0; }
        .lx-demo-label { color: #475569; }
        .lx-demo-val { color: #94a3b8; font-family: 'DM Sans', sans-serif; }
        .lx-demo-fill {
          font-size: 0.68rem; color: #a78bfa;
          background: rgba(167,139,250,0.08);
          border: 1px solid rgba(167,139,250,0.15);
          border-radius: 6px; padding: 2px 8px;
          cursor: pointer; transition: background 0.18s;
        }
        .lx-demo-fill:hover { background: rgba(167,139,250,0.18); }

        /* Bottom */
        .lx-bottom {
          margin-top: 28px;
          text-align: center;
          font-size: 0.75rem;
          color: #334155;
        }
        .lx-bottom span { color: #64748b; }

        /* Floating particles */
        .lx-particles { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
        .lx-particle {
          position: absolute;
          width: 2px; height: 2px; border-radius: 50%;
          background: rgba(167,139,250,0.4);
          animation: particleFloat linear infinite;
        }
        @keyframes particleFloat {
          0% { transform: translateY(100vh) scale(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100px) scale(1); opacity: 0; }
        }
      `}</style>

            <div className="lx-root">
                {/* Aurora */}
                <div className="lx-aurora">
                    <div className="lx-blob lx-blob-1" />
                    <div className="lx-blob lx-blob-2" />
                    <div className="lx-blob lx-blob-3" />
                </div>
                <div className="lx-grid" />

                {/* Floating particles */}
                <div className="lx-particles">
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className="lx-particle" style={{
                            left: `${Math.random() * 100}%`,
                            animationDuration: `${8 + Math.random() * 12}s`,
                            animationDelay: `${Math.random() * 10}s`,
                            width: `${1 + Math.random() * 2}px`,
                            height: `${1 + Math.random() * 2}px`,
                            opacity: 0.3 + Math.random() * 0.4,
                        }} />
                    ))}
                </div>

                {/* ── Left branding panel ── */}
                <div className="lx-left">
                    <div>
                        <div className="lx-brand">Nexus.</div>
                        <p className="lx-brand-sub">
                            A professional MERN stack admin panel for managing products, orders, users, and analytics.
                        </p>

                        <div className="lx-features">
                            {[
                                {
                                    title: "Role-Based Access",
                                    desc: "Admin and user roles with protected routes and JWT auth.",
                                    color: "#a78bfa",
                                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
                                },
                                {
                                    title: "Live Analytics",
                                    desc: "Track revenue, orders and users with real-time sparklines.",
                                    color: "#34d399",
                                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" /></svg>,
                                },
                                {
                                    title: "Full CRUD Management",
                                    desc: "Manage users, products and orders from one dashboard.",
                                    color: "#60a5fa",
                                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>,
                                },
                            ].map(f => (
                                <div className="lx-feature" key={f.title}>
                                    <div className="lx-feature-icon" style={{ background: `${f.color}15`, color: f.color }}>{f.icon}</div>
                                    <div>
                                        <div className="lx-feature-title">{f.title}</div>
                                        <div className="lx-feature-desc">{f.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lx-left-footer">© {new Date().getFullYear()} Nexus Admin · Built by Harsh Rana</div>
                </div>

                {/* ── Right form panel ── */}
                <div className="lx-right">
                    <div className="lx-form-wrap">
                        <div className="lx-welcome-eyebrow">
                            <span className="lx-dot" /> Admin Panel
                        </div>
                        <h1 className="lx-welcome-title">Welcome <span>back</span></h1>
                        <p className="lx-welcome-sub">Sign in to access your dashboard</p>

                        {/* Error */}
                        {error && (
                            <div className="lx-error">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                                {error}
                            </div>
                        )}

                        {/* Email */}
                        <div className="lx-field">
                            <label>Email Address</label>
                            <div className="lx-input-wrap">
                                <span className="lx-input-icon">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                                </span>
                                <input
                                    className="lx-input"
                                    type="email"
                                    placeholder="admin@example.com"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    onKeyDown={handleKey}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="lx-field">
                            <label>Password</label>
                            <div className="lx-input-wrap">
                                <span className="lx-input-icon">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                </span>
                                <input
                                    className="lx-input"
                                    type={showPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    onKeyDown={handleKey}
                                />
                                <button className="lx-eye-btn" onClick={() => setShowPass(!showPass)} tabIndex={-1}>
                                    {showPass
                                        ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                                        : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                                    }
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button className="lx-submit" onClick={loginHandler} disabled={loading}>
                            {loading
                                ? <><div className="lx-spinner" /> Signing in…</>
                                : <>Sign In <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></>
                            }
                        </button>

                        {/* Divider */}
                        <div className="lx-divider">
                            <div className="lx-divider-line" />
                            <span className="lx-divider-text">Demo Credentials</span>
                            <div className="lx-divider-line" />
                        </div>

                        {/* Demo credentials */}
                        <div className="lx-demo">
                            <div className="lx-demo-title">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                                Quick Fill
                            </div>
                            {[
                                { role: "Admin", email: "admin@nexus.com", pass: "admin123" },
                                { role: "User", email: "user@nexus.com", pass: "user123" },
                            ].map(c => (
                                <div className="lx-demo-row" key={c.role}>
                                    <span className="lx-demo-label">{c.role}</span>
                                    <span className="lx-demo-val">{c.email}</span>
                                    <button
                                        className="lx-demo-fill"
                                        onClick={() => setFormData({ email: c.email, password: c.pass })}
                                    >Fill</button>
                                </div>
                            ))}
                        </div>

                        <div className="lx-bottom">
                            <span>© {new Date().getFullYear()} Nexus Admin · Harsh Rana</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;