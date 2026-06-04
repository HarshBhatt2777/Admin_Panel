import React, { useState } from "react";
import axios from "axios";

const ProductsTable = ({ products, onRefresh }) => {
    const [editOpen, setEditOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [formData, setFormData] = useState({ name: "", category: "", price: "", stock: "" });
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const openEdit = (p) => {
        setSelected(p);
        setFormData({ name: p.name, category: p.category, price: p.price, stock: p.stock });
        setEditOpen(true);
    };

    const updateHandler = async () => {
        try {
            await axios.put(`http://localhost:5000/api/products/${selected._id}`, formData);
            setEditOpen(false);
            if (onRefresh) onRefresh(); else window.location.reload();
        } catch (e) { console.log(e); }
    };

    const deleteHandler = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/products/${id}`);
            setDeleteConfirm(null);
            if (onRefresh) onRefresh(); else window.location.reload();
        } catch (e) { console.log(e); }
    };

    return (
        <>
            <style>{`
        .nx-table-wrap { width: 100%; overflow-x: auto; }
        .nx-table { width: 100%; border-collapse: collapse; font-family: 'DM Sans', sans-serif; }
        .nx-table thead tr { border-bottom: 1px solid rgba(255,255,255,0.06); }
        .nx-table th { padding: 12px 16px; text-align: left; font-size: 0.7rem; font-weight: 500; letter-spacing: 1.2px; text-transform: uppercase; color: #475569; white-space: nowrap; }
        .nx-table tbody tr { border-bottom: 1px solid rgba(255,255,255,0.04); transition: background 0.15s; }
        .nx-table tbody tr:last-child { border-bottom: none; }
        .nx-table tbody tr:hover { background: rgba(255,255,255,0.02); }
        .nx-table td { padding: 13px 16px; font-size: 0.84rem; color: #cbd5e1; vertical-align: middle; }

        .nx-product-cell { display: flex; align-items: center; gap: 10px; }
        .nx-product-thumb {
          width: 38px; height: 38px; border-radius: 9px; object-fit: cover;
          background: rgba(255,255,255,0.06); flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          color: #475569; font-size: 1rem;
        }
        .nx-product-thumb img { width: 100%; height: 100%; object-fit: cover; border-radius: 9px; }
        .nx-product-name { font-weight: 500; color: #e2e8f0; font-size: 0.84rem; }
        .nx-product-id { font-size: 0.68rem; color: #475569; margin-top: 1px; }

        .nx-cat-badge { padding: 3px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 500; background: rgba(96,165,250,0.1); color: #60a5fa; border: 1px solid rgba(96,165,250,0.2); }

        .nx-stock-badge { padding: 3px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 500; }
        .nx-stock-in  { background: rgba(52,211,153,0.1); color: #34d399; border: 1px solid rgba(52,211,153,0.2); }
        .nx-stock-out { background: rgba(244,63,94,0.1); color: #f43f5e; border: 1px solid rgba(244,63,94,0.2); }

        .nx-price { font-family: 'Syne', sans-serif; font-weight: 700; color: #34d399; }

        .nx-action-btn { padding: 6px 14px; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 0.76rem; font-weight: 500; border: none; cursor: pointer; transition: all 0.18s; }
        .nx-btn-edit { background: rgba(96,165,250,0.1); color: #60a5fa; border: 1px solid rgba(96,165,250,0.2); margin-right: 6px; }
        .nx-btn-edit:hover { background: rgba(96,165,250,0.2); }
        .nx-btn-delete { background: rgba(244,63,94,0.1); color: #f43f5e; border: 1px solid rgba(244,63,94,0.2); }
        .nx-btn-delete:hover { background: rgba(244,63,94,0.2); }

        .nx-modal-overlay { position: fixed; inset: 0; z-index: 9000; background: rgba(0,0,0,0.7); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; }
        .nx-modal { background: #0f1629; border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 28px; width: 100%; max-width: 440px; }
        .nx-modal-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 1.1rem; color: #f1f5f9; margin-bottom: 20px; }
        .nx-field { margin-bottom: 14px; }
        .nx-field label { display: block; font-size: 0.72rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px; }
        .nx-field input { width: 100%; padding: 10px 14px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 9px; color: #e2e8f0; font-family: 'DM Sans', sans-serif; font-size: 0.85rem; outline: none; transition: border-color 0.2s; }
        .nx-field input:focus { border-color: rgba(96,165,250,0.5); }
        .nx-modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px; }
        .nx-btn-cancel { padding: 9px 20px; border-radius: 9px; cursor: pointer; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); color: #64748b; font-family: 'DM Sans', sans-serif; font-size: 0.84rem; transition: all 0.18s; }
        .nx-btn-cancel:hover { background: rgba(255,255,255,0.08); color: #cbd5e1; }
        .nx-btn-confirm { padding: 9px 20px; border-radius: 9px; cursor: pointer; background: linear-gradient(135deg, #60a5fa, #2563eb); border: none; color: #fff; font-family: 'DM Sans', sans-serif; font-size: 0.84rem; font-weight: 500; transition: opacity 0.18s; }
        .nx-btn-confirm:hover { opacity: 0.88; }
        .nx-btn-confirm-danger { background: linear-gradient(135deg, #f43f5e, #be123c); }
        .nx-confirm-text { font-size: 0.85rem; color: #94a3b8; line-height: 1.6; margin-bottom: 4px; }
        .nx-confirm-name { font-family: 'Syne', sans-serif; font-weight: 700; color: #f1f5f9; }
      `}</style>

            <div className="nx-table-wrap">
                <table className="nx-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr><td colSpan={6} style={{ textAlign: "center", color: "#475569", padding: "40px 0" }}>No products found</td></tr>
                        ) : (
                            products.map(p => (
                                <tr key={p._id}>
                                    <td>
                                        <div className="nx-product-cell">
                                            <div className="nx-product-thumb">
                                                {p.image ? <img src={p.image} alt={p.name} /> : "📦"}
                                            </div>
                                            <div>
                                                <div className="nx-product-name">{p.name}</div>
                                                <div className="nx-product-id">#{p._id?.slice(-6)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td><span className="nx-cat-badge">{p.category || "—"}</span></td>
                                    <td><span className="nx-price">₹{p.price}</span></td>
                                    <td style={{ color: "#94a3b8" }}>{p.stock}</td>
                                    <td>
                                        <span className={`nx-stock-badge ${p.stock > 0 ? "nx-stock-in" : "nx-stock-out"}`}>
                                            {p.stock > 0 ? "In Stock" : "Out of Stock"}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="nx-action-btn nx-btn-edit" onClick={() => openEdit(p)}>Edit</button>
                                        <button className="nx-action-btn nx-btn-delete" onClick={() => setDeleteConfirm(p)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {editOpen && (
                <div className="nx-modal-overlay" onClick={() => setEditOpen(false)}>
                    <div className="nx-modal" onClick={e => e.stopPropagation()}>
                        <div className="nx-modal-title">Edit Product</div>
                        {[
                            { label: "Product Name", name: "name" },
                            { label: "Category", name: "category" },
                            { label: "Price (₹)", name: "price" },
                            { label: "Stock", name: "stock" },
                        ].map(f => (
                            <div className="nx-field" key={f.name}>
                                <label>{f.label}</label>
                                <input value={formData[f.name]}
                                    onChange={e => setFormData({ ...formData, [f.name]: e.target.value })} />
                            </div>
                        ))}
                        <div className="nx-modal-actions">
                            <button className="nx-btn-cancel" onClick={() => setEditOpen(false)}>Cancel</button>
                            <button className="nx-btn-confirm" onClick={updateHandler}>Save Changes</button>
                        </div>
                    </div>
                </div>
            )}

            {deleteConfirm && (
                <div className="nx-modal-overlay" onClick={() => setDeleteConfirm(null)}>
                    <div className="nx-modal" onClick={e => e.stopPropagation()}>
                        <div className="nx-modal-title">Delete Product</div>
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

export default ProductsTable;