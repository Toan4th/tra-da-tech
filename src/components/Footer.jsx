import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { lang } = useStore();

  return (
    <footer className="mt-20 border-t border-[#E2E8F0] bg-[#0F172A] text-[#CBD5E1]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
            <span className="text-base font-bold">Trà Đá Tech</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            {lang === 'en'
              ? 'Real specs. Fair prices. Zero fluff. Certified enterprise refurbished laptops tested in Hanoi for Vietnamese students and builders.'
              : 'Máy thật. Giá thật. Không màu mè. Laptop doanh nhân refurbished kiểm định 30 bước tại Hà Nội cho sinh viên và kỹ sư trẻ.'}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">
            {lang === 'en' ? 'Storefront' : 'Cửa hàng'}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">{lang === 'en' ? 'Verified Catalog' : 'Danh mục máy'}</Link></li>
            <li><Link to="/verify" className="hover:text-white">{lang === 'en' ? '30-Point Serial Lookup' : 'Tra cứu Serial 30 điểm'}</Link></li>
            <li><Link to="/blog" className="hover:text-white">{lang === 'en' ? 'Lab Notes & Benchmarks' : 'Bài viết kỹ thuật'}</Link></li>
            <li><Link to="/checkout" className="hover:text-white">{lang === 'en' ? 'Checkout & VietQR' : 'Thanh toán & VietQR'}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">
            {lang === 'en' ? 'Policies & Trust' : 'Chính sách & Bảo mật'}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/policies" className="hover:text-white">{lang === 'en' ? 'Privacy Policy (VN PDPL 2026)' : 'Chính sách Bảo mật (PDPL 2026)'}</Link></li>
            <li><Link to="/policies" className="hover:text-white">{lang === 'en' ? '14-Day Trial & Dispute Policy' : 'Đổi trả 14 ngày & Tranh chấp'}</Link></li>
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61597194151187"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <span>Facebook Community Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">
            {lang === 'en' ? 'Operations & Back-End' : 'Quản trị hệ thống'}
          </h3>
          <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
            INE3060 Group 1 E-Commerce Venture (VNU-IS).
          </p>
          <Link
            to="/admin"
            className="mt-3 inline-flex items-center gap-2 rounded-md border border-[#334155] bg-[#1E293B] px-3 py-2 font-mono text-xs text-[#22C55E] hover:border-[#22C55E]"
          >
            Open Admin Back-End (/admin)
          </Link>
        </div>
      </div>

      <div className="border-t border-[#1E293B] py-4 text-center font-mono text-xs text-[#64748B]">
        Trà Đá Tech · Hanoi, Vietnam · TLS 1.3 Tokenized Checkout · 12-Month 1-to-1 Hardware Warranty
      </div>
    </footer>
  );
}
