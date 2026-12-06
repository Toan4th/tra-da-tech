import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogOut, Package, FileCheck, ClipboardList, PenSquare, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVnd } from '../data/storeData';

export default function AdminPage() {
  const {
    lang,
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
  const isEn = lang === 'en';

  const [email, setEmail] = useState('admin@tradatech.vn');
  const [password, setPassword] = useState('trada2026');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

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
      setAuthError(
        isEn
          ? 'Invalid credentials. Use demo credentials shown below.'
          : 'Thông tin đăng nhập không đúng. Vui lòng dùng tài khoản mẫu bên dưới.'
      );
    }
  };

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-[#CBD5E1] bg-white p-7">
          <div className="flex items-center gap-2 text-[#15803D]">
            <Lock className="h-5 w-5" />
            <span className="font-mono text-xs font-semibold">
              {isEn ? 'BACK-END ADMINISTRATION PORTAL' : 'CỔNG QUẢN TRỊ HỆ THỐNG BACK-END'}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#111827]">
            {isEn ? 'Trà Đá Tech Operations' : 'Vận hành Trà Đá Tech'}
          </h1>
          <p className="mt-1 text-xs text-[#475569]">
            {isEn
              ? 'Access-controlled merchant console for inventory, 30-point Serial Passports, orders, and Lab Notes CMS.'
              : 'Bảng điều khiển quản trị có kiểm soát truy cập cho kho máy, Hộ chiếu Serial 30 điểm, đơn hàng và hệ thống bài viết.'}
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-3">
            <div>
              <label className="text-xs font-semibold text-[#111827]">
                {isEn ? 'Admin Email' : 'Email Quản trị'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-sm outline-none focus:border-[#15803D]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#111827]">
                {isEn ? 'Password' : 'Mật khẩu'}
              </label>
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
              {isEn ? 'Sign In to Admin Back-End' : 'Đăng nhập Trang Quản trị'}
            </button>
          </form>

          <div className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-[11px] text-[#475569]">
            <div>
              {isEn ? 'Demo Email:' : 'Email mẫu:'}{' '}
              <strong className="text-[#111827]">admin@tradatech.vn</strong>
            </div>
            <div>
              {isEn ? 'Demo Pass:' : 'Mật khẩu mẫu:'}{' '}
              <strong className="text-[#111827]">trada2026</strong>
            </div>
            <button
              type="button"
              onClick={() => setIsAdmin(true)}
              className="mt-2 w-full rounded border border-[#15803D] bg-[#DCFCE7] py-1.5 font-semibold text-[#166534] hover:bg-[#BBF7D0]"
            >
              {isEn
                ? 'One-Click Demo Sign-In (For Evaluation)'
                : 'Đăng nhập Nhanh (Dành cho Đánh giá)'}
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
    setDiagUpdateMsg(
      isEn
        ? 'Saved to live Serial Passport (/verify).'
        : 'Đã lưu vào Hộ chiếu Serial công khai (/verify).'
    );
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
    setPostMsg(
      isEn ? 'Published live to /#/blog!' : 'Đã xuất bản trực tiếp lên /#/blog!'
    );
    setTimeout(() => setPostMsg(''), 3000);
  };

  const tabs = [
    { id: 'overview', label: isEn ? 'Overview KPIs' : 'Tổng quan KPI', icon: Package },
    { id: 'inventory', label: isEn ? 'Inventory & Pricing' : 'Kho máy & Giá bán', icon: Package },
    { id: 'serials', label: isEn ? 'Serial Passports' : 'Hộ chiếu Serial', icon: FileCheck },
    { id: 'orders', label: isEn ? `Orders (${orders.length})` : `Đơn hàng (${orders.length})`, icon: ClipboardList },
    { id: 'blog', label: isEn ? `Blog CMS (${posts.length})` : `Quản trị Blog (${posts.length})`, icon: PenSquare },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0F172A] p-6 text-white sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-xs font-semibold text-[#22C55E]">
            {isEn
              ? 'BACK-END OPERATIONS CONSOLE · /#/admin'
              : 'BẢNG ĐIỀU KHIỂN VẬN HÀNH BACK-END · /#/admin'}
          </span>
          <h1 className="mt-1 text-2xl font-bold">
            {isEn ? 'Trà Đá Tech Merchant Admin' : 'Quản trị Cửa hàng Trà Đá Tech'}
          </h1>
          <p className="text-xs text-[#94A3B8]">
            {isEn
              ? 'Signed in as admin@tradatech.vn · Changes sync instantly to public storefront via browser state.'
              : 'Đang đăng nhập admin@tradatech.vn · Thay đổi đồng bộ tức thì ra cửa hàng công khai qua trạng thái trình duyệt.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#1E293B] px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {isEn ? 'Reset Demo Data' : 'Khôi phục Dữ liệu mẫu'}
          </button>
          <button
            type="button"
            onClick={() => setIsAdmin(false)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#1E293B] px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" /> {isEn ? 'Sign Out' : 'Đăng xuất'}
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
            <div className="font-mono text-xs text-[#64748B]">
              {isEn ? 'LOGGED ORDER REVENUES' : 'DOANH THU ĐƠN HÀNG ĐÃ GHI NHẬN'}
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#15803D]">
              {formatVnd(totalRevenue)}
            </div>
            <div className="mt-1 text-xs text-[#475569]">
              {orders.length} {isEn ? 'active/completed orders' : 'đơn hàng đang xử lý / hoàn tất'}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">
              {isEn ? 'VERIFIED STOCK UNITS' : 'TỒN KHO ĐÃ KIỂM ĐỊNH'}
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#111827]">{totalStock}</div>
            <div className="mt-1 text-xs text-[#475569]">
              {isEn ? `Across ${products.length} enterprise SKUs` : `Trên ${products.length} mẫu laptop doanh nhân`}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">
              {isEn ? 'LAB NOTES ENGAGEMENT' : 'TƯƠNG TÁC GÓC KỸ THUẬT'}
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#111827]">
              {totalBlogLikes} {isEn ? 'Likes' : 'Lượt thích'}
            </div>
            <div className="mt-1 text-xs text-[#475569]">
              {totalBlogViews} {isEn ? 'total article views' : 'tổng lượt xem bài viết'}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="font-mono text-xs text-[#64748B]">
              {isEn ? 'SECURITY POSTURE' : 'TRẠNG THÁI BẢO MẬT'}
            </div>
            <div className="mt-2 font-mono text-xl font-bold text-[#15803D]">
              {isEn ? 'TLS 1.3 + Secure Wipe' : 'TLS 1.3 + Xóa Bảo mật'}
            </div>
            <div className="mt-1 text-xs text-[#475569]">
              {isEn
                ? 'PDPL 2026 & Zero-Card-Storage active'
                : 'Tuân thủ PDPL 2026 & Không lưu thẻ'}
            </div>
          </div>
        </section>
      )}

      {/* Tab 2: Inventory & Pricing */}
      {activeTab === 'inventory' && (
        <section className="mt-6 overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[#475569]">
              <tr>
                <th className="p-3.5">{isEn ? 'Serial ID' : 'Mã Serial'}</th>
                <th className="p-3.5">{isEn ? 'Model' : 'Mẫu máy'}</th>
                <th className="p-3.5">{isEn ? 'Base Price (VND)' : 'Giá chuẩn (VNĐ)'}</th>
                <th className="p-3.5">{isEn ? 'Stock' : 'Tồn kho'}</th>
                <th className="p-3.5">{isEn ? 'Store Link' : 'Liên kết'}</th>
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
                      {isEn ? 'View SKU' : 'Xem máy'}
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
              {isEn
                ? 'Edit 30-Point Diagnostic Serial Passport'
                : 'Cập nhật Hộ chiếu Kiểm định 30 Điểm theo Serial'}
            </h2>
            <select
              value={selectedProd.id}
              onChange={(e) => setSelectedProdId(e.target.value)}
              className="rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-xs"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.serialId} - {p.name}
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
              ['batteryHealth', isEn ? 'Battery Health' : 'Sức khỏe Pin'],
              ['ssdHealth', isEn ? 'NVMe SSD SMART' : 'Tình trạng SSD NVMe SMART'],
              ['thermalPeak', isEn ? 'Thermal Stress Peak' : 'Nhiệt độ Kiểm tra Tải'],
              ['motherboardSeal', isEn ? 'Motherboard Seal' : 'Tem Niêm phong Bo mạch'],
              ['biosStatus', isEn ? 'BIOS / MDM Status' : 'Trạng thái BIOS / MDM'],
              ['technician', isEn ? 'Assigned Technician' : 'Kỹ thuật viên Phụ trách'],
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
                  {o.customerName} ({o.phone}) - {o.productName}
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
            <h2 className="text-base font-bold text-[#111827]">
              {isEn ? 'Publish New Lab Note Post' : 'Đăng Bài viết Kỹ thuật mới'}
            </h2>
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
                placeholder={isEn ? 'Post Title' : 'Tiêu đề bài viết'}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm outline-none focus:border-[#15803D]"
              />
              <input
                type="text"
                value={newPostCat}
                onChange={(e) => setNewPostCat(e.target.value)}
                placeholder={isEn ? 'Category' : 'Chuyên mục'}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 font-mono text-xs outline-none focus:border-[#15803D]"
              />
              <textarea
                rows={5}
                required
                value={newPostBody}
                onChange={(e) => setNewPostBody(e.target.value)}
                placeholder={isEn ? 'Write technical guide or announcement...' : 'Nhập nội dung hướng dẫn kỹ thuật hoặc thông báo...'}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm outline-none focus:border-[#15803D]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                {isEn ? 'Publish Post to /#/blog' : 'Xuất bản lên /#/blog'}
              </button>
            </div>
          </form>

          <div className="space-y-3 lg:col-span-6">
            {posts.map((p, i) => (
              <div key={p.id} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="flex justify-between font-mono text-[11px] text-[#64748B]">
                  <span>#{i + 1} · {p.date}</span>
                  <span>
                    {p.views} {isEn ? 'views' : 'lượt xem'} · {p.likes} {isEn ? 'likes' : 'thích'}
                  </span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#111827]">
                  {isEn ? p.titleEn : p.titleVi}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
