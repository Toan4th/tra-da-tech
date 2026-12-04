import React from 'react';
import { Shield, RotateCcw, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function PoliciesPage() {
  const { lang } = useStore();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#E2E8F0] pb-5">
        <span className="font-mono text-xs font-semibold text-[#15803D]">
          PART 3.3 INFORMATION POLICY SET · CH. 8 TABLE 8.2 & VIETNAM PDPL 2026
        </span>
        <h1 className="mt-2 text-3xl font-bold text-[#111827]">
          {lang === 'en'
            ? 'Privacy, Security & Returns Policy'
            : 'Chính sách Bảo mật, Đổi trả & Giải quyết Tranh chấp'}
        </h1>
      </div>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#15803D]">
            <Shield className="h-5 w-5" />
            <h2 className="text-lg font-bold text-[#111827]">
              1. Privacy & Personal Data Protection Policy (FTC Table 8.2 & VN PDPL 2026)
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
            <li><strong>Notice & Purpose Limitation:</strong> Trà Đá Tech collects only essential order data (name, phone number, delivery address, and eKYC token if applying for 0% Fundiin BNPL) strictly for hardware fulfillment, warranty registration, and statutory e-invoicing under Vietnam's Law on Personal Data Protection (effective Jan 1, 2026) and Decree 356/2025/ND-CP.</li>
            <li><strong>Zero Payment Credential Storage:</strong> All VietQR, MoMo, VNPay, and BNPL authorizations run through tokenized bank/wallet rails; raw card numbers, PINs, and OTPs never touch Trà Đá Tech servers.</li>
            <li><strong>Choice, Access & Deletion:</strong> Buyers may opt out of promotional messages at checkout and request data export or deletion within 72 hours via <span className="font-mono text-xs">privacy@tradatech.vn</span>.</li>
            <li><strong>Inbound Hardware Sanitization:</strong> Every corporate lease-return SSD undergoes NIST SP 800-88 Rev.1 cryptographic purge prior to OS re-imaging so zero prior owner files persist.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#15803D]">
            <RotateCcw className="h-5 w-5" />
            <h2 className="text-lg font-bold text-[#111827]">
              2. Returns, 14-Day Trial, Warranty & Dispute Resolution Policy
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
            <li><strong>15-Minute Open-Box Inspection (Đồng kiểm):</strong> Customers may unbox, verify the hinge serial seal against <span className="font-mono text-xs">/#/verify</span>, check battery/SSD metrics, and refuse delivery at zero cost if any spec deviates.</li>
            <li><strong>14-Day No-Questions Trial Return:</strong> Within 14 calendar days of delivery, buyers may return any machine (intact seal, no liquid/impact damage) for a 100% refund via VietQR within 24 business hours.</li>
            <li><strong>12-Month 1-to-1 Hardware Warranty:</strong> Covers motherboard, CPU, RAM, NVMe SSD, display panel, and cooling fan. If a covered fault occurs, Trà Đá Tech provides a loaner unit or full swap within 48 hours.</li>
            <li><strong>Dispute Resolution Escalation:</strong> Any disagreement on hardware condition is arbitrated transparently against timestamped pre-shipment Serial Passport logs within 3 business days, with escalation rights under Vietnam's Consumer Protection Law.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-xs text-[#475569]">
          <div className="flex items-center gap-2 font-semibold text-[#111827]">
            <Lock className="h-4 w-4 text-[#15803D]" /> Technical Safeguards Summary (Ch. 5 Fig 5.3 & Fig 5.9)
          </div>
          <p className="mt-1.5">
            Transport encrypted via TLS 1.3 (HTTPS), Role-Based Access Control (RBAC) + 2FA on Back-End Administration, immutable serial-to-invoice audit trail, and automated daily backups.
          </p>
        </section>
      </div>
    </main>
  );
}
