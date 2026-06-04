import React, { useState } from "react";
import axios from "axios";

const UsersTable = ({ users, onRefresh }) => {
    const [editOpen, setEditOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [formData, setFormData] = useState({ name: "", email: "", role: "" });
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const openEdit = (user) => {
        setSelected(user);
        setFormData({ name: user.name, email: user.email, role: user.role });
        setEditOpen(true);
    };

    const updateHandler = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem("userInfo"));
            await axios.put(`http://localhost:5000/api/users/${selected._id}`, formData, {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            });
            setEditOpen(false);
            if (onRefresh) onRefresh();
            else window.location.reload();
        } catch (e) { console.log(e); }
    };

    const deleteHandler = async (id) => {
        try {
            const userInfo = JSON.parse(localStorage.getItem("userInfo"));
            await axios.delete(`http://localhost:5000/api/users/${id}`, {
                headers: { Authorization: `Bearer ${userInfo.token}` },
            });
            setDeleteConfirm(null);
            if (onRefresh) onRefresh();
            else window.location.reload();
        } catch (e) { console.log(e); }
    };

    return (
        <>
            <style>{`
        .nx-table-wrap { width: 100%; overflow-x: auto; }

        .nx-table {
          width: 100%; border-collapse: collapse;
          font-family: 'DM Sans', sans-serif;
        }

        .nx-table thead tr {
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .nx-table th {
          padding: 12px 16px;
          text-align: left;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: #475569;
          white-space: nowrap;
        }

        .nx-table tbody tr {
          border-bottom: 1px solid rgba(255,255,255,0.04);
          transition: background 0.15s;
        }

        .nx-table tbody tr:last-child { border-bottom: none; }
        .nx-table tbody tr:hover { background: rgba(255,255,255,0.02); }

        .nx-table td {
          padding: 13px 16px;
          font-size: 0.84rem;
          color: #cbd5e1;
          vertical-align: middle;
        }

        .nx-user-cell { display: flex; align-items: center; gap: 10px; }

        .nx-table-avatar {
          width: 34px; height: 34px; border-radius: 10px;
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 0.82rem; color: #fff; flex-shrink: 0;
        }

        .nx-user-name { font-weight: 500; color: #e2e8f0; font-size: 0.84rem; }
        .nx-user-id { font-size: 0.68rem; color: #475569; margin-top: 1px; }

        .nx-role-badge {
          padding: 3px 10px; border-radius: 20px;
          font-size: 0.7rem; font-weight: 500; text-transform: capitalize;
          display: inline-block;
        }
        .nx-role-admin { background: rgba(167,139,250,0.12); color: #a78bfa; border: 1px solid rgba(167,139,250,0.2); }
        .nx-role-user  { background: rgba(96,165,250,0.12);  color: #60a5fa; border: 1px solid rgba(96,165,250,0.2); }

        .nx-action-btn {
          padding: 6px 14px; border-radius: 8px;
          font-family: 'DM Sans', sans-serif; font-size: 0.76rem; font-weight: 500;
          border: none; cursor: pointer; transition: all 0.18s;
        }
        .nx-btn-edit {
          background: rgba(167,139,250,0.12); color: #a78bfa;
          border: 1px solid rgba(167,139,250,0.2); margin-right: 6px;
        }
        .nx-btn-edit:hover { background: rgba(167,139,250,0.22); }
        .nx-btn-delete {
          background: rgba(244,63,94,0.1); color: #f43f5e;
          border: 1px solid rgba(244,63,94,0.2);
        }
        .nx-btn-delete:hover { background: rgba(244,63,94,0.2); }

        /* Modal */
        .nx-modal-overlay {
          position: fixed; inset: 0; z-index: 9000;
          background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center;
        }
        .nx-modal {
          background: #0f1629; border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px; padding: 28px; width: 100%; max-width: 440px;
          position: relative;
        }
        .nx-modal-title {
          font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 1.1rem; color: #f1f5f9; margin-bottom: 20px;
        }
        .nx-field { margin-bottom: 14px; }
        .nx-field label {
          display: block; font-size: 0.72rem; color: #64748b;
          text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px;
        }
        .nx-field input, .nx-field select {
          width: 100%; padding: 10px 14px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 9px; color: #e2e8f0; font-family: 'DM Sans', sans-serif;
          font-size: 0.85rem; outline: none; transition: border-color 0.2s;
        }
        .nx-field input:focus, .nx-field select:focus { border-color: rgba(167,139,250,0.5); }
        .nx-field select option { background: #0f1629; }
        .nx-modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px; }
        .nx-btn-cancel {
          padding: 9px 20px; border-radius: 9px; cursor: pointer;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          color: #64748b; font-family: 'DM Sans', sans-serif; font-size: 0.84rem;
          transition: all 0.18s;
        }
        .nx-btn-cancel:hover { background: rgba(255,255,255,0.08); color: #cbd5e1; }
        .nx-btn-confirm {
          padding: 9px 20px; border-radius: 9px; cursor: pointer;
          background: linear-gradient(135deg, #a78bfa, #7c3aed);
          border: none; color: #fff; font-family: 'DM Sans', sans-serif;
          font-size: 0.84rem; font-weight: 500; transition: opacity 0.18s;
        }
        .nx-btn-confirm:hover { opacity: 0.88; }
        .nx-btn-confirm-danger {
          background: linear-gradient(135deg, #f43f5e, #be123c);
        }
        .nx-confirm-text { font-size: 0.85rem; color: #94a3b8; line-height: 1.6; margin-bottom: 4px; }
        .nx-confirm-name { font-family: 'Syne', sans-serif; font-weight: 700; color: #f1f5f9; }
      `}</style>

            <div className="nx-table-wrap">
                <table className="nx-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan={4} style={{ textAlign: "center", color: "#475569", padding: "40px 0" }}>
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user._id}>
                                    <td>
                                        <div className="nx-user-cell">
                                            <div className="nx-table-avatar">{user.name?.charAt(0)?.toUpperCase()}</div>
                                            <div>
                                                <div className="nx-user-name">{user.name}</div>
                                                <div className="nx-user-id">#{user._id?.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={{ color: "#64748b" }}>{user.email}</td>
                                    <td>
                                        <span className={`nx-role-badge ${user.role === "admin" ? "nx-role-admin" : "nx-role-user"}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="nx-action-btn nx-btn-edit" onClick={() => openEdit(user)}>Edit</button>
                                        <button className="nx-action-btn nx-btn-delete" onClick={() => setDeleteConfirm(user)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Edit Modal */}
            {editOpen && (
                <div className="nx-modal-overlay" onClick={() => setEditOpen(false)}>
                    <div className="nx-modal" onClick={e => e.stopPropagation()}>
                        <div className="nx-modal-title">Edit User</div>
                        {[
                            { label: "Name", name: "name", type: "text" },
                            { label: "Email", name: "email", type: "email" },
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
                            <button className="nx-btn-cancel" onClick={() => setEditOpen(false)}>Cancel</button>
                            <button className="nx-btn-confirm" onClick={updateHandler}>Save Changes</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirm */}
            {deleteConfirm && (
                <div className="nx-modal-overlay" onClick={() => setDeleteConfirm(null)}>
                    <div className="nx-modal" onClick={e => e.stopPropagation()}>
                        <div className="nx-modal-title">Delete User</div>
                        <p className="nx-confirm-text">Are you sure you want to delete</p>
                        <p className="nx-confirm-name">{deleteConfirm.name}</p>
                        <p className="nx-confirm-text" style={{ marginTop: 4 }}>This action cannot be undone.</p>
                        <div className="nx-modal-actions">
                            <button className="nx-btn-cancel" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                            <button className="nx-btn-confirm nx-btn-confirm-danger" onClick={() => deleteHandler(deleteConfirm._id)}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default UsersTable;