import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShieldCheck, Search, CheckCircle2, AlertTriangle, Printer } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function VerifySerialPage() {
  const { lang, products } = useStore();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('serial') || 'TDT-T14G2-001';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const param = searchParams.get('serial');
    if (param) setQuery(param);
  }, [searchParams]);

  const normalized = query.trim().toUpperCase();
  const matched = products.find(
    (p) =>
      p.serialId.toUpperCase() === normalized ||
      p.diagnostic.unitSerial.toUpperCase().includes(normalized)
  );

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-[#CBD5E1] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-[#15803D]">
          <ShieldCheck className="h-6 w-6" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wide">
            Part 3.3 Authenticity Verification Portal
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold text-[#111827] sm:text-3xl">
          {lang === 'en'
            ? 'Verify a Used Laptop Serial Passport'
            : 'Tra cứu Chứng thực Kiểm định theo Mã Serial'}
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          {lang === 'en'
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
              placeholder="TDT-T14G2-001"
              className="w-full bg-transparent font-mono text-sm text-[#111827] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-xs font-semibold text-[#111827] hover:bg-[#F8FAFC]"
          >
            <Printer className="h-4 w-4" />
            <span>{lang === 'en' ? 'Print Certificate' : 'In chứng nhận'}</span>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[#64748B]">Quick samples:</span>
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

      {matched ? (
        <section className="mt-6 rounded-2xl border-2 border-[#15803D] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded bg-[#DCFCE7] px-2.5 py-1 font-mono text-xs font-bold text-[#166534]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                AUTHENTICITY & INTEGRITY VERIFIED
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#111827]">{matched.name}</h2>
              <p className="font-mono text-xs text-[#475569]">{matched.diagnostic.unitSerial}</p>
            </div>
            <Link
              to={`/product/${matched.id}`}
              className="rounded-lg bg-[#111827] px-4 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#15803D]"
            >
              View Product Page
            </Link>
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ['OEM Origin Check', matched.diagnostic.oemOrigin],
              ['Bench Inspection Date', matched.diagnostic.inspectedDate],
              ['Assigned Bench Technician', matched.diagnostic.technician],
              ['Battery Design vs Full Charge', `${matched.diagnostic.batteryHealth} (${matched.diagnostic.batteryCycles} cycles)`],
              ['NVMe SSD SMART Health', matched.diagnostic.ssdHealth],
              ['30-Min Thermal Stress Test', matched.diagnostic.thermalPeak],
              ['Motherboard Rework Inspection', matched.diagnostic.motherboardSeal],
              ['BIOS / Computrace / MDM', matched.diagnostic.biosStatus],
              ['Display & Pixel Inspection', matched.diagnostic.screenAudit],
              ['Previous Data Sanitization', matched.diagnostic.dataWipe],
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
                No Diagnostic Passport Found for "{query}"
              </h2>
              <p className="mt-1 text-sm text-[#78350F]">
                Double-check the serial printed on your chassis hinge sticker, or select one of the active inventory serials above.
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
