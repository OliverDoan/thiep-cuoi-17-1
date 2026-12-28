// ============================================================
//  SỬA TOÀN BỘ NỘI DUNG THIỆP Ở FILE NÀY
// ============================================================
window.WEDDING = {
  // Tên ngắn hiển thị ở ảnh bìa & footer
  groom: "Viết Thuận",
  bride: "Thị Phượng",
  // Danh xưng hiện phía trên tên ở phần "Trân trọng báo tin lễ thành hôn"
  groomRole: "Trưởng nam",
  brideRole: "Trưởng nữ",
  // Tên đầy đủ
  groomFull: "Đoàn Viết Thuận",
  brideFull: "Lê Thị Phượng",
  groomRole: "Trưởng Nam",
  brideRole: "Trưởng Nữ",

  // Ngày giờ tiệc cưới (dùng cho đếm ngược) – giờ VN
  date: "2027-01-17T11:00:00+07:00",

  invitation: {
    title: "TIỆC CƯỚI",
    time: "11 giờ 00 · Chủ Nhật",
    lunar: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
    place: "NHÀ HÀNG MINH PHÚ (SẢNH B)",
    address: "146 Lê Văn Việt, P. Tăng Nhơn Phú, TP. Hồ Chí Minh",
    map: "https://maps.google.com/?q=Nh%C3%A0+H%C3%A0ng+Minh+Ph%C3%BA+146+L%C3%AA+V%C4%83n+Vi%E1%BB%87t+T%C4%83ng+Nh%C6%A1n+Ph%C3%BA",
  },

  families: {
    groom: {
      members: [
        { label: "Ông", name: "Đoàn Viết Duẫn" },
        { label: "Bà", name: "Trần Thị Hồng Hà" },
      ],
      address: "123 Đường 12, Phường Tam Bình, TP. Hồ Chí Minh",
    },
    bride: {
      members: [
        { label: "Quả phụ", name: "Lê Thị Loan" },
        { label: "Ba nuôi", name: "Nguyễn Văn Hạnh" },
        { label: "Mẹ nuôi", name: "Lê Thị Kim Khoa" },
      ],
      address: "243/5 Đường Nguyễn Văn Tăng, Phường Long Bình, TP. Hồ Chí Minh",
    },
  },

  events: [
    { name: "LỄ THÀNH HÔN", time: "09:00", date: "Chủ Nhật, 17/01/2027", lunar: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
      venue: "TƯ GIA NHÀ TRAI", address: "123 Đường 12, Phường Tam Bình, TP. Hồ Chí Minh",
      map: "https://maps.google.com/?q=123+%C4%90%C6%B0%E1%BB%9Dng+12+Tam+B%C3%ACnh+Th%E1%BB%A7+%C4%90%E1%BB%A9c" },
    { name: "TIỆC CƯỚI", time: "11:00", date: "Chủ Nhật, 17/01/2027", lunar: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
      venue: "NHÀ HÀNG MINH PHÚ (SẢNH B)", address: "146 Lê Văn Việt, P. Tăng Nhơn Phú, TP. Hồ Chí Minh",
      map: "https://maps.google.com/?q=Nh%C3%A0+H%C3%A0ng+Minh+Ph%C3%BA+146+L%C3%AA+V%C4%83n+Vi%E1%BB%87t+T%C4%83ng+Nh%C6%A1n+Ph%C3%BA" },
  ],

  // Trang riêng cho từng bên: thuan-phuong.id.vn/nha-trai và /nha-gai (trang gốc "/" giống nhà trai).
  // Chỉ ghi phần KHÁC so với nội dung chung ở trên. Sửa xong chạy: node scripts/build-pages.mjs
  sides: {
    "nha-trai": {},
    "nha-gai": {
      brideFirst: true, // tên cô dâu đứng trước, nhà gái bên trái
      ceremony: { time: "07:00", venue: "TƯ GIA NHÀ GÁI", address: "243/5 Đường Nguyễn Văn Tăng, Phường Long Bình, TP. Hồ Chí Minh" },
    },
  },

  // Ảnh: bỏ ảnh của bạn vào assets/images rồi sửa đường dẫn ở đây
  heroImage: "assets/images/photos/ABC05471.jpg",   // ảnh trong phong bì ở đầu thiệp
  heroZoom: 1,                                       // phóng ảnh trong phong bì (1 = vừa khung) để mặt nằm cao hơn nắp phong bì
  heroPosition: "33% 50%",                           // phần ảnh được giữ lại khi cắt vừa khung dọc (ngang dọc; 50% 50% = chính giữa)
  // Ảnh lớn giữa 2 khung thông tin: các ảnh hiện thay phiên nhau (để 1 ảnh nếu muốn đứng yên)
  featureImages: [
    { src: "assets/images/photos/ABC05471.jpg", position: "36% 50%" },
    "assets/images/photos/ABC05063.jpg",
  ],
  featureSeconds: 4,                                 // mỗi ảnh hiện bao nhiêu giây trước khi đổi
  thanksImage: "assets/images/photos/ABC05216.jpg",  // ảnh nền phần "Thank you" cuối thiệp

  // Album "Khoảnh khắc ngọt ngào" dưới phần xác nhận tham dự: xếp 2 cột theo thứ tự từ trái sang phải; ảnh ngang (w > h) nằm trọn cả hàng.
  // w, h là kích thước ảnh (để trang giữ chỗ trước khi ảnh tải xong). Để mảng rỗng [] nếu muốn ẩn cả mục.
  galleryNote: "",
  gallery: [
    { src: "assets/images/photos/ABC04848.jpg", w: 1066, h: 1600 },
    { src: "assets/images/photos/ABC05063.jpg", w: 1066, h: 1600 },
    { src: "assets/images/photos/ABC05372.jpg", w: 1600, h: 1066 },
    { src: "assets/images/photos/ABC05367.jpg", w: 1066, h: 1600 },
    { src: "assets/images/photos/ABC05008.jpg", w: 1066, h: 1600 },
    { src: "assets/images/photos/ABC04930.jpg", w: 1600, h: 1066 },
    { src: "assets/images/photos/ABC05032.jpg", w: 1066, h: 1600 },
    { src: "assets/images/photos/ABC05377.jpg", w: 1066, h: 1600 },
  ],

  // Nhạc nền: bỏ file mp3 vào assets/music/ (để trống "" nếu không dùng)
  music: "assets/music/song.mp3",

  // Google Form nhận xác nhận tham dự (cách lấy các giá trị này: xem README.md).
  // action: link Form đổi đuôi "viewform" thành "formResponse"; name/attend/guests: mã "entry.xxx" của từng câu hỏi
  rsvpForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLScJykJbuTGwTfcIj-XxeuCyK1EXi3nQ8MrvqAEHPCRnUhlUhA/formResponse",
    name: "entry.2048417186",   // Họ và tên
    attend: "entry.1957338284", // Tham dự
    guests: "entry.753627838",  // Số người
  },

  // Google Form nhận lời chúc của khách (Form riêng, 2 câu: Họ và tên, Lời chúc). Bỏ trống action thì ẩn mục "Gửi lời chúc".
  wishForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLScZXHh94sn-P4RToD8PnoBYltEnW1jWBWEZNY9y87J1QuT5mw/formResponse",
    name: "entry.1725604878",   // Họ và tên
    message: "entry.434512555", // Lời chúc
  },
  // Link CSV của Sheet câu trả lời Form lời chúc (Tệp > Chia sẻ > Xuất bản lên web > CSV) để hiện sổ lưu bút.
  // Bỏ trống thì thiệp chỉ có ô gửi lời chúc, không hiện danh sách.
  wishSheetCsv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSovRuymDsaen5nCuUSTQBJOeCvHNXAiLgaFSP3CW-0AN0wZ-DXf7ucdEtjQQRT6WvEciMd3U_9w-4g/pub?gid=1345130381&single=true&output=csv",
};
