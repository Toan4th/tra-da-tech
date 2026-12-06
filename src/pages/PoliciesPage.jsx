import React from 'react';
import { Shield, RotateCcw, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function PoliciesPage() {
  const { lang } = useStore();
  const isEn = lang === 'en';

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#E2E8F0] pb-5">
        <span className="font-mono text-xs font-semibold text-[#15803D]">
          {isEn
            ? 'PART 3.3 INFORMATION POLICY SET · CH. 8 TABLE 8.2 & VIETNAM PDPL 2026'
            : 'MỤC 3.3 BỘ CHÍNH SÁCH THÔNG TIN · CHƯƠNG 8 BẢNG 8.2 & LUẬT BVDLCN VIỆT NAM 2026'}
        </span>
        <h1 className="mt-2 text-3xl font-bold text-[#111827]">
          {isEn
            ? 'Privacy, Security & Returns Policy'
            : 'Chính sách Bảo mật, Đổi trả & Giải quyết Tranh chấp'}
        </h1>
      </div>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#15803D]">
            <Shield className="h-5 w-5" />
            <h2 className="text-lg font-bold text-[#111827]">
              {isEn
                ? '1. Privacy & Personal Data Protection Policy (FTC Table 8.2 & VN PDPL 2026)'
                : '1. Chính sách Quyền riêng tư & Bảo vệ Dữ liệu Cá nhân (Bảng 8.2 FTC & PDPL 2026)'}
            </h2>
          </div>

          {isEn ? (
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
              <li>
                <strong>Notice & Purpose Limitation:</strong> Trà Đá Tech collects only essential order data (name, phone number, delivery address, and online national ID (CCCD) identity verification when applying for 0% Fundiin 3-installment BNPL) strictly for hardware fulfillment, warranty registration, and statutory e-invoicing under Vietnam's Law on Personal Data Protection No. 91/2025/QH15 (effective Jan 1, 2026) and Decree 356/2025/ND-CP.
              </li>
              <li>
                <strong>Zero Payment Credential Storage:</strong> All VietQR, MoMo, VNPay, and BNPL authorizations run through tokenized bank/wallet rails; raw card numbers, PINs, and OTPs never touch Trà Đá Tech servers.
              </li>
              <li>
                <strong>Explicit Opt-In Consent, Access & Deletion:</strong> Explicit opt-in consent is required before sending promotional messages (marketing consent checkboxes remain unchecked by default at checkout). Buyers may request data access, export, or deletion under our voluntary 72-hour internal SLA (faster than the 2-working-day acknowledgment and 10/20-day fulfillment ceilings under Decree 356/2025/ND-CP), alongside mandatory 72-hour breach reporting to competent authorities, via <span className="font-mono text-xs">privacy@tradatech.vn</span>.
              </li>
              <li>
                <strong>Inbound Hardware Sanitization:</strong> Every corporate lease-return SSD undergoes cryptographic multi-pass secure storage erasure prior to fresh OS installation so zero prior owner files persist.
              </li>
            </ul>
          ) : (
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
              <li>
                <strong>Thông báo & Giới hạn Mục đích:</strong> Trà Đá Tech chỉ thu thập dữ liệu đơn hàng tối thiểu cần thiết (họ tên, số điện thoại, địa chỉ giao nhận, và xác minh danh tính trực tuyến bằng CCCD khi đăng ký trả góp 0% 3 kỳ Fundiin) phục vụ giao nhận, kích hoạt bảo hành và xuất hóa đơn điện tử theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (hiệu lực 01/01/2026) và Nghị định 356/2025/NĐ-CP.
              </li>
              <li>
                <strong>Không lưu trữ Thông tin Thanh toán:</strong> Mọi giao dịch VietQR, MoMo, VNPay và trả góp BNPL đi qua cổng mã hóa token của ngân hàng/ví đối tác; số thẻ gốc, mã PIN và mã OTP không bao giờ lưu trên máy chủ Trà Đá Tech.
              </li>
              <li>
                <strong>Đồng thuận Chủ động (Opt-In), Truy cập & Xóa Dữ liệu:</strong> Mọi tin nhắn khuyến mãi chỉ được gửi khi khách hàng chủ động tích chọn đồng thuận rõ ràng (explicit opt-in; ô đăng ký nhận tin khuyến mãi mặc định không tích sẵn tại bước thanh toán). Khách hàng có thể yêu cầu tra cứu, trích xuất hoặc xóa dữ liệu theo cam kết nội bộ tự nguyện 72 giờ (nhanh hơn trần xác nhận trong 2 ngày làm việc và trần hoàn tất 10/20 ngày theo Nghị định 356/2025/NĐ-CP), song song với nghĩa vụ thông báo sự cố dữ liệu trong 72 giờ tới cơ quan có thẩm quyền, qua <span className="font-mono text-xs">privacy@tradatech.vn</span>.
              </li>
              <li>
                <strong>Xóa Sạch Dữ liệu Ổ cứng Đầu vào:</strong> Mọi ổ cứng SSD nhập từ lô thanh lý doanh nghiệp đều trải qua quy trình xóa dữ liệu bảo mật nhiều lớp bằng mã hóa trước khi cài mới hệ điều hành, bảo đảm không còn tồn lưu tệp tin của chủ cũ.
              </li>
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <div className="flex items-center gap-2.5 text-[#15803D]">
            <RotateCcw className="h-5 w-5" />
            <h2 className="text-lg font-bold text-[#111827]">
              {isEn
                ? '2. Returns, 14-Day Trial, Warranty & Dispute Resolution Policy'
                : '2. Chính sách Đồng kiểm, Dùng thử 14 Ngày, Bảo hành & Giải quyết Tranh chấp'}
            </h2>
          </div>

          {isEn ? (
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
              <li>
                <strong>15-Minute Open-Box Inspection (Đồng kiểm):</strong> Customers may unbox, verify the hinge serial seal against <span className="font-mono text-xs">/#/verify</span>, check battery/SSD metrics, and refuse delivery at zero cost if any spec deviates.
              </li>
              <li>
                <strong>14-Day No-Questions Trial Return:</strong> Within 14 calendar days of delivery, buyers may return any machine (intact seal, no liquid/impact damage) for a 100% refund via VietQR within 24 business hours.
              </li>
              <li>
                <strong>12-Month 1-to-1 Hardware Warranty:</strong> Covers motherboard, CPU, RAM, NVMe SSD, display panel, and cooling fan. If a covered fault occurs, Trà Đá Tech provides a loaner unit or full swap within 48 hours.
              </li>
              <li>
                <strong>Dispute Resolution Escalation:</strong> Any disagreement on hardware condition is arbitrated transparently against timestamped pre-shipment Serial Passport logs within 3 business days, with escalation rights under Vietnam's Consumer Protection Law.
              </li>
            </ul>
          ) : (
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#334155]">
              <li>
                <strong>15 Phút Đồng kiểm khi Nhận hàng:</strong> Khách hàng được mở hộp kiểm tra tem niêm phong bản lề, đối chiếu mã Serial trên <span className="font-mono text-xs">/#/verify</span>, kiểm tra pin/SSD và từ chối nhận hàng hoàn toàn miễn phí nếu thông số sai lệch.
              </li>
              <li>
                <strong>Dùng thử 14 Ngày Đổi trả Miễn phí:</strong> Trong vòng 14 ngày kể từ khi nhận máy (nguyên tem, không rơi vỡ/vào nước), khách hàng được trả máy hoàn tiền 100% qua VietQR trong 24 giờ làm việc.
              </li>
              <li>
                <strong>Bảo hành Phần cứng 1 Đổi 1 trong 12 Tháng:</strong> Áp dụng cho mainboard, CPU, RAM, ổ cứng NVMe SSD, màn hình và quạt tản nhiệt. Nếu phát sinh lỗi phần cứng thuộc diện bảo hành, Trà Đá Tech cấp máy mượn hoặc đổi máy tương đương trong 48 giờ.
              </li>
              <li>
                <strong>Quy trình Giải quyết Tranh chấp:</strong> Mọi khiếu nại về tình trạng máy được đối chiếu công khai với nhật ký Hộ chiếu Serial có dấu thời gian trước khi giao trong vòng 3 ngày làm việc, bảo đảm quyền khiếu nại theo Luật Bảo vệ quyền lợi người tiêu dùng Việt Nam.
              </li>
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-xs text-[#475569]">
          <div className="flex items-center gap-2 font-semibold text-[#111827]">
            <Lock className="h-4 w-4 text-[#15803D]" />
            <span>
              {isEn
                ? 'Technical Safeguards Summary (Ch. 5 Fig 5.9)'
                : 'Tóm tắt Biện pháp Bảo vệ Kỹ thuật (Chương 5, Hình 5.9)'}
            </span>
          </div>
          <p className="mt-1.5 leading-relaxed">
            {isEn
              ? 'Transport encrypted via TLS 1.3 (HTTPS), Access Controls & Authorization Policies (Ch. 5, Fig 5.9; target production architecture includes 2FA) on Back-End Administration, immutable serial-to-invoice audit trail, and automated daily backups.'
              : 'Mã hóa đường truyền TLS 1.3 (HTTPS), Kiểm soát Truy cập & Chính sách Phân quyền (Chương 5, Hình 5.9; kiến trúc triển khai thương mại mục tiêu tích hợp xác thực 2 lớp 2FA) cho trang quản trị Back-End, nhật ký đối chiếu Serial-Hóa đơn bất biến và sao lưu tự động hằng ngày.'}
          </p>
        </section>
      </div>
    </main>
  );
}
