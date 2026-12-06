const BASE = import.meta.env.BASE_URL;

export const INITIAL_PRODUCTS = [
  {
    id: 'thinkpad-t14-g2',
    serialId: 'TDT-T14G2-001',
    brand: 'Lenovo',
    name: 'Lenovo ThinkPad T14 Gen 2',
    taglineEn: 'MIL-STD-810H business chassis, class-leading keyboard, zero-throttle cooling.',
    taglineVi: 'Khung hợp kim chuẩn quân đội MIL-STD-810H, bàn phím gõ sướng nhất phân khúc, tản nhiệt mát.',
    cpu: 'Intel Core i5-1145G7 vPro (4C/8T, up to 4.4GHz)',
    gpu: 'Intel Iris Xe Graphics',
    ramOptions: ['16GB DDR4-3200', '32GB DDR4-3200'],
    ssdOptions: ['256GB NVMe PCIe Gen3', '512GB NVMe PCIe Gen4'],
    ramUpgradeable: true,
    ssdUpgradeable: true,
    display: '14.0" FHD (1920x1080) IPS Anti-Glare, 400-nit Low Power',
    weight: '1.47 kg',
    ports: '2x Thunderbolt 4, 2x USB-A 3.2, HDMI 2.0, RJ-45 Ethernet, microSD',
    basePrice: 9490000,
    marketNewPrice: 23500000,
    stock: 7,
    featured: true,
    image: `${BASE}images/thinkpad_t14_g2.jpg`,
    grades: {
      'A+': { label: 'Grade A+ (99% Like New)', discount: 0, batteryMin: 90 },
      'A': { label: 'Grade A (95% Mint)', discount: 500000, batteryMin: 85 },
      'B': { label: 'Grade B (90% Workhorse)', discount: 1200000, batteryMin: 80 },
    },
    diagnostic: {
      unitSerial: 'PF-3K8X92 / TDT-T14G2-001',
      oemOrigin: 'US Corporate Lease Return (Lenovo Warranty Portal Verified)',
      inspectedDate: '2026-11-28',
      technician: 'Nguyen Minh Hiep (Lead Bench Tech)',
      batteryHealth: '94.2% (47.1 / 50.0 Wh)',
      batteryCycles: 87,
      ssdHealth: '98% Good (CrystalDiskInfo · 1,140 Power-On Hours)',
      thermalPeak: '74°C Peak under 30-min AIDA64 stress (Fresh Arctic MX-4)',
      motherboardSeal: 'Original Lenovo PCB · Zero solder/flux rework · Seal #TDT-9914',
      biosStatus: 'Clean · Computrace Disabled · No MDM / Corporate Lock',
      screenAudit: '0 dead pixels · 0 pressure spots · Uniform backlight',
      dataWipe: 'Cryptographic multi-pass secure storage erasure verified · Fresh OS install (Windows 11 Pro Digital License)',
    },
  },
  {
    id: 'dell-latitude-7420',
    serialId: 'TDT-L7420-004',
    brand: 'Dell',
    name: 'Dell Latitude 7420 Carbon',
    taglineEn: 'Woven carbon-fiber lid, whisper-quiet acoustics, all-day lecture battery.',
    taglineVi: 'Vỏ sợi carbon siêu nhẹ, quạt êm ru trong thư viện, pin trụ cả ngày học.',
    cpu: 'Intel Core i5-1145G7 (4C/8T, up to 4.4GHz)',
    gpu: 'Intel Iris Xe Graphics',
    ramOptions: ['16GB LPDDR4x-4266 (Onboard)'],
    ssdOptions: ['256GB NVMe PCIe', '512GB NVMe PCIe'],
    ramUpgradeable: false,
    ssdUpgradeable: true,
    display: '14.0" FHD (1920x1080) IPS Anti-Glare, 300-nit (300-400 nit series)',
    weight: '1.22 kg',
    ports: '2x Thunderbolt 4, 1x USB-A 3.2, HDMI 2.0, Audio Jack',
    basePrice: 9290000,
    marketNewPrice: 24900000,
    stock: 5,
    featured: false,
    image: `${BASE}images/dell_latitude_7420.jpg`,
    grades: {
      'A+': { label: 'Grade A+ (99% Like New)', discount: 0, batteryMin: 90 },
      'A': { label: 'Grade A (95% Mint)', discount: 500000, batteryMin: 85 },
      'B': { label: 'Grade B (90% Workhorse)', discount: 1100000, batteryMin: 80 },
    },
    diagnostic: {
      unitSerial: '8H4Q9F3 / TDT-L7420-004',
      oemOrigin: 'Singapore Enterprise Fleet (Dell Service Tag Verified)',
      inspectedDate: '2026-11-29',
      technician: 'Nguyen Minh Hiep (Lead Bench Tech)',
      batteryHealth: '91.2% (57.5 / 63.0 Wh)',
      batteryCycles: 96,
      ssdHealth: '97% Good (CrystalDiskInfo · 1,420 Power-On Hours)',
      thermalPeak: '76°C Peak under 30-min AIDA64 stress (Fresh Thermal Paste)',
      motherboardSeal: 'Original Dell PCB · Zero repair history · Seal #TDT-9921',
      biosStatus: 'Clean · Dell SafeBIOS Verified · Absolute Disabled',
      screenAudit: '0 dead pixels · Hinge tension 100% firm',
      dataWipe: 'Cryptographic multi-pass secure storage erasure verified · Fresh OS install',
    },
  },
  {
    id: 'hp-elitebook-840-g8',
    serialId: 'TDT-HP840-007',
    brand: 'HP',
    name: 'HP EliteBook 840 G8',
    taglineEn: 'CNC aluminum unibody, Bang & Olufsen audio, dual upgradeable RAM slots.',
    taglineVi: 'Vỏ nhôm CNC nguyên khối sang trọng, loa B&O rõ nét, 2 khe RAM dễ nâng cấp.',
    cpu: 'Intel Core i5-1135G7 (4C/8T, up to 4.2GHz)',
    gpu: 'Intel Iris Xe Graphics',
    ramOptions: ['16GB DDR4-3200', '32GB DDR4-3200'],
    ssdOptions: ['256GB NVMe PCIe', '512GB NVMe PCIe'],
    ramUpgradeable: true,
    ssdUpgradeable: true,
    display: '14.0" FHD (1920x1080) IPS 400-nit Anti-Glare',
    weight: '1.32 kg',
    ports: '2x Thunderbolt 4, 2x USB-A 3.1, HDMI 2.0, Audio Jack',
    basePrice: 9890000,
    marketNewPrice: 25400000,
    stock: 4,
    featured: false,
    image: `${BASE}images/hp_elitebook_840_g8.jpg`,
    grades: {
      'A+': { label: 'Grade A+ (99% Like New)', discount: 0, batteryMin: 90 },
      'A': { label: 'Grade A (95% Mint)', discount: 500000, batteryMin: 85 },
      'B': { label: 'Grade B (90% Workhorse)', discount: 1200000, batteryMin: 80 },
    },
    diagnostic: {
      unitSerial: '5CG1394K8L / TDT-HP840-007',
      oemOrigin: 'EU Corporate Refresh Batch (HP PartSurfer Verified)',
      inspectedDate: '2026-11-30',
      technician: 'Nguyen Thanh Truong Linh',
      batteryHealth: '91.0% (48.2 / 53.0 Wh)',
      batteryCycles: 94,
      ssdHealth: '99% Good (Kioxia NVMe · 890 Power-On Hours)',
      thermalPeak: '72°C Peak under 30-min AIDA64 stress (Fresh Thermal Paste)',
      motherboardSeal: 'Original HP PCB · Zero liquid/rework marks · Seal #TDT-9930',
      biosStatus: 'Clean · HP Sure Start Verified · No BIOS Password',
      screenAudit: '0 dead pixels · Aluminum deck scratch-free',
      dataWipe: 'Cryptographic multi-pass secure storage erasure verified · Fresh OS install',
    },
  },
  {
    id: 'macbook-air-m1',
    serialId: 'TDT-MBA-009',
    brand: 'Apple',
    name: 'Apple MacBook Air M1 (2020)',
    taglineEn: 'Fanless Apple Silicon efficiency, 14-hour real battery life, Retina P3 display.',
    taglineVi: 'Chip Apple Silicon M1 không tiếng quạt, pin thực tế 12-14 giờ, màn hình Retina P3.',
    cpu: 'Apple M1 8-Core CPU / 7-Core GPU',
    gpu: 'Apple M1 Integrated 16-Core Neural Engine',
    ramOptions: ['8GB Unified Memory (Factory-Soldered)'],
    ssdOptions: ['256GB Apple NVMe (Factory-Soldered)'],
    ramUpgradeable: false,
    ssdUpgradeable: false,
    solderedNoteEn: 'Factory-soldered Apple Silicon architecture: RAM and NVMe storage cannot be upgraded on our bench. Need a 16GB / 512GB unit? Contact our Hanoi team to reserve a separate factory-configured SKU.',
    solderedNoteVi: 'Kiến trúc Apple Silicon hàn cố định từ nhà máy: RAM hợp nhất và ổ cứng NVMe không nâng cấp linh kiện tại xưởng. Nếu cần bản 16GB / 512GB, vui lòng liên hệ đặt trước máy cấu hình xuất xưởng riêng.',
    display: '13.3" Retina IPS (2560x1600) 400-nit True Tone',
    weight: '1.29 kg',
    ports: '2x Thunderbolt 3 / USB 4, 3.5mm Headphone Jack',
    basePrice: 13490000,
    marketNewPrice: 22990000,
    stock: 3,
    featured: true,
    image: `${BASE}images/macbook_air_m1.jpg`,
    grades: {
      'A+': { label: 'Grade A+ (99% Like New)', discount: 0, batteryMin: 90 },
      'A': { label: 'Grade A (95% Mint)', discount: 700000, batteryMin: 85 },
      'B': { label: 'Grade B (90% Workhorse)', discount: 1500000, batteryMin: 80 },
    },
    diagnostic: {
      unitSerial: 'FVFG729CQ6L4 / TDT-MBA-009',
      oemOrigin: 'Official VN / US Retail Trade-In (Apple GSX Serial Verified)',
      inspectedDate: '2026-12-01',
      technician: 'Nguyen Trong Khanh Toan',
      batteryHealth: '91.5% Maximum Capacity (macOS System Report)',
      batteryCycles: 124,
      ssdHealth: '98% Good (smartmontools · 4.2TB Total Written)',
      thermalPeak: 'Fanless chassis · Passive thermal verification & Cinebench R23 10-min loop steady 68°C',
      motherboardSeal: 'Original Apple Logic Board · True Tone & Touch ID active · Seal #TDT-9942',
      biosStatus: 'Clean · iCloud Activation Lock OFF · MDM Enrolled: NO',
      screenAudit: 'Anti-reflective coating 100% intact · 0 dead pixels',
      dataWipe: 'Apple Configurator DFU Cryptographic Erase · Fresh macOS Sequoia Install',
    },
  },
  {
    id: 'thinkpad-x1-carbon-g8',
    serialId: 'TDT-X1C8-012',
    brand: 'Lenovo',
    name: 'Lenovo ThinkPad X1 Carbon Gen 8',
    taglineEn: '1.09 kg magnesium-carbon flagship for daily commutes between campus and office.',
    taglineVi: 'Flagship siêu nhẹ 1.09 kg vỏ carbon-magie dành cho sinh viên di chuyển liên tục.',
    cpu: 'Intel Core i7-10610U vPro (4C/8T, up to 4.9GHz)',
    gpu: 'Intel UHD Graphics',
    ramOptions: ['16GB LPDDR3-2133 (Onboard)'],
    ssdOptions: ['512GB NVMe PCIe', '1TB NVMe PCIe'],
    ramUpgradeable: false,
    ssdUpgradeable: true,
    display: '14.0" FHD (1920x1080) IPS 400-nit Low Power',
    weight: '1.09 kg',
    ports: '2x Thunderbolt 3, 2x USB-A 3.1, HDMI 1.4b, Audio Jack',
    basePrice: 11290000,
    marketNewPrice: 36000000,
    stock: 4,
    featured: false,
    image: `${BASE}images/thinkpad_x1_carbon_g8.jpg`,
    grades: {
      'A+': { label: 'Grade A+ (99% Like New)', discount: 0, batteryMin: 90 },
      'A': { label: 'Grade A (95% Mint)', discount: 600000, batteryMin: 85 },
      'B': { label: 'Grade B (90% Workhorse)', discount: 1300000, batteryMin: 80 },
    },
    diagnostic: {
      unitSerial: 'PF-2X7M19 / TDT-X1C8-012',
      oemOrigin: 'Japan Enterprise Lease Batch (Lenovo Warranty Verified)',
      inspectedDate: '2026-12-01',
      technician: 'Nguyen Minh Hiep (Lead Bench Tech)',
      batteryHealth: '90.4% (46.1 / 51.0 Wh)',
      batteryCycles: 105,
      ssdHealth: '97% Good (Samsung PM981a · 1,680 Power-On Hours)',
      thermalPeak: '75°C Peak under 30-min stress (Fresh MX-4 paste)',
      motherboardSeal: 'Original Lenovo PCB · Zero repair marks · Seal #TDT-9955',
      biosStatus: 'Clean · Computrace Disabled · US English Backlit Keyboard Swapped OEM',
      screenAudit: '0 dead pixels · Matte coating clean',
      dataWipe: 'Cryptographic multi-pass secure storage erasure verified · Fresh OS install',
    },
  },
];

