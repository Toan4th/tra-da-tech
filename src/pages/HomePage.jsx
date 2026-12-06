import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShieldCheck, CheckCircle2, Cpu, HardDrive, Battery, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatVnd } from '../data/storeData';

export default function HomePage() {
  const { lang, products, posts } = useStore();
  const [brandFilter, setBrandFilter] = useState('All');
  const [serialInput, setSerialInput] = useState('TDT-T14G2-001');
  const navigate = useNavigate();

  const heroUnit = products[0];
  const brands = ['All', 'Lenovo', 'Dell', 'HP', 'Apple'];
  const filteredProducts =
    brandFilter === 'All'
      ? products
      : products.filter((p) => p.brand === brandFilter);

  const handleSerialSubmit = (e) => {
    e.preventDefault();
    const cleaned = serialInput.trim();
    navigate(cleaned ? `/verify?serial=${encodeURIComponent(cleaned)}` : '/verify');
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Split Hero: Headline + Serial Lookup | Featured Verified Unit */}
      <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#BBF7D0] bg-[#DCFCE7] px-3 py-1 font-mono text-xs font-medium text-[#166534]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {lang === 'en'
                ? 'Hanoi Bench Verified · 30-Point Hardware Audit'
                : 'Kiểm định tại Hà Nội · Quy trình 30 bước phần cứng'}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl sm:leading-[1.12]">
            {lang === 'en' ? (
              <>
                Real specs. Fair prices.{' '}
                <span className="text-[#15803D]">Zero fluff.</span>
              </>
            ) : (
              <>
                Máy thật. Giá thật.{' '}
                <span className="text-[#15803D]">Không màu mè.</span>
              </>
            )}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
            {lang === 'en'
              ? 'Refurbished ThinkPad, Dell Latitude, HP EliteBook, and MacBook Air M1 laptops imported from corporate leases. Every machine carries a public serial diagnostic report before you pay.'
              : 'Laptop doanh nhân thanh lý từ dự án (ThinkPad, Latitude, EliteBook, MacBook Air M1). Mỗi chiếc đều công khai báo cáo kiểm định 30 điểm theo Serial trước khi bạn đặt mua.'}
          </p>

          {/* Live Serial Lookup */}
          <form
            onSubmit={handleSerialSubmit}
            className="mt-6 flex flex-col gap-2.5 rounded-xl border border-[#CBD5E1] bg-white p-3 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2 px-2">
              <Search className="h-4 w-4 text-[#64748B]" />
              <input
                type="text"
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Enter Serial ID (e.g. TDT-T14G2-001)'
                    : 'Nhập mã Serial (VD: TDT-T14G2-001)'
                }
                className="w-full bg-transparent font-mono text-sm text-[#111827] outline-none placeholder:text-[#94A3B8]"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              {lang === 'en' ? 'Verify Serial Passport' : 'Tra cứu Hộ chiếu Máy'}
            </button>
          </form>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E2E8F0] pt-5 text-xs text-[#475569] sm:text-sm">
            <div>
              <div className="font-mono font-semibold text-[#111827]">14 Days</div>
              <div>{lang === 'en' ? 'No-questions return' : 'Đổi trả miễn phí'}</div>
            </div>
            <div>
              <div className="font-mono font-semibold text-[#111827]">12 Months</div>
              <div>{lang === 'en' ? '1-to-1 hardware swap' : 'Bảo hành 1 đổi 1'}</div>
            </div>
            <div>
              <div className="font-mono font-semibold text-[#111827]">15-Min Check</div>
              <div>{lang === 'en' ? 'Open-box COD inspect' : 'Đồng kiểm khi giao'}</div>
            </div>
          </div>
        </div>

        {/* Featured Unit Diagnostic Card */}
        {heroUnit && (
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5">
                <span className="font-mono text-xs font-semibold text-[#15803D]">
                  HERO UNIT · {heroUnit.serialId}
                </span>
                <span className="rounded bg-[#DCFCE7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#166534]">
                  Grade A+ (99%)
                </span>
              </div>
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F5F9]">
                <img
                  src={heroUnit.image}
                  alt={heroUnit.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#111827]">{heroUnit.name}</h2>
                    <p className="mt-1 text-xs text-[#475569]">{heroUnit.cpu}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-lg font-bold text-[#15803D]">
                      {formatVnd(heroUnit.basePrice)}
                    </div>
                    <div className="font-mono text-[11px] text-[#94A3B8] line-through">
                      {formatVnd(heroUnit.marketNewPrice)}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 font-mono text-[11px] text-[#334155]">
                  <div>
                    <div className="text-[#64748B]">BATTERY</div>
                    <div className="font-semibold text-[#111827]">94.2% (87 cyc)</div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">SSD SMART</div>
                    <div className="font-semibold text-[#111827]">98% NVMe</div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">THERMALS</div>
                    <div className="font-semibold text-[#111827]">74°C Max</div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/product/${heroUnit.id}`}
                    className="flex-1 rounded-lg bg-[#111827] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1E293B]"
                  >
                    {lang === 'en' ? 'Inspect Specs & Buy' : 'Xem cấu hình & Mua'}
                  </Link>
                  <Link
                    to={`/verify?serial=${heroUnit.serialId}`}
                    className="rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-medium text-[#111827] hover:border-[#15803D]"
                  >
                    {lang === 'en' ? 'Passport' : 'Kiểm định'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Catalog Section */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#111827]">
              {lang === 'en' ? 'Verified Refurbished Inventory' : 'Kho máy đã kiểm định'}
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              {lang === 'en'
                ? 'Every unit ships with Secure Drive Erasure, thermal servicing (Arctic MX-4 on fan-cooled chassis), and transparent telemetry.'
                : '100% máy đã qua Xóa Dữ Liệu Bảo Mật, bảo dưỡng tản nhiệt (Arctic MX-4 cho máy có quạt) và kèm báo cáo thông số thật.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {brands.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandFilter(b)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  brandFilter === b
                    ? 'bg-[#111827] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1] hover:text-[#111827]'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((p) => (
            <article
              key={p.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#CBD5E1]"
            >
              <Link to={`/product/${p.id}`} className="block aspect-[4/3] overflow-hidden bg-[#F8FAFC] p-2">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#15803D]">{p.serialId}</span>
                  <span className="text-[#64748B]">
                    {p.stock > 0
                      ? `${p.stock} ${lang === 'en' ? 'in stock' : 'sẵn hàng'}`
                      : lang === 'en' ? 'Out of stock' : 'Hết hàng'}
                  </span>
                </div>

                <Link to={`/product/${p.id}`} className="mt-2 text-lg font-bold text-[#111827] hover:text-[#15803D]">
                  {p.name}
                </Link>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {lang === 'en' ? p.taglineEn : p.taglineVi}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-3 font-mono text-xs text-[#334155]">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                    <span className="truncate">{p.cpu}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HardDrive className="h-3.5 w-3.5 shrink-0 text-[#64748B]" />
                    <span>{p.ramOptions[0]} · {p.ssdOptions[0]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Battery className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    <span>Bat: {p.diagnostic.batteryHealth.split(' ')[0]} · SSD: {p.diagnostic.ssdHealth.split(' ')[0]}</span>
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-[#E2E8F0] pt-4">
                  <div>
                    <div className="font-mono text-lg font-bold text-[#111827]">
                      {formatVnd(p.basePrice)}
                    </div>
                    <div className="font-mono text-[11px] text-[#64748B]">
                      {lang === 'en' ? 'Fundiin 0% 3x:' : 'Fundiin 0% 3 kỳ:'}{' '}
                      {formatVnd(Math.round(p.basePrice / 3))}/{lang === 'en' ? 'mo' : 'tháng'}
                    </div>
                  </div>
                  <Link
                    to={`/product/${p.id}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                  >
                    <span>{lang === 'en' ? 'Inspect' : 'Chi tiết'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lab Notes Preview */}
      <section className="mt-16 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">
              {lang === 'en' ? 'Latest from Our Diagnostic Bench (5 Technical Guides)' : 'Góc Kỹ thuật & Kiểm định (5 Bài viết)'}
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              {lang === 'en'
                ? 'Practical buyer guides to verify motherboards, SSD wear, and Apple MDM locks.'
                : 'Hướng dẫn thực tế giúp sinh viên tự kiểm tra mainboard, độ chai SSD và khóa MDM.'}
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#111827] hover:border-[#15803D]"
          >
            <span>{lang === 'en' ? 'Read All 5 Posts' : 'Đọc cả 5 bài viết'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              to={`/blog?post=${post.id}`}
              className="group rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#15803D]"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[#64748B]">
                <span className="text-[#15803D]">{lang === 'en' ? post.categoryEn : post.categoryVi}</span>
                <span>{post.date}</span>
              </div>
              <h3 className="mt-2 line-clamp-2 text-sm font-bold text-[#111827] group-hover:text-[#15803D]">
                {lang === 'en' ? post.titleEn : post.titleVi}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs text-[#475569]">
                {lang === 'en' ? post.excerptEn : post.excerptVi}
              </p>
              <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-[#64748B]">
                <span>{post.views} views</span>
                <span>{post.likes} likes</span>
                <span className="inline-flex items-center gap-1 text-[#15803D]">
                  <CheckCircle2 className="h-3 w-3" /> Verified Guide
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
