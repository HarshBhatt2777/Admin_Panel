import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import UsersTable from "../components/UsersTable";
import Footer from "../components/Footer";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addOpen, setAddOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "user" });

    useEffect(() => { fetchUsers(); }, []);

    const fetchUsers = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem("userInfo"));
            const { data } = await axios.get("http://localhost:5000/api/users", {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            });
            setUsers(data);
        } catch (e) { console.log(e); }
        finally { setLoading(false); }
    };

    const addUserHandler = async () => {
        try {
            const { data } = await axios.post("http://localhost:5000/api/auth/register", formData);
            setUsers([...users, data]);
            setAddOpen(false);
            setFormData({ name: "", email: "", password: "", role: "user" });
        } catch (e) { console.log(e); }
    };

    const filtered = users.filter(u =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nx-root { display: block; min-height: 100vh; background: #080a14; font-family: 'DM Sans', sans-serif; position: relative; overflow-x: hidden; }
        .nx-aurora { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .nx-aurora-1 { position: absolute; top: -200px; right: -100px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%); animation: aF1 12s ease-in-out infinite; }
        .nx-aurora-2 { position: absolute; bottom: -150px; left: 200px; width: 500px; height: 500px; border-radius: 50%; background: radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%); animation: aF2 15s ease-in-out infinite; }
        @keyframes aF1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-30px,30px)} }
        @keyframes aF2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(25px,-20px)} }

        .nx-main { position: relative; z-index: 1; margin-left: 240px; padding: 88px 32px 32px; min-height: 100vh; }

        .nx-page-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 28px; flex-wrap: wrap; gap: 16px; }
        .nx-page-eyebrow { font-size: 0.72rem; color: #475569; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 4px; }
        .nx-page-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.9rem; color: #f1f5f9; letter-spacing: -0.5px; line-height: 1.1; }
        .nx-page-title span { background: linear-gradient(135deg, #a78bfa, #60a5fa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

        .nx-add-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 20px; border-radius: 10px;
          background: linear-gradient(135deg, #a78bfa, #7c3aed);
          color: #fff; font-family: 'DM Sans', sans-serif; font-weight: 500;
          font-size: 0.84rem; border: none; cursor: pointer; transition: opacity 0.18s, transform 0.15s;
          white-space: nowrap;
        }
        .nx-add-btn:hover { opacity: 0.88; transform: scale(1.02); }

        .nx-stats-row { display: flex; gap: 14px; margin-bottom: 20px; flex-wrap: wrap; }
        .nx-stat-mini {
          display: flex; align-items: center; gap: 12px;
          padding: 16px 20px; border-radius: 14px;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
          min-width: 180px;
        }
        .nx-stat-mini-icon {
          width: 40px; height: 40px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .nx-stat-mini-val { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.4rem; color: #f1f5f9; line-height: 1; }
        .nx-stat-mini-label { font-size: 0.75rem; color: #475569; margin-top: 2px; }

        .nx-search-bar {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 16px; border-radius: 12px;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
          margin-bottom: 16px; transition: border-color 0.2s;
        }
        .nx-search-bar:focus-within { border-color: rgba(167,139,250,0.35); }
        .nx-search-bar input {
          flex: 1; background: none; border: none; outline: none;
          color: #e2e8f0; font-family: 'DM Sans', sans-serif; font-size: 0.85rem;
        }
        .nx-search-bar input::placeholder { color: #475569; }
        .nx-search-icon { color: #475569; flex-shrink: 0; }

        .nx-glass { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
        .nx-table-panel { padding: 0; overflow: hidden; }

        .nx-loading {
          display: flex; align-items: center; justify-content: center;
          padding: 60px; gap: 12px; color: #475569; font-size: 0.85rem;
        }
        .nx-spinner {
          width: 20px; height: 20px; border-radius: 50%;
          border: 2px solid rgba(167,139,250,0.2); border-top-color: #a78bfa;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Add modal */
        .nx-modal-overlay { position: fixed; inset: 0; z-index: 9000; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; }
        .nx-modal { background: #0f1629; border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 28px; width: 100%; max-width: 440px; }
        .nx-modal-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.1rem; color: #f1f5f9; margin-bottom: 20px; }
        .nx-field { margin-bottom: 14px; }
        .nx-field label { display: block; font-size: 0.72rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px; }
        .nx-field input, .nx-field select { width: 100%; padding: 10px 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 9px; color: #e2e8f0; font-family: 'DM Sans', sans-serif; font-size: 0.85rem; outline: none; transition: border-color 0.2s; }
        .nx-field input:focus, .nx-field select:focus { border-color: rgba(167,139,250,0.5); }
        .nx-field select option { background: #0f1629; }
        .nx-modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px; }
        .nx-btn-cancel { padding: 9px 20px; border-radius: 9px; cursor: pointer; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: #64748b; font-family: 'DM Sans', sans-serif; font-size: 0.84rem; transition: all 0.18s; }
        .nx-btn-cancel:hover { background: rgba(255,255,255,0.08); color: #cbd5e1; }
        .nx-btn-confirm { padding: 9px 20px; border-radius: 9px; cursor: pointer; background: linear-gradient(135deg, #a78bfa, #7c3aed); border: none; color: #fff; font-family: 'DM Sans', sans-serif; font-size: 0.84rem; font-weight: 500; transition: opacity 0.18s; }
        .nx-btn-confirm:hover { opacity: 0.88; }

        .nx-result-count { font-size: 0.75rem; color: #475569; padding: 0 16px 12px; }
      `}</style>

            <div className="nx-root">
                <div className="nx-aurora"><div className="nx-aurora-1" /><div className="nx-aurora-2" /></div>
                <Navbar />
                <Sidebar />

                <main className="nx-main">
                    {/* Header */}
                    <div className="nx-page-header">
                        <div>
                            <div className="nx-page-eyebrow">Admin Panel</div>
                            <h1 className="nx-page-title">Users <span>Management</span></h1>
                        </div>
                        <button className="nx-add-btn" onClick={() => setAddOpen(true)}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                            Add User
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="nx-stats-row">
                        {[
                            {
                                label: "Total Users", val: users.length, color: "#60a5fa", icon: (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                                )
                            },
                            {
                                label: "Admins", val: users.filter(u => u.role === "admin").length, color: "#a78bfa", icon: (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                )
                            },
                            {
                                label: "Regular Users", val: users.filter(u => u.role !== "admin").length, color: "#34d399", icon: (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M20 21a8 8 0 1 0-16 0" /></svg>
                                )
                            },
                        ].map(s => (
                            <div className="nx-stat-mini" key={s.label}>
                                <div className="nx-stat-mini-icon" style={{ background: `${s.color}18`, color: s.color }}>{s.icon}</div>
                                <div>
                                    <div className="nx-stat-mini-val">{s.val}</div>
                                    <div className="nx-stat-mini-label">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="nx-search-bar">
                        <svg className="nx-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                        <input
                            placeholder="Search by name or email…"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        {search && (
                            <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "1rem", lineHeight: 1 }}>×</button>
                        )}
                    </div>

                    {/* Table */}
                    <div className="nx-glass nx-table-panel">
                        {loading ? (
                            <div className="nx-loading"><div className="nx-spinner" /> Loading users…</div>
                        ) : (
                            <>
                                <div className="nx-result-count" style={{ paddingTop: 14 }}>
                                    {filtered.length} {filtered.length === 1 ? "user" : "users"} found
                                </div>
                                <UsersTable users={filtered} onRefresh={fetchUsers} />
                            </>
                        )}
                    </div>

                    <Footer />
                </main>
            </div>

            {/* Add User Modal */}
            {addOpen && (
                <div className="nx-modal-overlay" onClick={() => setAddOpen(false)}>
                    <div className="nx-modal" onClick={e => e.stopPropagation()}>
                        <div className="nx-modal-title">Add New User</div>
                        {[
                            { label: "Full Name", name: "name", type: "text" },
                            { label: "Email Address", name: "email", type: "email" },
                            { label: "Password", name: "password", type: "password" },
                        ].map(f => (
                            <div className="nx-field" key={f.name}>
                                <label>{f.label}</label>
                                <input type={f.type} value={formData[f.name]}
                                    onChange={e => setFormData({ ...formData, [f.name]: e.target.value })} />
                            </div>
                        ))}
                        <div className="nx-field">
                            <label>Role</label>
                            <select value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                <option value="user">user</option>
                                <option value="admin">admin</option>
                            </select>
                        </div>
                        <div className="nx-modal-actions">
                            <button className="nx-btn-cancel" onClick={() => setAddOpen(false)}>Cancel</button>
                            <button className="nx-btn-confirm" onClick={addUserHandler}>Add User</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Users;