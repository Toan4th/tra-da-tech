import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, ShieldCheck, Menu, X, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { lang, setLang, cart } = useStore();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', labelEn: 'Laptops', labelVi: 'Kho máy' },
    { to: '/verify', labelEn: 'Verify Serial', labelVi: 'Tra cứu Serial' },
    { to: '/blog', labelEn: 'Lab Notes (5)', labelVi: 'Góc kỹ thuật (5)' },
    { to: '/policies', labelEn: 'Policies', labelVi: 'Chính sách' },
  ];

  const isActive = (to) => location.pathname === to;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-[#111827] text-white">
            <ShieldCheck className="h-5 w-5 text-[#22C55E]" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-[#111827]">
              Trà Đá <span className="text-[#15803D]">Tech</span>
            </div>
            <div className="font-mono text-[10px] text-[#475569]">
              {lang === 'en' ? 'Real specs. Fair prices.' : 'Máy thật. Giá thật.'}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-sm font-medium transition-colors ${
                isActive(item.to)
                  ? 'text-[#15803D]'
                  : 'text-[#475569] hover:text-[#111827]'
              }`}
            >
              {lang === 'en' ? item.labelEn : item.labelVi}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'vi' : 'en')}
            className="rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 font-mono text-xs font-medium text-[#111827] hover:border-[#15803D]"
            title="Switch EN / VI"
          >
            {lang === 'en' ? 'EN | vi' : 'en | VI'}
          </button>

          <Link
            to="/admin"
            className="hidden items-center gap-1.5 rounded-md border border-[#CBD5E1] px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:border-[#111827] hover:text-[#111827] sm:inline-flex"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>

          <Link
            to="/checkout"
            className="inline-flex items-center gap-2 rounded-md bg-[#111827] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{lang === 'en' ? 'Bag' : 'Giỏ'}</span>
            <span className="rounded bg-[#15803D] px-1.5 py-0.5 font-mono text-[11px]">
              {cart.length}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-md border border-[#E2E8F0] p-1.5 text-[#475569] md:hidden"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-[#111827] hover:bg-[#F8FAFC]"
              >
                {lang === 'en' ? item.labelEn : item.labelVi}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm font-medium text-[#15803D] hover:bg-[#F8FAFC]"
            >
              Admin Back-End (/admin)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
