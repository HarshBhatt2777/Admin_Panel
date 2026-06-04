import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);

    const userInfo = JSON.parse(localStorage.getItem("userInfo") || '{"name":"User","role":"user"}');

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const logoutHandler = () => {
        localStorage.removeItem("userInfo");
        navigate("/");
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .nx-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1200;
          height: 64px;
          display: flex;
          align-items: center;
          padding: 0 24px;
          justify-content: space-between;
          transition: all 0.3s ease;
          background: ${scrolled
                    ? "rgba(8, 10, 20, 0.85)"
                    : "rgba(8, 10, 20, 0.6)"};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .nx-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.4rem;
          letter-spacing: 0.5px;
          background: linear-gradient(135deg, #a78bfa, #60a5fa, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nx-logo span {
          color: #a78bfa;
        }

        .nx-nav-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nx-icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.05);
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .nx-icon-btn:hover {
          background: rgba(167, 139, 250, 0.15);
          color: #a78bfa;
          border-color: rgba(167, 139, 250, 0.3);
        }

        .nx-notif-dot {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #f43f5e;
          border: 1.5px solid #080a14;
          animation: pulse-dot 2s infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }

        .nx-divider {
          width: 1px;
          height: 28px;
          background: rgba(255,255,255,0.08);
          margin: 0 8px;
        }

        .nx-user-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 5px 14px 5px 5px;
          border-radius: 50px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          cursor: pointer;
          transition: all 0.2s;
        }

        .nx-user-pill:hover {
          background: rgba(167, 139, 250, 0.08);
          border-color: rgba(167, 139, 250, 0.25);
        }

        .nx-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.85rem;
          color: #fff;
          flex-shrink: 0;
        }

        .nx-user-info { line-height: 1.2; }

        .nx-user-name {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 0.82rem;
          color: #e2e8f0;
        }

        .nx-user-role {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.7rem;
          color: #64748b;
          text-transform: capitalize;
        }

        .nx-logout-btn {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          border: 1px solid rgba(244,63,94,0.2);
          background: rgba(244,63,94,0.08);
          color: #f43f5e;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-left: 4px;
        }

        .nx-logout-btn:hover {
          background: rgba(244,63,94,0.18);
          border-color: rgba(244,63,94,0.4);
        }

        .nx-status-badge {
          padding: 2px 8px;
          border-radius: 20px;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.67rem;
          font-weight: 500;
          background: rgba(52, 211, 153, 0.12);
          color: #34d399;
          border: 1px solid rgba(52,211,153,0.2);
          margin-right: 4px;
        }
      `}</style>

            <nav className="nx-navbar">
                <div className="nx-logo">Nexus<span>.</span></div>

                <div className="nx-nav-right">
                    <span className="nx-status-badge">● Live</span>

                    <button className="nx-icon-btn" title="Notifications" onClick={() => setNotifOpen(!notifOpen)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                        <span className="nx-notif-dot" />
                    </button>

                    <button className="nx-icon-btn" title="Settings">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                        </svg>
                    </button>

                    <div className="nx-divider" />

                    <div className="nx-user-pill">
                        <div className="nx-avatar">{userInfo?.name?.charAt(0)?.toUpperCase()}</div>
                        <div className="nx-user-info">
                            <div className="nx-user-name">{userInfo?.name}</div>
                            <div className="nx-user-role">{userInfo?.role}</div>
                        </div>
                    </div>

                    <button className="nx-logout-btn" onClick={logoutHandler} title="Logout">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                    </button>
                </div>
            </nav>
        </>
    );
};

export default Navbar;