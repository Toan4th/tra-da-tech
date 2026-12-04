import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowLeft, ShoppingBag, Cpu, Monitor, Weight, Plug } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVnd } from '../data/storeData';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang, products, addToCart } = useStore();
  const product = products.find((p) => p.id === id) || products[0];

  const [grade, setGrade] = useState('A+');
  const [ram, setRam] = useState(product.ramOptions[0]);
  const [ssd, setSsd] = useState(product.ssdOptions[0]);
  const [addedBanner, setAddedBanner] = useState(false);

  const ramExtra = ram !== product.ramOptions[0] ? 700000 : 0;
  const ssdExtra = ssd !== product.ssdOptions[0] ? 600000 : 0;
  const gradeDiscount = product.grades[grade]?.discount || 0;
  const finalPrice = product.basePrice - gradeDiscount + ramExtra + ssdExtra;

  const handleAdd = (goToCheckout = false) => {
    addToCart({
      productId: product.id,
      name: product.name,
      serialId: product.serialId,
      grade,
      config: `${ram} / ${ssd}`,
      price: finalPrice,
      image: product.image,
    });
    if (goToCheckout) {
      navigate('/checkout');
    } else {
      setAddedBanner(true);
      setTimeout(() => setAddedBanner(false), 3000);
    }
  };

  const diagRows = [
    ['Unit / Bench Serial', product.diagnostic.unitSerial],
    ['Enterprise Origin', product.diagnostic.oemOrigin],
    ['Inspection Date & Tech', `${product.diagnostic.inspectedDate} · ${product.diagnostic.technician}`],
    ['Battery Health & Cycles', `${product.diagnostic.batteryHealth} (${product.diagnostic.batteryCycles} cycles)`],
    ['NVMe SSD SMART Audit', product.diagnostic.ssdHealth],
    ['Thermal Stress & Paste', product.diagnostic.thermalPeak],
    ['Motherboard PCB Seal', product.diagnostic.motherboardSeal],
    ['BIOS / MDM / Lock Status', product.diagnostic.biosStatus],
    ['Display & Pixel Audit', product.diagnostic.screenAudit],
    ['Data Sanitization', product.diagnostic.dataWipe],
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#111827]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{lang === 'en' ? 'Back to Catalog' : 'Quay lại Kho máy'}</span>
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-12">
        {/* Left: Product Photo + Core Hardware Specs */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                <Cpu className="h-4 w-4 text-[#15803D]" /> Processor & GPU
              </div>
              <p className="mt-1.5 text-xs text-[#475569]">{product.cpu}</p>
              <p className="text-xs text-[#64748B]">{product.gpu}</p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                <Monitor className="h-4 w-4 text-[#15803D]" /> Display
              </div>
              <p className="mt-1.5 text-xs text-[#475569]">{product.display}</p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                <Weight className="h-4 w-4 text-[#15803D]" /> Weight
              </div>
              <p className="mt-1.5 font-mono text-xs text-[#475569]">{product.weight}</p>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                <Plug className="h-4 w-4 text-[#15803D]" /> I/O Ports
              </div>
              <p className="mt-1.5 text-xs text-[#475569]">{product.ports}</p>
            </div>
          </div>
        </div>

        {/* Right: Configurator + Pricing + Checkout CTA */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-[#15803D]">{product.brand} · {product.serialId}</span>
              <span className="text-[#475569]">{product.stock} {lang === 'en' ? 'units ready' : 'máy sẵn kho'}</span>
            </div>

            <h1 className="mt-2 text-2xl font-bold text-[#111827] sm:text-3xl">{product.name}</h1>
            <p className="mt-2 text-sm text-[#475569]">
              {lang === 'en' ? product.taglineEn : product.taglineVi}
            </p>

            <div className="mt-5 flex items-baseline gap-3 border-y border-[#E2E8F0] py-4">
              <span className="font-mono text-3xl font-bold text-[#15803D]">
                {formatVnd(finalPrice)}
              </span>
              <span className="font-mono text-sm text-[#94A3B8] line-through">
                {formatVnd(product.marketNewPrice)}
              </span>
              <span className="rounded bg-[#DCFCE7] px-2 py-0.5 font-mono text-xs font-semibold text-[#166534]">
                Save {Math.round(((product.marketNewPrice - finalPrice) / product.marketNewPrice) * 100)}%
              </span>
            </div>

            {/* Grade Selector */}
            <div className="mt-5">
              <label className="text-xs font-semibold text-[#111827]">
                {lang === 'en' ? '1. Cosmetic & Battery Grade' : '1. Phân hạng ngoại hình & pin'}
              </label>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {Object.entries(product.grades).map(([gKey, gObj]) => (
                  <button
                    key={gKey}
                    type="button"
                    onClick={() => setGrade(gKey)}
                    className={`rounded-lg border p-2.5 text-left transition-colors ${
                      grade === gKey
                        ? 'border-[#15803D] bg-[#DCFCE7]/50 text-[#111827]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">{gKey}</div>
                    <div className="mt-0.5 text-[11px]">{gObj.label.replace(`Grade ${gKey} `, '')}</div>
                    <div className="mt-1 font-mono text-[11px] text-[#15803D]">
                      {gObj.discount === 0 ? 'Base' : `-${formatVnd(gObj.discount)}`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* RAM & SSD Selectors */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#111827]">2. Memory (RAM)</label>
                <div className="mt-1.5 flex flex-col gap-1.5">
                  {product.ramOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setRam(opt)}
                      className={`rounded-lg border px-3 py-2 text-left font-mono text-xs ${
                        ram === opt
                          ? 'border-[#111827] bg-[#111827] text-white'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
                      }`}
                    >
                      {opt} {opt !== product.ramOptions[0] ? '(+700k)' : ''}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#111827]">3. Storage (NVMe SSD)</label>
                <div className="mt-1.5 flex flex-col gap-1.5">
                  {product.ssdOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSsd(opt)}
                      className={`rounded-lg border px-3 py-2 text-left font-mono text-xs ${
                        ssd === opt
                          ? 'border-[#111827] bg-[#111827] text-white'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
                      }`}
                    >
                      {opt} {opt !== product.ssdOptions[0] ? '(+600k)' : ''}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-xs text-[#334155]">
              0% BNPL Student Plan: <strong className="text-[#111827]">{formatVnd(Math.round(finalPrice / 6))}/month × 6</strong> (Fundiin / Kredivo)
            </div>

            {addedBanner && (
              <div className="mt-4 rounded-lg border border-[#15803D] bg-[#DCFCE7] px-3.5 py-2 text-xs font-semibold text-[#166534]">
                Added to bag. Ready for checkout.
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="flex-1 rounded-lg bg-[#15803D] py-3 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                {lang === 'en' ? 'Buy Now & Choose Payment' : 'Mua ngay & Chọn thanh toán'}
              </button>
              <button
                type="button"
                onClick={() => handleAdd(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#111827] px-4 py-3 text-sm font-semibold text-[#111827] hover:bg-[#F8FAFC]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{lang === 'en' ? 'Add to Bag' : 'Thêm vào giỏ'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Embedded 30-Point Diagnostic Serial Passport */}
      <section className="mt-10 rounded-2xl border-2 border-[#15803D] bg-white p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-[#15803D]" />
            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                {lang === 'en'
                  ? '30-Point Hardware Diagnostic Serial Passport'
                  : 'Hộ chiếu Kiểm định Phần cứng 30 Điểm theo Serial'}
              </h2>
              <p className="font-mono text-xs text-[#475569]">
                Anti-fraud transparency log · Verifiable at /#/verify?serial={product.serialId}
              </p>
            </div>
          </div>
          <Link
            to={`/verify?serial=${product.serialId}`}
            className="rounded-lg bg-[#DCFCE7] px-3.5 py-2 font-mono text-xs font-semibold text-[#166534] hover:bg-[#BBF7D0]"
          >
            Open Public Verification Record
          </Link>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {diagRows.map(([label, val]) => (
            <div
              key={label}
              className="flex items-start justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3"
            >
              <div>
                <div className="text-xs font-semibold text-[#111827]">{label}</div>
                <div className="mt-0.5 font-mono text-xs text-[#475569]">{val}</div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-[#DCFCE7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#166534]">
                <CheckCircle2 className="h-3 w-3" /> PASS
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
