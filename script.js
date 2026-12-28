(() => {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = new Date(W.date);
  const pad = (n) => String(n).padStart(2, "0");

  // Tên khách mời qua link: ?to=Anh%20Tuấn
  const to = new URLSearchParams(location.search).get("to");
  if (to) { $("guestName").textContent = to; $("invite").hidden = false; }

  // Ngày giờ theo giờ Việt Nam (không phụ thuộc múi giờ máy khách)
  const vn = new Date(d.getTime() + 7 * 3600e3);
  const day = vn.getUTCDate(), month = vn.getUTCMonth() + 1, year = vn.getUTCFullYear();
  const weekday = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"][vn.getUTCDay()];

  document.title = `Thiệp cưới ${W.groom} & ${W.bride}`;
  $("heroImg").src = W.heroImage;
  $("heroImg").style.setProperty("--hero-zoom", Number(W.heroZoom) > 0 ? Number(W.heroZoom) : 1);
  if (W.heroPosition) $("heroImg").style.setProperty("--hero-pos", W.heroPosition);
  // Ảnh lớn: xếp chồng các ảnh, đổi lớp "on" theo chu kỳ để ảnh mờ dần sang nhau
  const featureSrcs = (Array.isArray(W.featureImages) ? W.featureImages : [W.featureImage]).filter(Boolean);
  const featureImgs = (featureSrcs.length ? featureSrcs : [W.heroImage]).map((src, i) => {
    const img = new Image();
    img.alt = "Ảnh cưới"; img.loading = "lazy"; img.src = src;
    if (i === 0) img.className = "on";
    return img;
  });
  $("feature").append(...featureImgs);
  if (featureImgs.length > 1) {
    const hold = (Number(W.featureSeconds) > 0 ? Number(W.featureSeconds) : 4) * 1000;
    let shown = 0;
    setInterval(() => {
      featureImgs[shown].classList.remove("on");
      shown = (shown + 1) % featureImgs.length;
      featureImgs[shown].classList.add("on");
    }, hold);
  }
  $("thanksImg").src = W.thanksImage || W.heroImage;

  // Album ảnh
  const photos = Array.isArray(W.gallery) ? W.gallery.filter((ph) => ph && ph.src) : [];
  if (photos.length) {
    $("galleryNote").textContent = W.galleryNote || "";
    $("gallery").append(...photos.map((ph) => {
      const img = new Image();
      img.loading = "lazy"; img.alt = "Ảnh cưới";
      if (ph.w && ph.h) { img.width = ph.w; img.height = ph.h; if (ph.w > ph.h) img.className = "wide"; }
      img.src = ph.src;
      return img;
    }));
  } else {
    $("gallerySec").remove();
  }
  $("heroGroom").textContent = $("pGroom").textContent = W.groom;
  $("heroBride").textContent = $("pBride").textContent = W.bride;
  $("introNames").textContent = `${W.groom} & ${W.bride}`;
  // Bìa: ngày cưới dạng 17.01.2027 và tên khách mời (nếu link có ?to=...)
  $("coverDate").textContent = [day, month, year].map((n) => String(n).padStart(2, "0")).join(".");
  if (to) $("coverGuest").textContent = to; else $("coverGuest").remove();

  // Hai bên gia đình: chức danh đứng cùng hàng với tên
  const fam = (f) => {
    const rows = f.members.map((m) => `<p class="mem"><small>${esc(m.label)}:</small> <b>${esc(m.name)}</b></p>`).join("");
    return `<div><div class="mems">${rows}</div><span class="addr">${esc(f.address)}</span></div>`;
  };
  // Giữ chỗ theo bên có nhiều người hơn để địa chỉ hai bên bắt đầu cùng một hàng
  $("families").style.setProperty("--fam-rows", Math.max(W.families.groom.members.length, W.families.bride.members.length));
  $("families").innerHTML = fam(W.families.groom) + `<span class="rule"></span>` + fam(W.families.bride);

  const [ceremony, party] = [W.events[0], W.events[W.events.length - 1]];
  const when = (e) => `
    <p>Vào lúc ${esc(e.time)}</p>
    <div class="date-row"><span>${weekday}</span><b>${day}</b><span>tháng ${pad(month)}</span></div>
    <p class="year">năm ${year}</p>
    ${e.lunar ? `<p class="lunar">(${esc(e.lunar)})</p>` : ""}`;
  $("ceremonyLead").innerHTML = `${esc(ceremony.name)} ĐƯỢC CỬ HÀNH<br />TẠI ${esc(ceremony.venue)}`;
  $("ceremony").innerHTML = when(ceremony);
  $("party").innerHTML = when(party);

  // Lịch tháng (tuần bắt đầu từ Thứ Hai), đánh dấu ngày cưới
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate();
  $("calendar").innerHTML = "<span></span>".repeat(offset) +
    Array.from({ length: total }, (_, i) => `<span${i + 1 === day ? ' class="on"' : ""}>${i + 1}</span>`).join("");

  const inv = W.invitation;

  $("invPlace").textContent = inv.place;
  $("invAddress").textContent = inv.address;
  const mapQuery = encodeURIComponent(inv.mapQuery || `${inv.place.replace(/\s*\(.*\)/, "")}, ${inv.address}`);
  $("mapFrame").src = `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`;
  // Chạm vào bản đồ thì mở Google Maps: dùng link trong config nếu là https, không thì tự tạo link tìm kiếm
  $("mapLink").href = /^https:\/\//.test(inv.map || "") ? inv.map : `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  // Đếm ngược
  const tick = () => {
    const diff = Math.max(0, d - new Date()) / 1000;
    $("cdD").textContent = Math.floor(diff / 86400);
    $("cdH").textContent = Math.floor((diff % 86400) / 3600);
    $("cdM").textContent = Math.floor((diff % 3600) / 60);
    $("cdS").textContent = Math.floor(diff % 60);
  };
  tick(); setInterval(tick, 1000);

  // Hộp thoại
  const closeModals = () => document.querySelectorAll(".modal.open").forEach((m) => { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); });
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) { const m = $(opener.dataset.open); m.classList.add("open"); m.setAttribute("aria-hidden", "false"); return; }
    if (e.target.closest("[data-close]") || e.target.classList.contains("modal")) closeModals();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });

  // Gửi xác nhận tham dự vào Google Form (cấu hình rsvpForm trong config.js)
  // Không tham dự thì ẩn phần chọn số người (nhóm bị tắt cũng không gửi kèm biểu mẫu)
  const syncGuests = () => { $("guestsField").disabled = !$("rsvpForm").elements.attend[0].checked; };
  $("rsvpForm").addEventListener("change", syncGuests);
  // Google Form không cho đọc phản hồi từ trang khác (no-cors), nên chỉ bắt được lỗi mạng, không bắt được lỗi phía Form
  const sendToGoogleForm = (data) => {
    const cfg = W.rsvpForm || {};
    if (!/^https:\/\/docs\.google\.com\/forms\/.+\/formResponse$/.test(cfg.action || "")) return Promise.resolve(false);
    const body = new URLSearchParams();
    ["name", "attend", "guests"].forEach((k) => { if (cfg[k]) body.append(cfg[k], data[k]); });
    return fetch(cfg.action, { method: "POST", mode: "no-cors", body }).then(() => true);
  };
  $("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, submit = form.querySelector("[type=submit]");
    const raw = { guests: "0 người", ...Object.fromEntries(new FormData(form)) };
    const data = { ...raw, name: String(raw.name || "").trim().slice(0, 100) };
    if (!data.name) { $("rsvpMsg").textContent = "Bạn nhập giúp tụi mình họ tên nhé."; return; }
    submit.disabled = true;
    $("rsvpMsg").textContent = "Đang gửi...";
    try {
      await sendToGoogleForm(data);
      $("rsvpMsg").textContent = `Cảm ơn ${data.name}! Tụi mình đã nhận được xác nhận của bạn.`;
      form.reset();
      syncGuests();
    } catch (err) {
      console.error("Gửi xác nhận tham dự thất bại", err);
      $("rsvpMsg").textContent = "Chưa gửi được, bạn kiểm tra mạng rồi bấm gửi lại giúp tụi mình nhé.";
    } finally {
      submit.disabled = false;
    }
  });

  // Nhạc nền: bật khi khách chạm mở thiệp
  const audio = $("bgm"), btn = $("musicBtn");
  if (!W.music) btn.style.display = "none"; else audio.src = W.music;
  // Chưa có file nhạc hoặc file hỏng thì ẩn nút, khỏi để khách bấm mà không nghe gì
  audio.addEventListener("error", () => { btn.style.display = "none"; });
  const play = () => audio.play().then(() => btn.classList.add("playing")).catch(() => {});
  btn.addEventListener("click", () => { if (audio.paused) play(); else { audio.pause(); btn.classList.remove("playing"); } });

  // Hiệu ứng xuất hiện từng phần tử khi cuộn tới
  const mark = (sel, type, step = 0.1) => document.querySelectorAll(sel).forEach((el) => {
    const i = [...el.parentNode.children].indexOf(el);
    el.classList.add("anim", type);
    el.style.setProperty("--d", `${(i % 6) * step}s`);
  });
  mark(".save", "down", 0);
  mark(".arch, .thanks, .env-back, .env-front", "fade", 0);
  mark(".env-photo", "up", 0.12);
  mark(".env-flowers, .panel-flowers", "zoom", 0.15);
  mark(".hero .names > *, .invite", "up", 0.2);
  mark(".panel, .feature, .calendar, .map", "zoom", 0);
  mark(".panel .title, .panel .caps, .panel .names > *, .when > *", "up");
  mark(".countdown-title, .countdown > div", "up");
  mark(".families > div:first-child", "left");
  mark(".families > div:last-child", "right");
  mark(".venue-sec > .title, .address, .rsvp > :not(.arch), .gallery-sec > :not(.gallery), .thanks-text > *", "up");
  mark(".gallery img", "zoom", 0);
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });

  // Màn mở đầu: chạm để mở phong bì
  const intro = $("intro");
  const openCard = () => {
    if (intro.classList.contains("opening")) return;
    intro.classList.add("opening"); $("coverTap").textContent = "Đang mở...";
    setTimeout(() => { intro.classList.add("open"); document.body.classList.remove("locked"); }, 700);
    if (W.music) play();
    setTimeout(() => document.querySelectorAll(".anim").forEach((el) => io.observe(el)), 1500);
  };
  intro.addEventListener("click", openCard);
  intro.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(); } });
})();
