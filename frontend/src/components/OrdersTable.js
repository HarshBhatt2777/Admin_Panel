import React from "react";

const STATUS_STYLES = {
    Delivered: { bg: "rgba(52,211,153,0.1)", color: "#34d399", border: "rgba(52,211,153,0.2)" },
    Pending: { bg: "rgba(251,146,60,0.1)", color: "#fb923c", border: "rgba(251,146,60,0.2)" },
    Processing: { bg: "rgba(96,165,250,0.1)", color: "#60a5fa", border: "rgba(96,165,250,0.2)" },
    Cancelled: { bg: "rgba(244,63,94,0.1)", color: "#f43f5e", border: "rgba(244,63,94,0.2)" },
};

const OrdersTable = ({ orders }) => {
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

        .nx-order-cell { display: flex; align-items: center; gap: 10px; }
        .nx-order-avatar {
          width: 36px; height: 36px; border-radius: 10px;
          background: linear-gradient(135deg, #7c3aed, #a78bfa);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.82rem;
          color: #fff; flex-shrink: 0;
        }
        .nx-order-img {
          width: 36px; height: 36px; border-radius: 9px; object-fit: cover;
          background: rgba(255,255,255,0.06);
        }
        .nx-order-customer-name { font-weight: 500; color: #e2e8f0; font-size: 0.84rem; }
        .nx-order-id { font-size: 0.68rem; color: #475569; margin-top: 1px; }

        .nx-amount { font-family: 'Syne', sans-serif; font-weight: 700; color: #34d399; }

        .nx-status-badge {
          padding: 3px 10px; border-radius: 20px;
          font-size: 0.7rem; font-weight: 500; display: inline-block;
          border: 1px solid transparent;
        }
      `}</style>

            <div className="nx-table-wrap">
                <table className="nx-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr><td colSpan={5} style={{ textAlign: "center", color: "#475569", padding: "40px 0" }}>No orders found</td></tr>
                        ) : (
                            orders.map(order => {
                                const st = STATUS_STYLES[order.status] || STATUS_STYLES["Pending"];
                                return (
                                    <tr key={order._id}>
                                        <td>
                                            {order.image
                                                ? <img className="nx-order-img" src={order.image} alt="product" />
                                                : <div className="nx-order-avatar">📦</div>
                                            }
                                        </td>
                                        <td>
                                            <div className="nx-order-cell">
                                                <div className="nx-order-avatar">{order.customerName?.charAt(0)?.toUpperCase()}</div>
                                                <div>
                                                    <div className="nx-order-customer-name">{order.customerName}</div>
                                                    <div className="nx-order-id">#{order._id?.slice(-6)}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ color: "#94a3b8" }}>{order.product || order.productName || "—"}</td>
                                        <td><span className="nx-amount">₹{order.amount}</span></td>
                                        <td>
                                            <span className="nx-status-badge" style={{ background: st.bg, color: st.color, borderColor: st.border }}>
                                                {order.status || "Pending"}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default OrdersTable;