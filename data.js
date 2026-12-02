/* =====================================================================
   FILE DỮ LIỆU CỦA WEBSITE HOÀNG VŨ  —  CHỈ CẦN SỬA FILE NÀY LÀ ĐỔI ĐƯỢC NỘI DUNG
   ---------------------------------------------------------------------
   - Chữ nằm giữa dấu " " là nội dung hiển thị.
   - Muốn ẨN một mục: xóa cả khối { ... } của mục đó. Mục nào trống thì cả phần đó tự ẩn.
   - Đừng xóa dấu phẩy (,) ở cuối dòng và đừng xóa dấu ngoặc.
   ===================================================================== */

window.SITE = {

  /* ---------- 1. THÔNG TIN CÁ NHÂN ---------- */
  name: "Hoàng Vũ",
  title: "Trader • Đào tạo kỹ thuật",
  tagline: "Nhẫn - Tâm - Hiểu. Chia sẻ công cụ, chỉ báo và kiến thức giao dịch forex cho người mới.",
  bio: "Mình chia sẻ công cụ, chỉ báo và kiến thức giao dịch Forex, vàng theo cách dễ hiểu nhất để người mới có lộ trình rõ ràng và giữ được kỷ luật.",
  avatar: "images/avatar.webp",
  avatarShape: "plain",   // plain = anh tron co vien san | wide = logo chu nhat | xoa dong nay = anh chan dung (tu them vien vang)
  chips: ["Forex • Vàng", "Kiên trì • Kỷ luật"],
  stats: [],                           // chưa có số liệu: để trống. Muốn thêm: { value: "5+", label: "Năm kinh nghiệm" }

  /* ---------- 2. THÔNG TIN LIÊN HỆ ----------
     type: zalo | tiktok | facebook | telegram | whatsapp | youtube | email
     qr  : ảnh mã QR (nếu có) – bấm vào sẽ hiện ảnh phóng to                     */
  contacts: [
    { type: "zalo",     label: "Zalo", featured: true,     url: "https://zalo.me/0896622426",                                note: "0896 622 426" },
    { type: "tiktok",   label: "TikTok",   url: "https://www.tiktok.com/@hoangvutst",                       note: "@hoangvutst" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=100073304496008",   note: "Facebook Hoàng Vũ" }
  ],

  /* Nút nổi ở góc màn hình */
  floating: ["zalo"],

  /* ---------- 3. CÔNG CỤ & ĐÀO TẠO ----------
     icon: trail | indicator | training      */
  tools: [
    { icon: "trail",     badge: "Công cụ",  name: "Công cụ Trailing Stop",
      desc: "Tự động dời cắt lỗ theo giá để khóa lợi nhuận và bảo vệ vốn.",
      image: "images/trailing-stop.webp",      // ảnh giới thiệu công cụ (bấm vào ảnh trên web sẽ phóng to)
      wide: true,                              // true = thẻ rộng hết hàng, ảnh bên trái, chữ bên phải
      features: [
        "Kích hoạt khi giá chạy đúng hướng",
        "Tự động dời SL theo từng bước",
        "Giữ lệnh chạy – khóa lợi nhuận tốt hơn"
      ],
      cta: { label: "Nhắn Zalo để nhận công cụ", url: "https://zalo.me/0896622426" } },
    { icon: "indicator", badge: "Chỉ báo",  name: "Chỉ báo Mind Maker Trading V5",
      desc: "Chỉ báo hỗ trợ nhận diện xu hướng và điểm vào lệnh trên biểu đồ.",
      image: "images/mind-maker-v5.webp",
      features: [
        "Xác định xu hướng thị trường",
        "Gợi ý điểm vào lệnh tiềm năng",
        "Hệ thống LAD Trading (Chu kỳ – Đỉnh/Đáy – Kênh giá – Tín hiệu)",
        "Hiển thị các đường EMA (10 / 20 / 50 / 100 / 200)",
        "Cảnh báo tín hiệu theo chiến lược"
      ],
      cta: { label: "Nhắn Zalo để nhận chỉ báo", url: "https://zalo.me/0896622426" } },
    { icon: "training",  badge: "Đào tạo",  name: "Nhóm đào tạo kỹ thuật",
      desc: "Lộ trình học từ cơ bản đến nâng cao, có hướng dẫn trực tiếp.",
      image: "images/nhom-dao-tao.webp",
      features: [
        "Học kỹ thuật bài bản",
        "Phân tích thị trường thực tế",
        "Giao lưu trực tiếp",
        "Chia sẻ kế hoạch giao dịch",
        "Đồng hành & hỗ trợ lâu dài"
      ],
      cta: { label: "Đăng ký qua Zalo", url: "https://zalo.me/0896622426" } }
  ],

  /* ---------- 4. FIBONACCI & VOLUME PROFILE (MỚI) ----------
     Cùng kiểu thẻ với phần Công cụ ở trên.
     icon: fibo | vp
     image: có thể thay bằng ảnh .webp của bạn (vd "images/fibo.webp") — giữ tỉ lệ 16:9 là đẹp nhất. */
  analysis: [
    { icon: "fibo", badge: "Fibonacci", name: "Fibonacci thoái lui & mở rộng",
      desc: "Đo nhịp sóng gần nhất để tìm vùng giá dễ hồi về, từ đó canh điểm vào lệnh và đặt mục tiêu chốt lời.",
      image: "images/fibo.svg",
      features: [
        "Kéo Fibo đúng từ Đáy lên Đỉnh (hoặc Đỉnh xuống Đáy)",
        "Vùng vàng 0.5 – 0.618: nơi canh vào lệnh theo xu hướng",
        "Mức 0.382 / 0.786 để đặt cảnh báo và cắt lỗ",
        "Fibo mở rộng 1.272 / 1.618 để đặt mục tiêu chốt lời",
        "Kết hợp hỗ trợ – kháng cự để tăng độ tin cậy"
      ],
      cta: { label: "Nhắn Zalo để học Fibo", url: "https://zalo.me/0896622426" } },
    { icon: "vp", badge: "Volume Profile", name: "Volume Profile",
      desc: "Xem khối lượng giao dịch theo từng mức giá để biết vùng nào thị trường quan tâm nhất.",
      image: "images/volume-profile.svg",
      features: [
        "POC – mức giá có khối lượng lớn nhất, giá hay quay về",
        "Value Area (VAH – VAL): vùng chiếm ~70% khối lượng",
        "HVN – vùng khối lượng dày, giá dễ đi chậm và giằng co",
        "LVN – vùng khối lượng mỏng, giá thường chạy nhanh qua",
        "Kết hợp với Fibo để chọn vùng vào lệnh chắc hơn"
      ],
      cta: { label: "Nhắn Zalo để học Volume Profile", url: "https://zalo.me/0896622426" } }
  ],

  /* ---------- 5. CỘNG ĐỒNG (đang ẩn) ---------- */
  communities: [],

  /* ---------- 6. CHÂN TRANG ---------- */
  footerNote: "Hoàng Vũ · Nhẫn - Tâm - Hiểu.",
  disclaimer: "Cảnh báo rủi ro: Giao dịch Forex, Vàng và các sản phẩm đòn bẩy tiềm ẩn rủi ro cao và có thể mất toàn bộ vốn. Nội dung trên website chỉ mang tính chia sẻ kiến thức, không phải lời khuyên đầu tư. Hãy tự chịu trách nhiệm với quyết định của mình và tìm hiểu quy định pháp luật tại nơi bạn sinh sống."
};
