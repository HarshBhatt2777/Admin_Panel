import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
    const location = useLocation();
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || '{"name":"User","role":"user"}');

    const adminMenu = [
        {
            text: "Dashboard", icon: (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
            ), path: "/dashboard", color: "#a78bfa"
        },
        {
            text: "Users", icon: (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ), path: "/users", color: "#60a5fa"
        },
        {
            text: "Products", icon: (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
            ), path: "/products", color: "#34d399"
        },
        {
            text: "Orders", icon: (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                </svg>
            ), path: "/orders", color: "#fb923c"
        },
        {
            text: "About", icon: (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
            ), path: "/about", color: "#f472b6"
        },
    ];

    const userMenu = [
        { ...adminMenu[0] },
        { ...adminMenu[4] },
    ];

    const menuItems = userInfo?.role === "admin" ? adminMenu : userMenu;

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .nx-sidebar {
          width: 240px;
          min-height: 100vh;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 1100;
          display: flex;
          flex-direction: column;
          background: rgba(8, 10, 20, 0.95);
          border-right: 1px solid rgba(255,255,255,0.05);
          padding-top: 64px;
          overflow: hidden;
        }

        .nx-sidebar::before {
          content: '';
          position: absolute;
          top: -100px;
          left: -80px;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .nx-sidebar-inner {
          padding: 24px 12px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .nx-panel-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #475569;
          padding: 0 12px;
          margin-bottom: 10px;
        }

        .nx-menu {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .nx-menu-item a {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.875rem;
          font-weight: 400;
          color: #64748b;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .nx-menu-item a:hover {
          color: #e2e8f0;
          background: rgba(255,255,255,0.04);
        }

        .nx-menu-item a.active {
          color: #fff;
          background: rgba(167,139,250,0.1);
          font-weight: 500;
        }

        .nx-menu-item a.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 60%;
          border-radius: 0 4px 4px 0;
          background: var(--item-color, #a78bfa);
        }

        .nx-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
          background: rgba(255,255,255,0.04);
        }

        .nx-menu-item a.active .nx-icon-wrap {
          background: var(--item-color-bg, rgba(167,139,250,0.15));
        }

        .nx-menu-item a.active .nx-icon-wrap svg {
          color: var(--item-color, #a78bfa);
        }

        .nx-sidebar-footer {
          padding: 16px 12px 24px;
          margin-top: auto;
        }

        .nx-sys-card {
          border-radius: 12px;
          padding: 14px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
        }

        .nx-sys-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.72rem;
          color: #475569;
          margin-bottom: 8px;
        }

        .nx-sys-bar-wrap {
          background: rgba(255,255,255,0.06);
          border-radius: 4px;
          height: 4px;
          margin-bottom: 4px;
          overflow: hidden;
        }

        .nx-sys-bar {
          height: 100%;
          border-radius: 4px;
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
          transition: width 0.5s ease;
        }

        .nx-sys-stat {
          display: flex;
          justify-content: space-between;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem;
          color: #64748b;
        }
      `}</style>

            <aside className="nx-sidebar">
                <div className="nx-sidebar-inner">
                    <div className="nx-panel-label">
                        {userInfo?.role === "admin" ? "Admin Panel" : "User Panel"}
                    </div>

                    <ul className="nx-menu">
                        {menuItems.map((item) => (
                            <li className="nx-menu-item" key={item.text}>
                                <Link
                                    to={item.path}
                                    className={location.pathname === item.path ? "active" : ""}
                                    style={{
                                        "--item-color": item.color,
                                        "--item-color-bg": `${item.color}22`,
                                    }}
                                >
                                    <span className="nx-icon-wrap">{item.icon}</span>
                                    {item.text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="nx-sidebar-footer">
                    <div className="nx-sys-card">
                        <div className="nx-sys-label">System Health</div>
                        <div className="nx-sys-bar-wrap">
                            <div className="nx-sys-bar" style={{ width: "72%" }} />
                        </div>
                        <div className="nx-sys-stat">
                            <span>CPU</span><span style={{ color: "#a78bfa" }}>72%</span>
                        </div>
                        <div style={{ marginTop: 8 }}>
                            <div className="nx-sys-bar-wrap">
                                <div className="nx-sys-bar" style={{ width: "45%", background: "linear-gradient(90deg, #34d399, #60a5fa)" }} />
                            </div>
                            <div className="nx-sys-stat">
                                <span>Memory</span><span style={{ color: "#34d399" }}>45%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;