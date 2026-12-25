// ============================================================
//  SỬA TOÀN BỘ NỘI DUNG THIỆP Ở FILE NÀY
// ============================================================
window.WEDDING = {
  // Tên ngắn hiển thị ở ảnh bìa & footer
  groom: "Viết Thuận",
  bride: "Thị Phượng",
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

  timeline: [
    { time: "09:00", title: "LỄ THÀNH HÔN", desc: "Hôn lễ được cử hành tại tư gia" },
    { time: "11:00", title: "ĐÓN KHÁCH", desc: "Gặp gỡ và chụp ảnh cùng cô dâu chú rể tại Nhà hàng Minh Phú" },
    { time: "12:00", title: "KHAI TIỆC", desc: "Nâng ly chúc mừng ngày vui" },
  ],

  dresscode: {
    text: "Hãy chọn một bộ cánh thật xinh theo bảng màu để chung vui cùng tụi mình nha!",
    colors: ["#000000", "#8f0f12", "#511419"],
  },

  story: [
    { tag: "THE FIRST TIME", title: "Lần đầu gặp gỡ", image: "assets/images/photos/ABC05008.jpg",
      text: "Khoảng cách giữa chúng ta nếu là một ngàn bước thì chỉ cần em đi bước đầu tiên, anh sẽ đi chín trăm chín chín bước còn lại." },
    { tag: "OUR JOURNEY", title: "Hành trình yêu thương", image: "assets/images/photos/ABC05032.jpg",
      text: "Thời gian yêu nhau có vui, có buồn, có giận hờn, nhưng chúng mình vẫn luôn nắm chặt tay nhau để trở thành phiên bản tốt hơn." },
    { tag: "HAPPY ENDING", title: "Về chung một nhà", image: "assets/images/photos/ABC05377.jpg",
      text: "Chặng đường nào rồi cũng có đích đến. Ngày 17.01.2027, tụi mình chính thức về chung một nhà." },
  ],

  // Ảnh: bỏ ảnh của bạn vào assets/images rồi sửa đường dẫn ở đây
  heroImage: "assets/images/photos/ABC05063.jpg",   // ảnh trong phong bì ở đầu thiệp
  featureImage: "assets/images/photos/ABC05482.jpg", // ảnh lớn giữa 2 khung thông tin
  thanksImage: "assets/images/photos/ABC05216.jpg",  // ảnh nền phần "Thank you" cuối thiệp
  gallery: [
    "assets/images/photos/ABC05372.jpg",
    "assets/images/photos/ABC05008.jpg",
    "assets/images/photos/ABC05032.jpg",
    "assets/images/photos/ABC04930.jpg",
    "assets/images/photos/ABC05063.jpg",
    "assets/images/photos/ABC05216.jpg",
    "assets/images/photos/ABC05367.jpg",
    "assets/images/photos/ABC05377.jpg",
    "assets/images/photos/ABC05482.jpg",
    "assets/images/photos/ABC04848.jpg",
  ],

  // TODO: điền số tài khoản thật (và ảnh QR nếu có, ví dụ "assets/images/qr-chure.png")
  gifts: [
    { role: "CHÚ RỂ", name: "Đoàn Viết Thuận", bank: "Ngân hàng", account: "Số tài khoản", qr: "" },
    { role: "CÔ DÂU", name: "Lê Thị Phượng", bank: "Ngân hàng", account: "Số tài khoản", qr: "" },
  ],

  // Nhạc nền: bỏ file mp3 vào assets/music/ (để trống "" nếu không dùng)
  music: "assets/music/song.mp3",

  // Lời chúc hiển thị sẵn (để trống – khách sẽ tự gửi)
  wishes: [],

  // (Tuỳ chọn) URL Google Apps Script để lưu RSVP + lời chúc vào Google Sheets. Xem README.md.
  formEndpoint: "",
};
