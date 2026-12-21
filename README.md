# Thiệp cưới online

Web tĩnh (HTML/CSS/JS), không cần build, chạy thẳng trên Vercel.

## Cấu trúc
```
thiep-cuoi/
├── index.html              # Khung trang
├── style.css               # Giao diện
├── script.js               # Logic (đếm ngược, form, nhạc, lightbox)
├── config.js               # ⭐ TOÀN BỘ NỘI DUNG – chỉ cần sửa file này
├── assets/images/          # Thay ảnh của bạn (jpg/webp) rồi sửa đường dẫn trong config.js
├── assets/music/song.mp3   # Nhạc nền (tự thêm)
├── google-apps-script.js   # (tuỳ chọn) lưu RSVP/lời chúc vào Google Sheets
└── vercel.json
```

## Chạy thử trên máy
```bash
npx serve .
# mở http://localhost:3000
```

## Deploy lên Vercel
**Cách 1 – CLI**
```bash
npm i -g vercel
vercel login
vercel          # bản preview
vercel --prod   # bản chính thức
```
Khi được hỏi: Framework = **Other**, Build Command để trống, Output Directory = `.`

**Cách 2 – GitHub**
```bash
git init && git add . && git commit -m "init"
git remote add origin https://github.com/<user>/thiep-cuoi.git
git push -u origin main
```
Rồi vào vercel.com → Add New Project → Import repo → Deploy. Mỗi lần push là tự deploy lại.

Đổi tên miền: Vercel → Project → Settings → Domains.

## Mời đích danh từng khách
Thêm `?to=` vào link: `https://ten-thiep.vercel.app/?to=Anh%20Tuấn%20và%20Gia%20đình`

## Lưu RSVP + lời chúc vào Google Sheets (tuỳ chọn)
1. Tạo Google Sheet → Tiện ích mở rộng → Apps Script → dán `google-apps-script.js`
2. Triển khai → Tùy chọn triển khai mới → Ứng dụng web → Ai có quyền truy cập: **Bất kỳ ai**
3. Copy URL vào `formEndpoint` trong `config.js`

Nếu bỏ trống, lời chúc khách gửi chỉ hiện trên máy của chính khách đó.

## Mẹo ảnh
Nén ảnh xuống ~200–400KB (squoosh.app, định dạng webp), ảnh bìa dọc 9:16.
