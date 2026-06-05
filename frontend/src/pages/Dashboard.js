import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import Footer from "../components/Footer";

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const userInfo = JSON.parse(
        localStorage.getItem("userInfo") || '{"name":"User","role":"user"}'
    );

    const fetchData = useCallback(async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            };

            const productsData = await axios.get(
                "http://localhost:5000/api/products",
                config
            );

            setProducts(productsData.data);

            if (userInfo?.role === "admin") {
                const [usersData, ordersData] = await Promise.all([
                    axios.get("http://localhost:5000/api/users", config),
                    axios.get("http://localhost:5000/api/orders", config),
                ]);

                setUsers(usersData.data);
                setOrders(ordersData.data);
            }
        } catch (error) {
            console.log(error);
        }
    }, [userInfo]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const placeOrder = async (product) => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            await axios.post("http://localhost:5000/api/orders", {
                customerName: userInfo.name,
                productName: product.name,
                amount: product.price,
            }, config);
            alert("Order Placed Successfully");
        } catch (error) { console.log(error); }
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        /* ── Layout shell ── */
        .nx-root {
          display: block;
          min-height: 100vh;
          background: #080a14;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        /* Aurora blobs */
        .nx-aurora { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .nx-aurora-1 {
          position: absolute; top: -200px; right: -100px;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%);
          animation: aFloat1 12s ease-in-out infinite;
        }
        .nx-aurora-2 {
          position: absolute; bottom: -150px; left: 200px;
          width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%);
          animation: aFloat2 15s ease-in-out infinite;
        }
        .nx-aurora-3 {
          position: absolute; top: 40%; left: 40%;
          width: 400px; height: 400px; border-radius: 50%;
          background: radial-gradient(circle, rgba(52,211,153,0.04) 0%, transparent 70%);
          animation: aFloat3 18s ease-in-out infinite;
        }
        @keyframes aFloat1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-30px,30px) scale(1.08)} }
        @keyframes aFloat2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(25px,-20px) scale(1.05)} }
        @keyframes aFloat3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-20px,20px)} }

        /* ── Main content area ──
           navbar  = fixed, height 64px
           sidebar = fixed, width 240px
           So main must be offset by both. */
        .nx-main {
          position: relative;
          z-index: 1;
          margin-left: 240px;          /* clear the fixed sidebar */
          padding: 88px 32px 32px;     /* 64px navbar + 24px breathing room */
          min-height: 100vh;
        }

        /* ── Page header ── */
        .nx-page-header { margin-bottom: 28px; }
        .nx-greeting {
          display: flex; align-items: center; gap: 6px;
          font-size: 0.82rem; color: #475569; margin-bottom: 4px;
        }
        .nx-greeting-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #34d399; display: inline-block;
          animation: pulseDot 2s infinite;
        }
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.3)} }
        .nx-page-title {
          font-family: 'Syne', sans-serif; font-weight: 800;
          font-size: 1.9rem; color: #f1f5f9; letter-spacing: -0.5px; line-height: 1.1;
        }
        .nx-page-title span {
          background: linear-gradient(135deg, #a78bfa, #60a5fa);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        /* ── Section heading ── */
        .nx-section-title {
          font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 1.05rem; color: #e2e8f0;
          margin-bottom: 16px; display: flex; align-items: center; gap: 10px;
        }
        .nx-section-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,0.05); }

        /* ── Glass panel ── */
        .nx-glass {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        /* ── Two-column layout ── */
        .nx-two-col {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: 16px;
          margin-top: 20px;
        }
        @media (max-width: 1100px) { .nx-two-col { grid-template-columns: 1fr; } }

        /* ── Orders panel ── */
        .nx-orders-panel { padding: 22px; }
        .nx-order-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .nx-order-row:last-child { border-bottom: none; }
        .nx-order-avatar {
          width: 34px; height: 34px; border-radius: 9px;
          background: rgba(167,139,250,0.15); color: #a78bfa;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.8rem;
          flex-shrink: 0; margin-right: 12px;
        }
        .nx-order-info { flex: 1; }
        .nx-order-name { font-size: 0.85rem; color: #cbd5e1; font-weight: 500; }
        .nx-order-product { font-size: 0.72rem; color: #475569; margin-top: 1px; }
        .nx-order-amount { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.9rem; color: #34d399; }
        .nx-order-status {
          padding: 2px 8px; border-radius: 20px; font-size: 0.67rem; font-weight: 500;
          background: rgba(52,211,153,0.1); color: #34d399; margin-left: 10px;
        }
        .nx-orders-empty { color: #475569; font-size: 0.82rem; text-align: center; padding: 32px 0; }

        /* ── Overview panel ── */
        .nx-overview-panel { padding: 22px; }
        .nx-overview-stat {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .nx-overview-stat:last-child { border-bottom: none; }
        .nx-overview-label { font-size: 0.82rem; color: #64748b; margin-bottom: 6px; }
        .nx-overview-val { font-family: 'Syne', sans-serif; font-weight: 700; color: #e2e8f0; font-size: 1.1rem; }
        .nx-progress-bar {
          width: 160px; height: 4px; background: rgba(255,255,255,0.06);
          border-radius: 4px; overflow: hidden;
        }
        .nx-progress-fill { height: 100%; border-radius: 4px; }

        /* ── User info cards ── */
        .nx-user-info-grid {
          display: grid; grid-template-columns: repeat(3,1fr);
          gap: 14px; margin-bottom: 24px;
        }
        @media (max-width: 800px) { .nx-user-info-grid { grid-template-columns: 1fr; } }
        .nx-info-card {
          border-radius: 14px; padding: 20px;
          position: relative; overflow: hidden;
        }
        .nx-info-card-label {
          font-size: 0.72rem; font-weight: 500; opacity: 0.75;
          margin-bottom: 6px; letter-spacing: 0.5px; text-transform: uppercase;
        }
        .nx-info-card-val {
          font-family: 'Syne', sans-serif; font-weight: 800;
          font-size: 1.6rem; color: #fff;
        }
        .nx-info-blob {
          position: absolute; top: -20px; right: -20px;
          width: 80px; height: 80px; border-radius: 50%;
          background: rgba(255,255,255,0.08);
        }

        /* ── About panel ── */
        .nx-about-panel { padding: 24px; margin-bottom: 28px; }
        .nx-about-panel-title {
          font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 1rem; color: #e2e8f0; margin-bottom: 10px;
        }
        .nx-about-panel-text { font-size: 0.85rem; color: #64748b; line-height: 1.7; }

        /* ── Products grid ── */
        .nx-products-grid {
          display: grid; grid-template-columns: repeat(3,1fr); gap: 18px;
        }
        @media (max-width: 1100px) { .nx-products-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 700px)  { .nx-products-grid { grid-template-columns: 1fr; } }

        .nx-product-card {
          border-radius: 16px; overflow: hidden;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .nx-product-card:hover {
          transform: translateY(-5px);
          border-color: rgba(167,139,250,0.3);
          box-shadow: 0 16px 40px rgba(167,139,250,0.1);
        }
        .nx-product-img {
          width: 100%; height: 180px; object-fit: cover;
          display: block; background: rgba(255,255,255,0.04);
        }
        .nx-product-body { padding: 16px; }
        .nx-product-name {
          font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 0.95rem; color: #e2e8f0; margin-bottom: 4px;
        }
        .nx-product-desc { font-size: 0.78rem; color: #475569; margin-bottom: 14px; line-height: 1.5; }
        .nx-product-footer { display: flex; align-items: center; justify-content: space-between; }
        .nx-product-price {
          font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.2rem; color: #34d399;
        }
        .nx-buy-btn {
          padding: 8px 18px; border-radius: 9px;
          background: linear-gradient(135deg, #a78bfa, #7c3aed);
          color: #fff; font-family: 'DM Sans', sans-serif;
          font-weight: 500; font-size: 0.82rem;
          border: none; cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }
        .nx-buy-btn:hover { opacity: 0.9; transform: scale(1.03); }
        .nx-buy-btn:active { transform: scale(0.97); }
      `}</style>

            <div className="nx-root">
                {/* Aurora background */}
                <div className="nx-aurora">
                    <div className="nx-aurora-1" />
                    <div className="nx-aurora-2" />
                    <div className="nx-aurora-3" />
                </div>

                {/* Fixed nav & sidebar */}
                <Navbar />
                <Sidebar />

                {/* Page content — offset by sidebar (240px) + navbar (64px) */}
                <main className="nx-main">

                    {userInfo?.role === "admin" ? (
                        /* ════════════════ ADMIN VIEW ════════════════ */
                        <>
                            <div className="nx-page-header">
                                <div className="nx-greeting">
                                    <span className="nx-greeting-dot" />
                                    Welcome back, {userInfo?.name}
                                </div>
                                <h1 className="nx-page-title">Admin <span>Dashboard</span></h1>
                            </div>

                            {/* Stat cards */}
                            <DashboardCards users={users} products={products} orders={orders} />

                            {/* Orders + Overview */}
                            <div className="nx-two-col">

                                {/* Recent Orders */}
                                <div className="nx-glass nx-orders-panel">
                                    <div className="nx-section-title">Recent Orders</div>

                                    {orders.length === 0 ? (
                                        <div className="nx-orders-empty">No orders yet</div>
                                    ) : (
                                        orders.slice(0, 6).map((order) => (
                                            <div className="nx-order-row" key={order._id}>
                                                <div className="nx-order-avatar">
                                                    {order.customerName?.charAt(0)?.toUpperCase()}
                                                </div>
                                                <div className="nx-order-info">
                                                    <div className="nx-order-name">{order.customerName}</div>
                                                    <div className="nx-order-product">{order.productName || "Product"}</div>
                                                </div>
                                                <div className="nx-order-amount">₹{order.amount}</div>
                                                <span className="nx-order-status">Paid</span>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* Platform Overview */}
                                <div className="nx-glass nx-overview-panel">
                                    <div className="nx-section-title">Overview</div>

                                    {[
                                        { label: "Total Users", val: users.length, max: 2000, color: "#a78bfa" },
                                        { label: "Products Listed", val: products.length, max: 500, color: "#34d399" },
                                        { label: "Orders Placed", val: orders.length, max: 1200, color: "#60a5fa" },
                                    ].map((s) => (
                                        <div className="nx-overview-stat" key={s.label}>
                                            <div>
                                                <div className="nx-overview-label">{s.label}</div>
                                                <div className="nx-progress-bar">
                                                    <div
                                                        className="nx-progress-fill"
                                                        style={{
                                                            width: `${Math.min((s.val / s.max) * 100, 100)}%`,
                                                            background: `linear-gradient(90deg, ${s.color}88, ${s.color})`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                            <div className="nx-overview-val" style={{ color: s.color }}>
                                                {s.val.toLocaleString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    ) : (
                        /* ════════════════ USER VIEW ════════════════ */
                        <>
                            <div className="nx-page-header">
                                <div className="nx-greeting">
                                    <span className="nx-greeting-dot" />
                                    Welcome back, {userInfo?.name}
                                </div>
                                <h1 className="nx-page-title">User <span>Dashboard</span></h1>
                            </div>

                            {/* Info cards */}
                            <div className="nx-user-info-grid">
                                {[
                                    { label: "Role", val: "USER", bg: "linear-gradient(135deg,#4f46e5,#7c3aed)" },
                                    { label: "Status", val: "Active ✓", bg: "linear-gradient(135deg,#059669,#10b981)" },
                                    { label: "Products", val: products.length, bg: "linear-gradient(135deg,#b45309,#f59e0b)" },
                                ].map((c) => (
                                    <div key={c.label} className="nx-info-card" style={{ background: c.bg }}>
                                        <div className="nx-info-card-label">{c.label}</div>
                                        <div className="nx-info-card-val">{c.val}</div>
                                        <div className="nx-info-blob" />
                                    </div>
                                ))}
                            </div>

                            {/* About */}
                            <div className="nx-glass nx-about-panel">
                                <div className="nx-about-panel-title">About This Platform</div>
                                <p className="nx-about-panel-text">
                                    Nexus Admin is a professional MERN stack admin panel designed for managing
                                    products, orders, users, analytics, and modern business operations.
                                    Users can browse products and place orders directly from the dashboard.
                                </p>
                            </div>

                            {/* Products */}
                            <div className="nx-section-title">Available Products</div>
                            <div className="nx-products-grid">
                                {products.map((product) => (
                                    <div className="nx-product-card" key={product._id}>
                                        <img
                                            className="nx-product-img"
                                            src={product.image || "https://placehold.co/600x360/1e293b/475569?text=Product"}
                                            alt={product.name}
                                        />
                                        <div className="nx-product-body">
                                            <div className="nx-product-name">{product.name}</div>
                                            <div className="nx-product-desc">{product.description}</div>
                                            <div className="nx-product-footer">
                                                <div className="nx-product-price">₹{product.price}</div>
                                                <button className="nx-buy-btn" onClick={() => placeOrder(product)}>
                                                    Buy Now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    <Footer />
                </main>
            </div>
        </>
    );
};

export default Dashboard;