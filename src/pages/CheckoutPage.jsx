import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, CheckCircle2, Lock, QrCode, Smartphone, CreditCard, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVnd } from '../data/storeData';

export default function CheckoutPage() {
  const { lang, cart, products, addToCart, removeFromCart, placeOrder } = useStore();
  const isEn = lang === 'en';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [openBoxCheck, setOpenBoxCheck] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('VietQR (NAPAS 24/7)');
  const [consent, setConsent] = useState(false);
  const [promoOptIn, setPromoOptIn] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const totalVnd = cart.reduce((sum, item) => sum + item.price, 0);

  const paymentOptions = [
    {
      id: 'VietQR (NAPAS 24/7)',
      icon: QrCode,
      title: isEn
        ? 'VietQR Instant Bank Transfer (NAPAS 24/7)'
        : 'Chuyển khoản nhanh VietQR (NAPAS 24/7)',
      descEn: '0% fee · Auto-filled transfer memo · Instant order confirmation',
      descVi: 'Phí 0₫ · Tự động điền nội dung CK · Xác nhận đơn tức thì',
    },
    {
      id: 'MoMo / VNPay E-Wallet',
      icon: Smartphone,
      title: isEn ? 'MoMo / VNPay Mobile E-Wallet' : 'Ví điện tử MoMo / VNPay',
      descEn: 'One-tap biometric app authorization · Zero PAN/CVV stored on our server',
      descVi: 'Xác thực sinh trắc học qua app · Không lưu thông tin thẻ trên server',
    },
    {
      id: '0% BNPL (Fundiin 3 Installments)',
      icon: CreditCard,
      title: isEn
        ? '0% 3-Installment Student BNPL (Fundiin / Kredivo)'
        : 'Trả góp 0% 3 kỳ sinh viên (Fundiin / Kredivo)',
      descEn: `Split into 3 monthly 0% installments (${formatVnd(Math.round((totalVnd || 9490000) / 3))}/mo) via CCCD online identity verification`,
      descVi: `Chia 3 kỳ lãi suất 0% (${formatVnd(Math.round((totalVnd || 9490000) / 3))}/tháng) qua xác minh CCCD trực tuyến`,
    },
    {
      id: 'COD + 15-Min Open-Box Check',
      icon: Truck,
      title: isEn
        ? 'Cash on Delivery (COD + 15-Min Đồng Kiểm)'
        : 'Thanh toán khi nhận hàng (COD + 15 Phút Đồng Kiểm)',
      descEn: 'Verify serial number, screen & battery health in front of courier before paying',
      descVi: 'Mở hộp kiểm tra Serial, màn hình và pin 15 phút trước khi trả tiền',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0 || !consent) return;
    const first = cart[0];
    const order = placeOrder({
      customerName: name,
      phone,
      address,
      productName: cart.length > 1 ? `${first.name} (+${cart.length - 1} more)` : first.name,
      serialId: first.serialId,
      grade: first.grade,
      config: first.config,
      paymentMethod,
      openBoxCheck,
      promoOptIn,
      totalVnd,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border-2 border-[#15803D] bg-white p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded bg-[#DCFCE7] px-3 py-1 font-mono text-xs font-bold text-[#166534]">
            <CheckCircle2 className="h-4 w-4" />
            {isEn ? 'ORDER RECORDED & SYNCED TO ADMIN' : 'ĐƠN HÀNG ĐÃ GHI NHẬN & ĐỒNG BỘ ADMIN'}
          </div>
          <h1 className="mt-3 text-2xl font-bold text-[#111827]">
            {isEn ? 'Order Confirmed' : 'Đặt hàng thành công'}: {confirmedOrder.id}
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            {isEn
              ? 'Your order has been logged in the Trà Đá Tech Operations Queue (/admin) for final QC sealing.'
              : 'Đơn hàng đã được đồng bộ vào hệ thống quản trị (/admin) để kỹ thuật viên niêm phong xuất kho.'}
          </p>

          <div className="mt-5 space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-mono text-xs">
            <div className="flex justify-between"><span>{isEn ? 'Customer:' : 'Khách hàng:'}</span><strong>{confirmedOrder.customerName}</strong></div>
            <div className="flex justify-between"><span>{isEn ? 'Unit / Serial:' : 'Máy / Serial:'}</span><strong>{confirmedOrder.productName} ({confirmedOrder.serialId})</strong></div>
            <div className="flex justify-between"><span>{isEn ? 'Payment Rail:' : 'Thanh toán:'}</span><strong>{confirmedOrder.paymentMethod}</strong></div>
            <div className="flex justify-between"><span>{isEn ? 'Open-Box Check:' : 'Đồng kiểm:'}</span><strong>{confirmedOrder.openBoxCheck ? '15-Min Đồng kiểm Enabled' : 'Standard'}</strong></div>
            <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-sm text-[#15803D]">
              <span>{isEn ? 'Total:' : 'Tổng cộng:'}</span><strong>{formatVnd(confirmedOrder.totalVnd)}</strong>
            </div>
          </div>

          {confirmedOrder.paymentMethod.includes('VietQR') && (
            <div className="mt-5 flex flex-col items-center rounded-xl border border-[#15803D] bg-[#F8FAFC] p-5 text-center">
              <div className="font-mono text-xs font-bold text-[#15803D]">
                NAPAS 24/7 DYNAMIC VIETQR PAYLOAD
              </div>
              <svg viewBox="0 0 120 120" className="mt-3 h-32 w-32 rounded border border-[#CBD5E1] bg-white p-2">
                <rect x="8" y="8" width="28" height="28" fill="none" stroke="#111827" strokeWidth="5" />
                <rect x="16" y="16" width="12" height="12" fill="#15803D" />
                <rect x="84" y="8" width="28" height="28" fill="none" stroke="#111827" strokeWidth="5" />
                <rect x="92" y="16" width="12" height="12" fill="#15803D" />
                <rect x="8" y="84" width="28" height="28" fill="none" stroke="#111827" strokeWidth="5" />
                <rect x="16" y="92" width="12" height="12" fill="#15803D" />
                <rect x="46" y="14" width="8" height="8" fill="#111827" />
                <rect x="62" y="14" width="10" height="8" fill="#111827" />
                <rect x="46" y="34" width="24" height="10" fill="#111827" />
                <rect x="14" y="48" width="16" height="8" fill="#111827" />
                <rect x="46" y="54" width="16" height="16" fill="#15803D" />
                <rect x="74" y="48" width="32" height="8" fill="#111827" />
                <rect x="48" y="84" width="14" height="14" fill="#111827" />
                <rect x="72" y="74" width="14" height="24" fill="#111827" />
                <rect x="94" y="92" width="18" height="18" fill="#111827" />
              </svg>
              <p className="mt-2 font-mono text-[11px] text-[#475569]">
                Memo: <strong className="text-[#111827]">{confirmedOrder.id}</strong> · Amount: {formatVnd(confirmedOrder.totalVnd)}
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/admin"
              className="rounded-lg bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#15803D]"
            >
              {isEn ? 'Inspect Order in Admin Back-End (/admin)' : 'Kiểm tra Đơn hàng tại Admin (/admin)'}
            </Link>
            <Link
              to="/"
              className="rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-xs font-semibold text-[#111827]"
            >
              {isEn ? 'Back to Storefront' : 'Quay lại Cửa hàng'}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#E2E8F0] pb-4">
        <span className="font-mono text-xs font-semibold text-[#15803D]">
          {isEn
            ? 'CH. 5 MULTI-RAIL VIETNAM E-PAYMENT WORKFLOW'
            : 'CHƯƠNG 5 QUY TRÌNH THANH TOÁN ĐA KÊNH VIỆT NAM'}
        </span>
        <h1 className="mt-1 text-2xl font-bold text-[#111827] sm:text-3xl">
          {isEn ? 'Checkout & Open-Box Verification' : 'Thanh toán & Đặt lịch Đồng kiểm'}
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#CBD5E1] bg-white p-8 text-center">
          <p className="text-sm text-[#475569]">
            {isEn ? 'Your bag is currently empty.' : 'Giỏ hàng của bạn đang trống.'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                const hero = products[0];
                if (hero) {
                  addToCart({
                    productId: hero.id,
                    name: hero.name,
                    serialId: hero.serialId,
                    grade: 'A+',
                    config: `${hero.ramOptions[0]} / ${hero.ssdOptions[0]}`,
                    price: hero.basePrice,
                    image: hero.image,
                  });
                }
              }}
              className="rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534]"
            >
              {isEn
                ? 'Quick-Add Hero SKU (ThinkPad T14 Gen 2)'
                : 'Thêm nhanh Mẫu chủ lực (ThinkPad T14 Gen 2)'}
            </button>
            <Link
              to="/"
              className="rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-xs font-semibold text-[#111827]"
            >
              {isEn ? 'Browse Catalog' : 'Xem Kho máy'}
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Shipping + Payment */}
          <div className="space-y-6 lg:col-span-7">
            <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
              <h2 className="text-base font-bold text-[#111827]">
                1. {isEn ? 'Delivery & Inspection Preference' : 'Thông tin giao nhận & Đồng kiểm'}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEn ? 'Full Name (e.g. Nguyen Van A)' : 'Họ và tên'}
                  className="rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-sm outline-none focus:border-[#15803D]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={isEn ? 'Mobile Phone (09xx...)' : 'Số điện thoại'}
                  className="rounded-lg border border-[#CBD5E1] px-3 py-2.5 font-mono text-sm outline-none focus:border-[#15803D]"
                />
              </div>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={isEn ? 'Delivery Address (Hanoi / Nationwide)' : 'Địa chỉ nhận hàng (Hà Nội / Toàn quốc)'}
                className="mt-3 w-full rounded-lg border border-[#CBD5E1] px-3 py-2.5 text-sm outline-none focus:border-[#15803D]"
              />
              <label className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#BBF7D0] bg-[#DCFCE7]/40 p-3 text-xs text-[#166534]">
                <input
                  type="checkbox"
                  checked={openBoxCheck}
                  onChange={(e) => setOpenBoxCheck(e.target.checked)}
                  className="mt-0.5 accent-[#15803D]"
                />
                <span>
                  {isEn ? (
                    <>
                      <strong>15-Minute Open-Box Verification (Đồng kiểm):</strong> Inspect physical serial seal, BIOS lock status, and screen before finalizing courier handoff.
                    </>
                  ) : (
                    <>
                      <strong>15 Phút Đồng kiểm khi nhận máy:</strong> Kiểm tra tem niêm phong Serial, trạng thái sạch khóa BIOS/MDM và màn hình trước khi xác nhận nhận hàng.
                    </>
                  )}
                </span>
              </label>
            </section>

            <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
              <h2 className="text-base font-bold text-[#111827]">
                2. {isEn ? 'Select Payment Method' : 'Chọn phương thức thanh toán'}
              </h2>
              <div className="mt-4 space-y-2.5">
                {paymentOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                        active
                          ? 'border-[#15803D] bg-[#DCFCE7]/40'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${active ? 'text-[#15803D]' : 'text-[#64748B]'}`} />
                      <div>
                        <div className="text-sm font-bold text-[#111827]">{opt.title}</div>
                        <div className="mt-0.5 text-xs text-[#475569]">
                          {isEn ? opt.descEn : opt.descVi}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
              <h2 className="text-base font-bold text-[#111827]">
                {isEn ? 'Order Summary' : 'Tóm tắt đơn hàng'}
              </h2>
              <div className="mt-4 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#111827]">{item.name}</div>
                      <div className="font-mono text-[11px] text-[#475569]">
                        {item.serialId} · Grade {item.grade} · {item.config}
                      </div>
                      <div className="mt-1 font-mono text-xs font-bold text-[#15803D]">
                        {formatVnd(item.price)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-[#94A3B8] hover:text-red-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
                <div className="flex justify-between">
                  <span>{isEn ? 'Insured Express Shipping (GHTK Tech)' : 'Giao nhanh bảo hiểm (GHTK Tech)'}</span>
                  <span className="font-mono text-[#15803D]">{isEn ? '0 ₫ (Free)' : '0 ₫ (Miễn phí)'}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#111827]">
                  <span>{isEn ? 'Total Due' : 'Tổng thanh toán'}</span>
                  <span className="font-mono text-[#15803D]">{formatVnd(totalVnd)}</span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <label className="flex items-start gap-2 text-xs text-[#475569]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 accent-[#15803D]"
                  />
                  <span>
                    {isEn ? (
                      <>
                        I explicitly agree to the{' '}
                        <Link to="/policies" className="font-semibold text-[#15803D] underline">
                          PDPL 2026 Privacy Policy & 14-Day Return Terms
                        </Link>{' '}
                        for order fulfillment (required).
                      </>
                    ) : (
                      <>
                        Tôi đồng thuận rõ ràng với{' '}
                        <Link to="/policies" className="font-semibold text-[#15803D] underline">
                          Chính sách Bảo mật PDPL 2026 & Điều khoản Đổi trả 14 ngày
                        </Link>{' '}
                        để xử lý đơn hàng (bắt buộc).
                      </>
                    )}
                  </span>
                </label>

                <label className="flex items-start gap-2 text-xs text-[#64748B]">
                  <input
                    type="checkbox"
                    checked={promoOptIn}
                    onChange={(e) => setPromoOptIn(e.target.checked)}
                    className="mt-0.5 accent-[#15803D]"
                  />
                  <span>
                    {isEn
                      ? 'Optional: Opt in to receive student restock alerts & promotional messages (unchecked by default per PDPL 2026).'
                      : 'Tùy chọn: Đồng ý nhận thông báo lô máy mới và khuyến mãi sinh viên (mặc định không tích sẵn theo PDPL 2026).'}
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="mt-5 w-full rounded-lg bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                {isEn ? 'Place Order Securely' : 'Xác nhận Đặt hàng An toàn'}
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[11px] text-[#64748B]">
                <Lock className="h-3.5 w-3.5 text-[#15803D]" />
                <span>
                  {isEn
                    ? 'TLS 1.3 Encrypted · Zero Card Storage'
                    : 'Mã hóa TLS 1.3 · Không lưu thông tin thẻ'}
                </span>
              </div>
            </div>
          </aside>
        </form>
      )}
    </main>
  );
}
