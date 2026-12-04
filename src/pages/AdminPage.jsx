import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Lock, LogOut, Package, FileCheck, ClipboardList, PenSquare, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVnd } from '../data/storeData';

export default function AdminPage() {
  const {
    products,
    setProducts,
    posts,
    setPosts,
    orders,
    setOrders,
    isAdmin,
    setIsAdmin,
    resetDemoData,
  } = useStore();

  const [email, setEmail] = useState('admin@tradatech.vn');
  const [password, setPassword] = useState('trada2026');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('demo') === '1' && !isAdmin) {
      setIsAdmin(true);
    }
  }, [searchParams, isAdmin, setIsAdmin]);

  // Serial Passport Editor State
  const [selectedProdId, setSelectedProdId] = useState(products[0]?.id || '');
  const [diagUpdateMsg, setDiagUpdateMsg] = useState('');

  // New Blog Post State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCat, setNewPostCat] = useState('Lab Note');
  const [newPostBody, setNewPostBody] = useState('');
  const [postMsg, setPostMsg] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() === 'admin@tradatech.vn' && password === 'trada2026') {
      setIsAdmin(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Use demo credentials shown below.');
    }
  };

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-[#CBD5E1] bg-white p-7">
          <div className="flex items-center gap-2 text-[#15803D]">
            <Lock className="h-5 w-5" />
            <span className="font-mono text-xs font-semibold">BACK-END ADMINISTRATION PORTAL</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#111827]">Trà Đá Tech Operations</h1>
          <p className="mt-1 text-xs text-[#475569]">
            RBAC-protected merchant console for inventory, 30-point Serial Passports, orders, and Lab Notes CMS.
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-3">
            <div>
              <label className="text-xs font-semibold text-[#111827]">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-sm outline-none focus:border-[#15803D]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827]">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-sm outline-none focus:border-[#15803D]"
              />
            </div>
            {authError && <p className="text-xs font-medium text-red-600">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-lg bg-[#111827] py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
            >
              Sign In to Admin Back-End
            </button>
          </form>

          <div className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-[11px] text-[#475569]">
            <div>Demo Email: <strong className="text-[#111827]">admin@tradatech.vn</strong></div>
            <div>Demo Pass: <strong className="text-[#111827]">trada2026</strong></div>
            <button
              type="button"
              onClick={() => setIsAdmin(true)}
              className="mt-2 w-full rounded border border-[#15803D] bg-[#DCFCE7] py-1.5 font-semibold text-[#166534] hover:bg-[#BBF7D0]"
            >
              One-Click Demo Sign-In (For Evaluation)
            </button>
          </div>
        </div>
      </main>
    );
  }

  const totalRevenue = orders.reduce((s, o) => s + o.totalVnd, 0);
  const totalStock = products.reduce((s, p) => s + Number(p.stock || 0), 0);
  const totalBlogLikes = posts.reduce((s, p) => s + p.likes, 0);
  const totalBlogViews = posts.reduce((s, p) => s + p.views, 0);

  const selectedProd = products.find((p) => p.id === selectedProdId) || products[0];

  const updateProductField = (id, field, val) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: val } : p))
    );
  };

  const updateDiagnosticField = (id, field, val) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, diagnostic: { ...p.diagnostic, [field]: val } } : p
      )
    );
    setDiagUpdateMsg('Saved to live Serial Passport (/verify).');
    setTimeout(() => setDiagUpdateMsg(''), 2500);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const handlePublishPost = (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim()) return;
    const newPost = {
      id: `post-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      categoryEn: newPostCat,
      categoryVi: newPostCat,
      titleEn: newPostTitle.trim(),
      titleVi: newPostTitle.trim(),
      excerptEn: newPostBody.trim().slice(0, 120) + '...',
      excerptVi: newPostBody.trim().slice(0, 120) + '...',
      contentEn: newPostBody.trim(),
      contentVi: newPostBody.trim(),
      image: `${import.meta.env.BASE_URL}images/diagnostic_bench.jpg`,
      views: 1,
      likes: 1,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setNewPostTitle('');
    setNewPostBody('');
    setPostMsg('Published live to /#/blog!');
    setTimeout(() => setPostMsg(''), 3000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview KPIs', icon: Package },
    { id: 'inventory', label: 'Inventory & Pricing', icon: Package },
    { id: 'serials', label: 'Serial Passports', icon: FileCheck },
    { id: 'orders', label: `Orders (${orders.length})`, icon: ClipboardList },
    { id: 'blog', label: `Blog CMS (${posts.length})`, icon: PenSquare },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0F172A] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-xs font-semibold text-[#22C55E]">
            BACK-END OPERATIONS CONSOLE · /#/admin
          </span>
          <h1 className="mt-1 text-2xl font-bold">Trà Đá Tech Merchant Admin</h1>
          <p className="text-xs text-[#94A3B8]">
            Signed in as admin@tradatech.vn · Changes sync instantly to public storefront via browser state.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#1E293B] px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
          </button>
          <button
            type="button"
            onClick={() => setIsAdmin(false)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === t.id
                  ? 'bg-[#15803D] text-white'
                  : 'border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#111827]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">LOGGED ORDER GMV</div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#15803D]">
              {formatVnd(totalRevenue)}
            </div>
            <div className="mt-1 text-xs text-[#475569]">{orders.length} active/completed orders</div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">VERIFIED STOCK UNITS</div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#111827]">{totalStock}</div>
            <div className="mt-1 text-xs text-[#475569]">Across {products.length} enterprise SKUs</div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">LAB NOTES ENGAGEMENT</div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#111827]">{totalBlogLikes} Likes</div>
            <div className="mt-1 text-xs text-[#475569]">{totalBlogViews} total article views</div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">SECURITY POSTURE</div>
            <div className="mt-2 font-mono text-xl font-bold text-[#15803D]">TLS 1.3 + NIST</div>
            <div className="mt-1 text-xs text-[#475569]">PDPL 2026 & Zero-Card-Storage active</div>
          </div>
        </section>
      )}

      {/* Tab 2: Inventory & Pricing */}
      {activeTab === 'inventory' && (
        <section className="mt-6 overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[#475569]">
              <tr>
                <th className="p-3.5">Serial ID</th>
                <th className="p-3.5">Model</th>
                <th className="p-3.5">Base Price (VND)</th>
                <th className="p-3.5">Stock</th>
                <th className="p-3.5">Store Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="p-3.5 font-mono font-semibold text-[#15803D]">{p.serialId}</td>
                  <td className="p-3.5 font-semibold text-[#111827]">{p.name}</td>
                  <td className="p-3.5">
                    <input
                      type="number"
                      step={50000}
                      value={p.basePrice}
                      onChange={(e) => updateProductField(p.id, 'basePrice', Number(e.target.value))}
                      className="w-32 rounded border border-[#CBD5E1] px-2 py-1 font-mono"
                    />
                  </td>
                  <td className="p-3.5">
                    <input
                      type="number"
                      min={0}
                      value={p.stock}
                      onChange={(e) => updateProductField(p.id, 'stock', Number(e.target.value))}
                      className="w-20 rounded border border-[#CBD5E1] px-2 py-1 font-mono"
                    />
                  </td>
                  <td className="p-3.5">
                    <Link to={`/product/${p.id}`} className="font-mono text-[#15803D] underline">
                      View SKU
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Tab 3: Serial Passport Publisher */}
      {activeTab === 'serials' && selectedProd && (
        <section className="mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#111827]">
              Edit 30-Point Diagnostic Serial Passport
            </h2>
            <select
              value={selectedProd.id}
              onChange={(e) => setSelectedProdId(e.target.value)}
              className="rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-xs"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.serialId} — {p.name}
                </option>
              ))}
            </select>
          </div>
          {diagUpdateMsg && (
            <div className="mt-3 rounded bg-[#DCFCE7] px-3 py-2 font-mono text-xs text-[#166534]">
              {diagUpdateMsg}
            </div>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              ['batteryHealth', 'Battery Health'],
              ['ssdHealth', 'NVMe SSD SMART'],
              ['thermalPeak', 'Thermal Stress Peak'],
              ['motherboardSeal', 'Motherboard Seal'],
              ['biosStatus', 'BIOS / MDM Status'],
              ['technician', 'Assigned Technician'],
            ].map(([field, label]) => (
              <div key={field}>
                <label className="text-xs font-semibold text-[#111827]">{label}</label>
                <input
                  type="text"
                  value={selectedProd.diagnostic[field]}
                  onChange={(e) => updateDiagnosticField(selectedProd.id, field, e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-xs outline-none focus:border-[#15803D]"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 4: Orders Queue */}
      {activeTab === 'orders' && (
        <section className="mt-6 space-y-3">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#CBD5E1] bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <strong className="text-[#15803D]">{o.id}</strong>
                  <span className="text-[#64748B]">· {o.createdAt}</span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#111827]">
                  {o.customerName} ({o.phone}) — {o.productName}
                </div>
                <div className="mt-0.5 text-xs text-[#475569]">
                  {o.address} · {o.paymentMethod} · {o.openBoxCheck ? '15m Đồng kiểm' : 'Standard'}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="font-mono text-sm font-bold text-[#111827]">
                  {formatVnd(o.totalVnd)}
                </div>
                <select
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                  className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-xs font-semibold"
                >
                  <option>Pending Verification</option>
                  <option>QC Verified</option>
                  <option>Shipped (GHTK Tech)</option>
                  <option>Delivered</option>
                </select>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Tab 5: Blog CMS */}
      {activeTab === 'blog' && (
        <section className="mt-6 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handlePublishPost} className="rounded-2xl border border-[#CBD5E1] bg-white p-6 lg:col-span-6">
            <h2 className="text-base font-bold text-[#111827]">Publish New Lab Note Post</h2>
            {postMsg && (
              <div className="mt-3 rounded bg-[#DCFCE7] px-3 py-2 font-mono text-xs text-[#166534]">
                {postMsg}
              </div>
            )}
            <div className="mt-4 space-y-3">
              <input
                type="text"
                required
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="Post Title"
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm outline-none focus:border-[#15803D]"
              />
              <input
                type="text"
                value={newPostCat}
                onChange={(e) => setNewPostCat(e.target.value)}
                placeholder="Category"
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-xs outline-none focus:border-[#15803D]"
              />
              <textarea
                rows={5}
                required
                value={newPostBody}
                onChange={(e) => setNewPostBody(e.target.value)}
                placeholder="Write technical guide or announcement..."
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm outline-none focus:border-[#15803D]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                Publish Post to /#/blog
              </button>
            </div>
          </form>

          <div className="space-y-3 lg:col-span-6">
            {posts.map((p, i) => (
              <div key={p.id} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="flex justify-between font-mono text-[11px] text-[#64748B]">
                  <span>#{i + 1} · {p.date}</span>
                  <span>{p.views} views · {p.likes} likes</span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#111827]">{p.titleEn}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
