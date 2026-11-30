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
  chips: ["Forex • Vàng", "Nhẫn • Tâm • Hiểu"],
  stats: [],                           // chưa có số liệu: để trống. Muốn thêm: { value: "5+", label: "Năm kinh nghiệm" }

  /* ---------- 2. THÔNG TIN LIÊN HỆ (giữ nguyên như bản cũ) ----------
     type: zalo | tiktok | facebook | telegram | whatsapp | youtube | email
     qr  : ảnh mã QR (nếu có) – bấm vào sẽ hiện ảnh phóng to                     */
  contacts: [
    { type: "zalo",     label: "Zalo", featured: true,     url: "https://zalo.me/0896622426",                                note: "0896 622 426" },
    { type: "tiktok",   label: "TikTok",   url: "https://www.tiktok.com/@hoangvutst",                       note: "@hoangvutst" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=100073304496008",   note: "Facebook Hoàng Vũ" }
  ],

  /* Nút nổi ở góc màn hình */
  floating: ["zalo"],

  /* ---------- 5. CỘNG ĐỒNG ----------
     Chưa có nhóm nên phần này đang tự ẩn. Khi có, thêm khối dạng:
     { type: "zalo", name: "Tên nhóm", desc: "Mô tả", members: "Miễn phí", url: "https://..." }   */
  communities: [],

  /* ---------- 6. CÔNG CỤ & ĐÀO TẠO ----------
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

  /* ---------- 7. GIÁO TRÌNH (phần giới thiệu ở trang chủ) ---------- */
  course: {
    title: "Forex cơ bản – Tất tần tật cho người mới",
    desc: "Giáo trình miễn phí, viết như một cuộc trò chuyện: dễ hiểu, ít thuật ngữ, có ví dụ cụ thể. Đọc từ Bài 1 là hiểu được thị trường Forex vận hành thế nào.",
    /* Nút mời học khóa nâng cao (bấm là mở Zalo). Xóa cả khối advanced nếu không cần. */
    advanced: {
      title: "Muốn học khóa nâng cao?",
      desc: "Đã nắm cơ bản và muốn đi tiếp? Nhắn Zalo để mình tư vấn lộ trình phù hợp với bạn.",
      label: "Học khóa nâng cao qua Zalo",
      url: "https://zalo.me/0896622426"
    },
    lessons: [
      { id: "bai-1",  title: "Forex là gì?",                       desc: "Giống như đổi tiền đi du lịch, nhưng ở quy mô lớn." },
      { id: "bai-2",  title: "Cặp tiền & cách đọc giá",            desc: "Vì sao tiền luôn đi theo cặp." },
      { id: "bai-3",  title: "Pip, Lot, Đòn bẩy, Ký quỹ",          desc: "Bốn khái niệm quan trọng, giải thích bằng ví dụ." },
      { id: "bai-4",  title: "Các loại lệnh",                      desc: "Mua, bán, cắt lỗ, chốt lời." },
      { id: "bai-5",  title: "Khi nào thị trường sôi động?",       desc: "Các phiên giao dịch trong ngày." },
      { id: "bai-6",  title: "Đọc giá: tin tức & biểu đồ",         desc: "Nến, xu hướng, hỗ trợ và kháng cự." },
      { id: "bai-7",  title: "Quản lý vốn: giữ tiền để ở lại lâu", desc: "Công thức tính lot, kèm máy tính." },
      { id: "bai-8",  title: "Tâm lý giao dịch",                   desc: "Chuyện giữ bình tĩnh khi thị trường chạy." },
      { id: "bai-9",  title: "Bắt đầu như thế nào?",               desc: "Từng bước từ tài khoản demo." },
      { id: "bai-10", title: "Sai lầm hay gặp & lộ trình học",     desc: "Tránh vết xe đổ của người mới." }
    ]
  },

  /* ---------- 8. HỎI ĐÁP (FAQ) ---------- */
  faq: [
    { q: "Mình mới bắt đầu, nên học từ đâu?",
      a: "Bạn cứ đọc giáo trình miễn phí ở trên, bắt đầu từ Bài 1. Mỗi bài đều ngắn và có ví dụ dễ hiểu. Chỗ nào còn thắc mắc, bạn nhắn mình qua Zalo nhé." },
    { q: "Làm sao để nhận công cụ và chỉ báo?",
      a: "Bạn nhắn Zalo 0896 622 426 hoặc bấm nút ở từng thẻ trong phần Công cụ. Mình sẽ hướng dẫn bạn cách nhận và cài đặt." },
    { q: "Nhóm đào tạo kỹ thuật học như thế nào?",
      a: "Đó là lộ trình học từ cơ bản đến nâng cao, có hướng dẫn trực tiếp. Bạn nhắn Zalo để mình tư vấn chi tiết cho phù hợp với bạn." },
    { q: "Giao dịch Forex có rủi ro không?",
      a: "Có, và khá cao. Bạn có thể mất một phần hoặc toàn bộ số vốn. Vì vậy hãy học kỹ, tập trên tài khoản demo trước và chỉ dùng số tiền bạn sẵn sàng chấp nhận mất. Nội dung trên website chỉ để chia sẻ kiến thức, không phải lời khuyên đầu tư." }
  ],

  /* ---------- 9. CHÂN TRANG ---------- */
  footerNote: "Hoàng Vũ · Nhẫn - Tâm - Hiểu.",
  disclaimer: "Cảnh báo rủi ro: Giao dịch Forex, Vàng và các sản phẩm đòn bẩy tiềm ẩn rủi ro cao và có thể mất toàn bộ vốn. Nội dung trên website chỉ mang tính chia sẻ kiến thức, không phải lời khuyên đầu tư. Hãy tự chịu trách nhiệm với quyết định của mình và tìm hiểu quy định pháp luật tại nơi bạn sinh sống."
};
