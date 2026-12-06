import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShieldCheck, Search, CheckCircle2, AlertTriangle, Printer, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function VerifySerialPage() {
  const { lang, products } = useStore();
  const isEn = lang === 'en';
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('serial') || 'TDT-T14G2-001';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const param = searchParams.get('serial');
    if (param !== null) setQuery(param);
  }, [searchParams]);

  const findMatchedProduct = (rawQuery) => {
    if (!rawQuery.trim()) return null;
    const normalized = rawQuery.trim().toUpperCase();
    return (
      products.find(
        (p) =>
          p.serialId.toUpperCase() === normalized ||
          p.diagnostic.unitSerial.toUpperCase().includes(normalized)
      ) || null
    );
  };

  const normalized = query.trim().toUpperCase();
  const matched = findMatchedProduct(query);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-[#CBD5E1] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-[#15803D]">
          <ShieldCheck className="h-6 w-6" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wide">
            {isEn
              ? 'Part 3.3 Authenticity Verification Portal'
              : 'Mục 3.3 Cổng Tra cứu Chứng thực Nguyên bản'}
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-[#111827] sm:text-3xl">
          {isEn
            ? 'Verify a Used Laptop Serial Passport'
            : 'Tra cứu Chứng thực Kiểm định theo Mã Serial'}
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          {isEn
            ? 'Enter the Trà Đá Tech Serial ID or OEM Service Tag printed on the hinge seal to verify battery wear, SSD health, motherboard integrity, and non-MDM status.'
            : 'Nhập mã Serial Trà Đá Tech hoặc Service Tag trên tem niêm phong bản lề để đối chiếu độ chai pin, SSD, mainboard nguyên bản và trạng thái sạch khóa MDM.'}
        </p>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5">
            <Search className="h-4 w-4 text-[#64748B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isEn ? 'Enter Serial ID (e.g. TDT-T14G2-001)' : 'Nhập mã Serial (VD: TDT-T14G2-001)'}
              className="w-full bg-transparent font-mono text-sm text-[#111827] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
          >
            <Printer className="h-4 w-4" />
            <span>{isEn ? 'Print Certificate' : 'In chứng nhận'}</span>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[#64748B]">
            {isEn ? 'Quick samples:' : 'Mã mẫu tra nhanh:'}
          </span>
          {products.map((p) => (
            <button
              key={p.serialId}
              type="button"
              onClick={() => setQuery(p.serialId)}
              className={`rounded border px-2 py-1 font-mono text-[11px] ${
                normalized === p.serialId.toUpperCase()
                  ? 'border-[#15803D] bg-[#DCFCE7] font-semibold text-[#166534]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1]'
              }`}
            >
              {p.serialId}
            </button>
          ))}
        </div>
      </div>

      {!query.trim() ? (
        <section className="mt-6 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-6">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 text-[#15803D]" />
            <div>
              <h2 className="text-base font-bold text-[#111827]">
                {isEn
                  ? 'Enter a Serial ID to Inspect a Passport'
                  : 'Vui lòng nhập mã Serial để tra cứu Hộ chiếu Máy'}
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                {isEn
                  ? 'Type a Trà Đá Tech Serial ID (such as TDT-T14G2-001) or click one of the active inventory serial chips above.'
                  : 'Nhập mã Serial Trà Đá Tech (ví dụ: TDT-T14G2-001) hoặc nhấn chọn một mã máy có sẵn ở phía trên.'}
              </p>
            </div>
          </div>
        </section>
      ) : matched ? (
        <section className="mt-6 rounded-2xl border-2 border-[#15803D] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded bg-[#DCFCE7] px-2.5 py-1 font-mono text-xs font-bold text-[#166534]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isEn ? 'AUTHENTICITY & INTEGRITY VERIFIED' : 'ĐÃ CHỨNG THỰC NGUYÊN BẢN & KIỂM ĐỊNH'}
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#111827]">{matched.name}</h2>
              <p className="font-mono text-xs text-[#475569]">{matched.diagnostic.unitSerial}</p>
            </div>
            <Link
              to={`/product/${matched.id}`}
              className="rounded-lg bg-[#111827] px-4 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#15803D]"
            >
              {isEn ? 'View Product Page' : 'Xem trang Sản phẩm'}
            </Link>
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              [isEn ? 'OEM Origin Check' : 'Kiểm tra Nguồn gốc Hãng', matched.diagnostic.oemOrigin],
              [isEn ? 'Bench Inspection Date' : 'Ngày Kiểm định tại Xưởng', matched.diagnostic.inspectedDate],
              [isEn ? 'Assigned Bench Technician' : 'Kỹ thuật viên Phụ trách', matched.diagnostic.technician],
              [
                isEn ? 'Battery Design vs Full Charge' : 'Dung lượng Pin Thực tế & Chu kỳ sạc',
                `${matched.diagnostic.batteryHealth} (${matched.diagnostic.batteryCycles} cycles)`,
              ],
              [isEn ? 'NVMe SSD SMART Health' : 'Tình trạng SSD NVMe SMART', matched.diagnostic.ssdHealth],
              [isEn ? '30-Min Thermal Stress Test' : 'Kiểm định Nhiệt độ Tải nặng', matched.diagnostic.thermalPeak],
              [isEn ? 'Motherboard Rework Inspection' : 'Kiểm tra Bo mạch Nguyên bản', matched.diagnostic.motherboardSeal],
              [isEn ? 'BIOS / Computrace / MDM' : 'Trạng thái BIOS / Computrace / MDM', matched.diagnostic.biosStatus],
              [isEn ? 'Display & Pixel Inspection' : 'Kiểm tra Màn hình & Điểm chết', matched.diagnostic.screenAudit],
              [isEn ? 'Previous Data Sanitization' : 'Xóa Dữ liệu Bảo mật Đầu vào', matched.diagnostic.dataWipe],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                <dt className="text-xs font-semibold text-[#111827]">{k}</dt>
                <dd className="mt-1 font-mono text-xs text-[#475569]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : (
        <section className="mt-6 rounded-2xl border border-[#F59E0B] bg-[#FFFBEB] p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 text-[#B45309]" />
            <div>
              <h2 className="text-base font-bold text-[#92400E]">
                {isEn
                  ? `No Diagnostic Passport Found for "${query}"`
                  : `Không tìm thấy Hộ chiếu Kiểm định cho mã "${query}"`}
              </h2>
              <p className="mt-1 text-sm text-[#78350F]">
                {isEn
                  ? 'Double-check the serial printed on your chassis hinge sticker, or select one of the active inventory serials above.'
                  : 'Vui lòng kiểm tra lại mã Serial trên tem niêm phong bản lề, hoặc chọn một trong các mã sẵn kho ở phía trên.'}
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