export const INITIAL_POSTS = [
  {
    id: 'spot-repaired-motherboard-5-mins',
    date: '2026-11-22',
    categoryEn: 'Buyer Protection',
    categoryVi: 'Kiểm định máy',
    titleEn: 'How to Spot a Repaired Motherboard ("Máy Dựng") in 5 Minutes Before Paying',
    titleVi: '5 phút nhận biết laptop "máy dựng" đã sửa mainboard trước khi xuống tiền',
    excerptEn: 'Why cheap marketplace listings often hide flux residue, swapped non-OEM batteries, and locked BIOS chips, plus the exact 5-step checklist we run on every inbound batch.',
    excerptVi: 'Cách soi vết hàn khò trên mainboard, pin thay cell lô, và khóa BIOS ẩn thường gặp ở máy trôi nổi trên chợ mạng.',
    contentEn: `Buying a pre-owned laptop in Vietnam often feels like a coin toss between saving 10 million VND and getting burned by a "máy dựng" (heavily reworked unit assembled from salvaged parts). At Trà Đá Tech, we reject roughly 18% of inbound wholesale units during intake. Here are the 5 checks any buyer can run during our 15-minute open-box inspection (đồng kiểm):

1. Check Service Tag / Serial Alignment: Match the BIOS serial (wmic bios get serialnumber) against the bottom chassis sticker and the manufacturer's warranty portal. Mismatches indicate a swapped motherboard or chassis shell.
2. Inspect Screw Heads & Thermal Seals: Stripped Phillips heads or mismatched screw lengths around the heatsink usually signal unauthorized repair work.
3. Run CrystalDiskInfo & Battery Report (powercfg /batteryreport): Look for NVMe SSD health above 90% and compare Design Capacity vs. Full Charge Capacity. A "new" battery showing 0 cycles with non-OEM manufacturer strings is a red flag for cheap aftermarket cells.
4. Stress-Test Thermals for 10 Minutes: Dry factory paste causes instant thermal throttling to 95°C+. Every fan-cooled Trà Đá Tech unit receives fresh Arctic MX-4 paste before listing.
5. Verify Computrace & MDM Status: Ensure Absolute Persistence / Apple MDM enrollment is completely off so the device can never be remotely locked.`,
    contentVi: `Mua laptop cũ tại Việt Nam thường khiến sinh viên lo ngại nhất hai rủi ro: máy đã khò hàn sửa mainboard ("máy dựng") hoặc dính khóa quản lý doanh nghiệp (MDM/Computrace). Tại Trà Đá Tech, khoảng 18% máy đầu vào bị loại ngay ở khâu kiểm định nhập kho. Dưới đây là 5 bước kiểm tra nhanh trong 15 phút đồng kiểm khi nhận hàng:

1. Đối chiếu Serial BIOS và Vỏ máy: Mở Terminal gõ "wmic bios get serialnumber" và đối chiếu với tem đáy máy cùng cổng tra cứu hãng (Lenovo/Dell/HP). Nếu lệch nhau, máy đã bị thay vỏ hoặc thay main.
2. Quan sát ốc đáy và tem tản nhiệt: Ốc bị toét đầu hoặc thiếu ốc quanh cụm tản nhiệt là dấu hiệu máy từng bị tháo sửa thiếu chuyên nghiệp.
3. Kiểm tra SMART SSD & Battery Report: Dùng CrystalDiskInfo xem % sức khỏe SSD NVMe và chạy "powercfg /batteryreport" để kiểm tra dung lượng sạc đầy thực tế so với thiết kế gốc.
4. Test nhiệt độ 10 phút: Keo tản nhiệt khô khiến máy vọt lên 95°C và sụt xung ngay khi mở nhiều tab. Mọi dòng máy có quạt tại Trà Đá Tech đều được vệ sinh quạt và tra keo Arctic MX-4 mới trước khi xuất kho.
5. Xác minh sạch khóa Computrace / MDM: Đảm bảo mục bảo mật doanh nghiệp trong BIOS/macOS hoàn toàn sạch, không bị khóa từ xa sau vài tháng sử dụng.`,
    image: `${BASE}images/diagnostic_bench.jpg`,
    views: 184,
    likes: 27,
    comments: [
      { author: 'Minh Quân (ĐH Bách Khoa)', date: '2026-11-24', text: 'Bài viết quá thực tế, tuần trước suýt dính 1 con T14 dính Computrace trên nhóm FB.' },
      { author: 'Hoàng Anh (VNU-IS)', date: '2026-11-26', text: 'Check serial trực tiếp trên trang hãng xong mới chuyển khoản VietQR là yên tâm hẳn.' },
    ],
  },
  {
    id: 'thinkpad-t14-g2-vs-new-budget-laptop',
    date: '2026-11-25',
    categoryEn: 'Benchmark',
    categoryVi: 'Đánh giá hiệu năng',
    titleEn: 'ThinkPad T14 Gen 2 (9.49M VND) vs. New 12M VND Plastic Laptops: 2026 Student Benchmark',
    titleVi: 'ThinkPad T14 Gen 2 (9,49 triệu) vs. Laptop mới vỏ nhựa 12 triệu: Bài test thực tế cho sinh viên 2026',
    excerptEn: 'We compared a Grade A+ refurbished ThinkPad T14 Gen 2 against a brand-new 12M VND consumer laptop across keyboard flex, screen brightness, and Docker/VS Code compile times.',
    excerptVi: 'So sánh trực tiếp độ bền khung vỏ, độ sáng màn hình 400-nit và hiệu năng build code giữa ThinkPad T14 Gen 2 cũ và laptop phổ thông mới giá 12 triệu.',
    contentEn: `Students with a 9-12 million VND budget face a classic dilemma: buy a shiny brand-new entry-level consumer laptop, or choose a 3-to-4-year-old enterprise flagship like the Lenovo ThinkPad T14 Gen 2. We benchmarked both side-by-side in our Hanoi workshop:

- Build & Keyboard: New sub-12M VND plastic laptops flex noticeably under palm pressure and use shallow 1.1mm key travel. The ThinkPad T14 Gen 2 uses carbon-fiber reinforced chassis material (MIL-STD-810H) and a 1.8mm spill-resistant keyboard.
- Display Quality: Most budget new laptops ship with washed-out 250-nit 45% NTSC TN/IPS panels. Our ThinkPad T14 Gen 2 units feature crisp 400-nit 100% sRGB Low-Power IPS screens, readable even in bright campus lecture halls.
- Ports & Upgradeability: Dual Thunderbolt 4 ports, full RJ-45 Ethernet, HDMI, and upgradeable RAM up to 48GB mean one machine comfortably carries you from Year 1 through graduation thesis defense.`,
    contentVi: `Với ngân sách 9-12 triệu đồng, sinh viên thường phân vân giữa laptop mới chính hãng phân khúc phổ thông hay laptop doanh nhân đã qua sử dụng như ThinkPad T14 Gen 2. Kết quả test trực tiếp tại phòng kỹ thuật Trà Đá Tech cho thấy sự chênh lệch rất rõ:

- Khung vỏ & Bàn phím: Laptop mới tầm 11-12 triệu dùng vỏ nhựa ABS dễ ọp ẹp và hành trình phím nông 1.1mm. ThinkPad T14 Gen 2 dùng khung sợi carbon đạt chuẩn bền quân đội MIL-STD-810H với bàn phím chống tràn hành trình 1.8mm.
- Chất lượng màn hình: Máy mới giá rẻ thường chỉ đạt 250-nit, góc nhìn hẹp. Phiên bản T14 Gen 2 tuyển chọn đạt 400-nit chuẩn màu rộng, nhìn rõ ngay cả khi ngồi gần cửa sổ giảng đường.
- Cổng kết nối & Nâng cấp: Đầy đủ 2 cổng Thunderbolt 4, LAN RJ-45, HDMI 2.0 và hỗ trợ nâng cấp RAM tới 48GB giúp sinh viên IT/Kinh tế dùng ổn định suốt 4 năm đại học.`,
    image: `${BASE}images/fb_campaign_hero.jpg`,
    views: 242,
    likes: 34,
    comments: [
      { author: 'Đức Thịnh (FPT Hoa Lac)', date: '2026-11-27', text: 'Ngồi quán trà đá cổng trường code mượt hơn hẳn con máy nhựa cũ trước đây.' },
    ],
  },
  {
    id: 'inside-30-point-inspection-bench',
    date: '2026-11-28',
    categoryEn: 'Transparency',
    categoryVi: 'Quy trình 30 bước',
    titleEn: 'Inside Our 30-Point Inspection Bench: What Battery Cycles & SSD SMART Actually Mean',
    titleVi: 'Bên trong quy trình kiểm định 30 điểm: Đọc hiểu chỉ số pin & SSD SMART trước khi mua',
    excerptEn: 'Why vague shop promises like "99% like new" mean nothing without verifiable numbers, and how our public Serial Passport eliminates buyer guesswork.',
    excerptVi: 'Vì sao lời quảng cáo "máy đẹp 99%" là chưa đủ nếu thiếu số đo thực tế, và cách tra cứu hộ chiếu kỹ thuật theo Serial.',
    contentEn: `Almost every used laptop seller in Vietnam claims "99% zin nguyên bản" (100% original). Yet buyers rarely receive actual telemetry before paying. Every single laptop listed by Trà Đá Tech goes through a standardized 30-point test bench and receives a public Serial ID searchable on toan4th.github.io/tra-da-tech/#/verify:

- Points 1-8 (Legal & Firmware): OEM Service Tag check, Computrace/Absolute OFF, Apple MDM OFF, TPM 2.0 integrity.
- Points 9-18 (Storage, Memory & Power): NVMe SMART health >= 90%, full RAM memtest86 pass, battery capacity >= 80% (Grade B), >= 85% (Grade A), and >= 90% (Grade A+).
- Points 19-25 (Thermal & Display): Ultrasonic fan cleaning & Arctic MX-4 re-paste on fan-cooled chassis (passive thermal verification on fanless MacBook Air M1), 30-min AIDA64 thermal soak (<80°C), dead-pixel & uniform white check.
- Points 26-30 (I/O & Security Wipe): Every USB-C/Thunderbolt port, webcam privacy shutter, fingerprint sensor, and cryptographic multi-pass secure storage erasure verified prior to fresh OS installation.`,
    contentVi: `Gần như mọi cửa hàng máy cũ đều quảng cáo "máy zin nguyên bản 99%", nhưng người mua hiếm khi được xem số liệu đo đạc cụ thể trước khi đặt hàng. Mọi chiếc laptop tại Trà Đá Tech đều phải vượt qua 30 bước kiểm định tiêu chuẩn và được cấp mã Serial công khai tại toan4th.github.io/tra-da-tech/#/verify:

- Bước 1-8 (Nguồn gốc & Firmware): Tra Service Tag hãng, xác minh tắt hoàn toàn Computrace/MDM, kiểm tra chip bảo mật TPM 2.0.
- Bước 9-18 (Ổ cứng, RAM & Pin): Sức khỏe SSD NVMe >= 90%, test RAM không lỗi, dung lượng pin thực tế từ >= 80% (Grade B), >= 85% (Grade A) đến >= 90% (Grade A+).
- Bước 19-25 (Tản nhiệt & Màn hình): Vệ sinh quạt và thay keo Arctic MX-4 cho dòng máy có quạt (kiểm định tản nhiệt thụ động cho MacBook Air M1 không quạt), stress-test 30 phút dưới 80°C, soi điểm chết màn hình.
- Bước 26-30 (Cổng kết nối & Xóa dữ liệu): Kiểm tra từng cổng Thunderbolt, webcam, vân tay và xóa sạch dữ liệu cũ bằng quy trình ghi đè bảo mật nhiều lớp trước khi cài mới hệ điều hành.`,
    image: `${BASE}images/thinkpad_t14_g2.jpg`,
    views: 156,
    likes: 19,
    comments: [],
  },
  {
    id: 'used-macbook-air-m1-mdm-icloud-guide',
    date: '2026-11-30',
    categoryEn: 'macOS Guide',
    categoryVi: 'Cẩm nang MacBook',
    titleEn: 'Buying Used MacBook Air M1 in Vietnam: Checking MDM Lock & iCloud Safely',
    titleVi: 'Mua MacBook Air M1 cũ tại Việt Nam: Cách kiểm tra MDM ẩn và iCloud an toàn',
    excerptEn: 'Why "MDM bypass" units sold 2M VND below market price are a ticking time bomb, and how to verify genuine unlocked Apple Silicon hardware.',
    excerptVi: 'Cảnh báo rủi ro khi mua MacBook giá rẻ bất thường dính MDM công ty và cách tự kiểm tra bằng Terminal trong 30 giây.',
    contentEn: `The Apple MacBook Air M1 remains one of the best value laptops for economics, design, and mobile development students in 2026. However, Vietnam's grey market is flooded with corporate MDM-locked MacBooks disguised via hosts-file blocking scripts. Once you update macOS or wipe the SSD, the remote company lock screen returns.

Before purchasing any used MacBook:
1. Run "sudo profiles show -type enrollment" in Terminal. A clean personal or cleared corporate unit must return "Error fetching Device Enrollment configuration: Client is not DEP enabled" (or zero active profiles).
2. Perform a full Erase All Content and Settings over live Wi-Fi during open-box inspection; never accept a pre-configured offline account.
3. Verify True Tone in Display Settings and Battery Maximum Capacity in System Information -> Power. Every MacBook Air M1 at Trà Đá Tech passes DFU wipe verification before shipping.`,
    contentVi: `MacBook Air M1 vẫn là lựa chọn pin trâu, mỏng nhẹ hàng đầu cho sinh viên kinh tế, thiết kế và lập trình trong năm 2026. Tuy nhiên, thị trường trôi nổi xuất hiện rất nhiều máy dính MDM (quản lý thiết bị doanh nghiệp từ xa) được chủ shop dùng thủ thuật chặn host để ẩn đi. Chỉ cần người mua cài lại macOS, máy sẽ bị khóa ngay lập tức.

3 bước kiểm tra bắt buộc khi mua MacBook cũ:
1. Mở Terminal chạy lệnh "sudo profiles show -type enrollment": Máy sạch tuyệt đối không được trả về hồ sơ DEP doanh nghiệp nào.
2. Reset dòng 2 (Erase All Content and Settings) và kích hoạt qua Wi-Fi trực tiếp khi nhận máy; tuyệt đối không dùng máy đã tạo sẵn tài khoản.
3. Kiểm tra True Tone trong Cài đặt Màn hình và % Pin tối đa trong System Report. Tất cả MacBook tại Trà Đá Tech đều được reset sạch qua Apple Configurator DFU trước khi giao.`,
    image: `${BASE}images/macbook_air_m1.jpg`,
    views: 198,
    likes: 23,
    comments: [],
  },
  {
    id: 'why-we-repaste-every-laptop',
    date: '2026-12-02',
    categoryEn: 'Thermal Engineering',
    categoryVi: 'Kỹ thuật tản nhiệt',
    titleEn: 'Why We Re-Paste Fan-Cooled Enterprise Laptops Before Shipping (Thermal SOP)',
    titleVi: 'Tại sao Trà Đá Tech thay keo tản nhiệt cho mọi dòng máy có quạt trước khi giao?',
    excerptEn: 'Factory thermal compound dries out after 3-4 years of corporate lease use. Ultrasonic heatsink dusting plus Arctic MX-4 re-pasting typically delivers an 8-12°C drop under load on fan-cooled chassis.',
    excerptVi: 'Keo tản nhiệt nguyên bản thường khô cứng sau 3-4 năm vận hành doanh nghiệp. Vệ sinh khe tản nhiệt và tra keo Arctic MX-4 giúp giảm trung bình 8-12°C khi tải nặng trên máy có quạt.',
    contentEn: `Most used-laptop resellers simply wipe the exterior with alcohol and ship the machine out as-is. After 3 to 4 years in an enterprise office, OEM thermal compound hardens into chalk, trapping heat inside copper heatpipes and forcing cooling fans to whine loudly during Zoom calls or VS Code builds.

Standard Thermal Servicing SOP at our Hanoi bench:
- Fan-Cooled x86 Chassis (ThinkPad T14 Gen 2, ThinkPad X1 Carbon Gen 8, Dell Latitude 7420, HP EliteBook 840 G8): Every unit undergoes compressed-air and ultrasonic fin cleaning followed by fresh Arctic MX-4 non-conductive thermal compound application. Standard hardware benchmarks show an expected 8-12°C thermal drop under sustained 30-minute AIDA64 stress loads, lower library fan acoustics, and steadier multi-core boost clocks.
- Fanless Apple Silicon Chassis (MacBook Air M1): Because the MacBook Air M1 uses a sealed fanless aluminum heat spreader rather than a fan-and-heatpipe assembly, our bench performs passive thermal-pad inspection and a 10-minute Cinebench R23 loop verification to confirm steady non-throttling thermal headroom instead of unnecessary disassembly.

Preventive thermal servicing is simple, verifiable engineering that protects both battery health and motherboard longevity.`,
    contentVi: `Phần lớn cửa hàng máy cũ chỉ lau sơ vỏ ngoài rồi giao ngay cho khách. Sau 3-4 năm vận hành tại văn phòng doanh nghiệp, lớp keo tản nhiệt gốc của hãng bị khô cứng, bụi bám kín khe lá đồng khiến quạt kêu to và CPU giảm xung khi học online hay chạy code.

Quy trình bảo dưỡng tản nhiệt tiêu chuẩn tại xưởng Hà Nội:
- Các dòng x86 có quạt tản nhiệt (ThinkPad T14 Gen 2, ThinkPad X1 Carbon Gen 8, Dell Latitude 7420, HP EliteBook 840 G8): 100% máy được vệ sinh cánh quạt, khe lá đồng và tra keo tản nhiệt không dẫn điện Arctic MX-4 mới. Quy trình bảo dưỡng chuẩn này giúp giảm kỳ vọng 8-12°C dưới tải nặng AIDA64 30 phút, giảm rõ rệt tiếng quạt trong thư viện và giữ xung nhịp đa nhân ổn định.
- Dòng Apple Silicon không quạt (MacBook Air M1): Vì MacBook Air M1 sử dụng cơ chế tản nhiệt thụ động bằng tấm nhôm nguyên khối không có quạt, kỹ thuật viên tiến hành kiểm tra tấm dẫn nhiệt thụ động và chạy bài kiểm tra tải liên tục Cinebench R23 10 phút để xác nhận hiệu năng ổn định thay vì tháo mở không cần thiết.

Bảo dưỡng nhiệt định kỳ là bước kỹ thuật thiết thực nhất để bảo vệ tuổi thọ pin và bo mạch chủ lâu dài.`,
    image: `${BASE}images/cooling_heatsink.jpg`,
    views: 131,
    likes: 18,
    comments: [],
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'TDT-2026-8841',
    createdAt: '2026-12-01 14:22',
    customerName: 'Phạm Gia Huy',
    phone: '0912348891',
    address: 'KTX Mỹ Đình, Nam Từ Liêm, Hà Nội',
    productName: 'Lenovo ThinkPad T14 Gen 2',
    serialId: 'TDT-T14G2-001',
    grade: 'A+',
    config: '16GB DDR4-3200 / 256GB NVMe',
    paymentMethod: 'VietQR (NAPAS 24/7)',
    openBoxCheck: true,
    totalVnd: 9490000,
    status: 'Delivered',
  },
  {
    id: 'TDT-2026-8842',
    createdAt: '2026-12-03 09:45',
    customerName: 'Lê Thảo Vy',
    phone: '0987651104',
    address: 'Tòa nhà VNU-IS, Khu đô thị ĐHQGHN Hòa Lạc, Thạch Thất',
    productName: 'Apple MacBook Air M1 (2020)',
    serialId: 'TDT-MBA-009',
    grade: 'A+',
    config: '8GB Unified Memory (Factory-Soldered) / 256GB Apple NVMe (Factory-Soldered)',
    paymentMethod: '0% BNPL (Fundiin 3 Installments)',
    openBoxCheck: true,
    totalVnd: 13490000,
    status: 'QC Verified',
  },
];

export const formatVnd = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + ' ₫';
