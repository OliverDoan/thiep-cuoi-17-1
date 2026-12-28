// Sinh trang riêng cho từng bên (nha-trai/index.html, nha-gai/index.html) từ index.html.
// GitHub Pages chỉ trả về file có sẵn, nên mỗi đường dẫn cần một file HTML thật.
// Chạy lại mỗi khi sửa index.html:  node scripts/build-pages.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://thuan-phuong.id.vn";
const SIDES = ["nha-trai", "nha-gai"];

// Thay đúng một chỗ; không thấy thì dừng hẳn, để trang sinh ra không âm thầm thiếu phần nào
const replaceOnce = (html, from, to, side) => {
  const count = html.split(from).length - 1;
  if (count !== 1) throw new Error(`[${side}] cần đúng 1 chỗ "${from}" trong index.html, thấy ${count}`);
  return html.replace(from, to);
};

const source = readFileSync(join(ROOT, "index.html"), "utf8");

for (const side of SIDES) {
  let html = source;
  html = replaceOnce(html, '<html lang="vi">', `<html lang="vi" data-side="${side}">`, side);
  // base "/" để các đường dẫn tương đối (style.css, assets/...) vẫn trỏ về gốc trang
  html = replaceOnce(html, '<meta charset="UTF-8" />', '<meta charset="UTF-8" />\n  <base href="/" />', side);
  html = replaceOnce(html, `<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${SITE}/${side}/" />`, side);
  // Ghi chú đặt sau DOCTYPE để trình duyệt vẫn ở chế độ chuẩn
  html = replaceOnce(html, "<!DOCTYPE html>\n", "<!DOCTYPE html>\n<!-- TỰ SINH từ index.html bởi scripts/build-pages.mjs, đừng sửa tay -->\n", side);
  const out = join(ROOT, side, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.info(`Đã ghi ${side}/index.html`);
}
