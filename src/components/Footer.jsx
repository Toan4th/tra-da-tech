import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const IMAGE_CREDITS = [
  {
    sku: 'ThinkPad T14 Gen 2 (thinkpad_t14_g2.jpg)',
    title: 'ThinkPad T14.jpg',
    author: 'Edvard10',
    license: 'CC0 1.0',
    url: 'https://commons.wikimedia.org/wiki/File:ThinkPad_T14.jpg',
  },
  {
    sku: 'Dell Latitude 7420 Carbon (dell_latitude_7420.jpg)',
    title: 'Dell Latitude 7490 running Ubuntu Cinnamon 23.10.jpg',
    author: 'Ahunt',
    license: 'CC0 1.0',
    url: 'https://commons.wikimedia.org/wiki/File:Dell_Latitude_7490_running_Ubuntu_Cinnamon_23.10.jpg',
  },
  {
    sku: 'HP EliteBook 840 G8 (hp_elitebook_840_g8.jpg)',
    title: 'HP EliteBook 840 G8.png',
    author: 'Infinatious',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:HP_EliteBook_840_G8.png',
  },
  {
    sku: 'Apple MacBook Air M1 (macbook_air_m1.jpg)',
    title: 'MacBook Air M1.png',
    author: 'Padgriffin',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:MacBook_Air_M1.png',
  },
  {
    sku: 'ThinkPad X1 Carbon Gen 8 (thinkpad_x1_carbon_g8.jpg)',
    title: 'ThinkPad X1 Carbon gen7 (0).jpg',
    author: 'IAEA Imagebank',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:ThinkPad_X1_Carbon_gen7_(0).jpg',
  },
  {
    sku: 'Lab Notes Hardware Bench (diagnostic_bench.jpg)',
    title: 'Disassembled Lenovo ThinkPad X220 motherboard without keyboard bezel.jpg',
    author: 'Siarhei Besarab',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Disassembled_Lenovo_ThinkPad_X220_motherboard_without_keyboard_bezel.jpg',
  },
  {
    sku: 'Lab Notes Thermal Assembly (cooling_heatsink.jpg)',
    title: 'ThinkPad X220 CPU cooling system (fan and heatsink assembly).jpg',
    author: 'Siarhei Besarab',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:ThinkPad_X220_CPU_cooling_system_(fan_and_heatsink_assembly).jpg',
  },
];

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
                <span>{lang === 'en' ? 'Facebook Community Page' : 'Fanpage Cộng đồng Facebook'}</span>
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
            {lang === 'en' ? 'Open Admin Back-End (/admin)' : 'Mở Trang Quản trị (/admin)'}
          </Link>
        </div>
      </div>

      {/* Image Credits / Attribution (Wikimedia Commons CC) */}
      <div className="border-t border-[#1E293B] bg-[#0B1120]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">
            {lang === 'en'
              ? 'Image Credits & Attribution (Wikimedia Commons CC0 / CC BY / CC BY-SA)'
              : 'Nguồn Ảnh & Ghi Công Bản Quyền (Wikimedia Commons CC0 / CC BY / CC BY-SA)'}
          </h3>
          <div className="mt-3 grid gap-2 text-[11px] leading-relaxed text-[#94A3B8] sm:grid-cols-2 lg:grid-cols-3">
            {IMAGE_CREDITS.map((credit) => (
              <div key={credit.sku} className="rounded border border-[#1E293B] bg-[#0F172A]/60 px-2.5 py-2">
                <div className="font-semibold text-[#CBD5E1]">{credit.sku}</div>
                <div className="mt-0.5">
                  <a
                    href={credit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#4ADE80] underline decoration-[#166534] hover:text-white"
                  >
                    {credit.title}
                  </a>{' '}
                  by {credit.author} ({credit.license}, Wikimedia Commons)
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-[#64748B]">
            {lang === 'en'
              ? 'Editorial campaign lifestyle illustration (fb_campaign_hero.jpg) generated with Google Imagen for student campaign preview.'
              : 'Ảnh minh họa phong cách sống chiến dịch (fb_campaign_hero.jpg) được tạo hỗ trợ bằng Google Imagen cho minh họa truyền thông sinh viên.'}
          </p>
        </div>
      </div>

      <div className="border-t border-[#1E293B] py-4 text-center font-mono text-xs text-[#64748B]">
        Trà Đá Tech · Hanoi, Vietnam · TLS 1.3 Tokenized Checkout · 12-Month 1-to-1 Hardware Warranty
      </div>
    </footer>
  );
}
