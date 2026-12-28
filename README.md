# Thiệp cưới online

Web tĩnh (HTML/CSS/JS), không cần build, chạy thẳng trên Vercel.

## Cấu trúc
```
thiep-cuoi/
├── index.html              # Khung trang
├── style.css               # Giao diện
├── script.js               # Logic (mở phong bì, đếm ngược, lịch, form, nhạc, hiệu ứng)
├── config.js               # ⭐ TOÀN BỘ NỘI DUNG – chỉ cần sửa file này
├── assets/images/          # Thay ảnh của bạn (jpg/webp) rồi sửa đường dẫn trong config.js
├── assets/music/song.mp3   # Nhạc nền (tự thêm)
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

## Nhận xác nhận tham dự qua Google Form (kèm email báo)
1. Vào https://forms.google.com tạo Form mới, thêm **3 câu hỏi kiểu "Trả lời ngắn"** theo đúng thứ tự: `Họ và tên`, `Tham dự`, `Số người`
2. Bấm ⋮ → **Lấy đường liên kết điền sẵn**, gõ thử `TEN`, `THAMDU`, `SONGUOI` vào 3 ô → **Lấy đường liên kết** → Sao chép.
   Link có dạng `https://docs.google.com/forms/d/e/<MÃ>/viewform?usp=pp_url&entry.111=TEN&entry.222=THAMDU&entry.333=SONGUOI`
3. Điền vào `rsvpForm` trong `config.js`:
   - `action`: `https://docs.google.com/forms/d/e/<MÃ>/formResponse`
   - `name`: `entry.111`, `attend`: `entry.222`, `guests`: `entry.333`
4. Nhận email: tab **Câu trả lời** → ⋮ → **Nhận thông báo qua email về câu trả lời mới**. Muốn xem dạng bảng thì bấm **Liên kết với Trang tính**.

Dùng "Trả lời ngắn" thay vì trắc nghiệm để Form nhận đúng mọi giá trị thiệp gửi lên.
Nếu `rsvpForm.action` bỏ trống, xác nhận tham dự của khách sẽ không được lưu ở đâu cả.

## Mẹo ảnh
Nén ảnh xuống ~200–400KB (squoosh.app, định dạng webp), ảnh bìa dọc 9:16.
