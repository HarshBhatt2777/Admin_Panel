import React from "react";

const Footer = () => {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Syne:wght@600&display=swap');

        .nx-footer {
          margin-top: 48px;
          padding: 20px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(255,255,255,0.05);
          flex-wrap: wrap;
          gap: 12px;
        }

        .nx-footer-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nx-footer-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 0.85rem;
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nx-footer-sep {
          width: 1px;
          height: 14px;
          background: rgba(255,255,255,0.1);
        }

        .nx-footer-copy {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.76rem;
          color: #475569;
        }

        .nx-footer-stack {
          display: flex;
          gap: 6px;
        }

        .nx-stack-badge {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem;
          padding: 3px 9px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.06);
          color: #475569;
          background: rgba(255,255,255,0.02);
        }
      `}</style>

            <footer className="nx-footer">
                <div className="nx-footer-left">
                    <span className="nx-footer-logo">Nexus Admin</span>
                    <span className="nx-footer-sep" />
                    <span className="nx-footer-copy">© {new Date().getFullYear()} Harsh Rana. All rights reserved.</span>
                </div>

                <div className="nx-footer-stack">
                    {["React", "Node.js", "Express", "MongoDB"].map(tech => (
                        <span key={tech} className="nx-stack-badge">{tech}</span>
                    ))}
                </div>
            </footer>
        </>
    );
};

export default Footer;