(() => {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = new Date(W.date);
  const pad = (n) => String(n).padStart(2, "0");
  // Trang của từng bên (nha-trai / nha-gai) do scripts/build-pages.mjs ghi vào <html data-side>
  const side = (W.sides || {})[document.documentElement.dataset.side || ""] || {};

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
  // Mỗi ảnh là đường dẫn, hoặc { src, position } khi ảnh ngang cần chọn phần được giữ lại trong khung dọc
  const featureImgs = (featureSrcs.length ? featureSrcs : [W.heroImage]).map((item, i) => {
    const { src, position } = typeof item === "string" ? { src: item } : item;
    const img = new Image();
    img.alt = "Ảnh cưới"; img.loading = "lazy"; img.src = src;
    if (position) img.style.objectPosition = position;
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
  // Nhà gái: tên cô dâu đứng trước; nhà trai: tên chú rể đứng trước
  const [first, second] = side.brideFirst ? [W.bride, W.groom] : [W.groom, W.bride];
  $("heroGroom").textContent = $("pGroom").textContent = first;
  $("heroBride").textContent = $("pBride").textContent = second;
  $("introNames").textContent = `${first} & ${second}`;
  const [role1, role2] = side.brideFirst ? [W.brideRole, W.groomRole] : [W.groomRole, W.brideRole];
  $("pRole1").textContent = role1 || "";
  $("pRole2").textContent = role2 || "";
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
  const [famLeft, famRight] = side.brideFirst ? [W.families.bride, W.families.groom] : [W.families.groom, W.families.bride];
  $("families").innerHTML = fam(famLeft) + `<span class="rule"></span>` + fam(famRight);

  const ceremony = { ...W.events[0], ...(side.ceremony || {}) };
  const party = { ...W.events[W.events.length - 1], ...(side.party || {}) };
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

  // Gửi xác nhận tham dự vào Google Form (cấu hình rsvpForm trong config.js)
  // Không tham dự thì ẩn phần chọn số người (nhóm bị tắt cũng không gửi kèm biểu mẫu)
  const syncGuests = () => {
    const attending = $("attendSelect").selectedIndex === 0;
    $("guestsSelect").disabled = !attending;
    $("guestsField").hidden = !attending;
  };
  $("rsvpForm").addEventListener("change", syncGuests);

  // Ô chọn tự dựng: danh sách mở ngay dưới ô (danh sách của hệ điều hành thì đè lên ô).
  // <select> gốc vẫn giữ giá trị để FormData gửi đi, chỉ bị ẩn khỏi màn hình.
  const enhanceSelect = (sel) => {
    const wrap = document.createElement("div");
    const btn = document.createElement("button");
    const list = document.createElement("ul");
    wrap.className = "dd";
    btn.type = "button"; btn.className = "dd-btn";
    btn.setAttribute("aria-labelledby", sel.getAttribute("aria-labelledby") || "");
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
    list.className = "dd-list"; list.setAttribute("role", "listbox"); list.hidden = true;
    list.setAttribute("aria-labelledby", sel.getAttribute("aria-labelledby") || "");
    const items = [...sel.options].map((opt, i) => {
      const li = document.createElement("li");
      li.textContent = opt.textContent; li.setAttribute("role", "option"); li.tabIndex = -1;
      li.addEventListener("click", () => choose(i));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(i); }
        if (e.key === "ArrowDown") { e.preventDefault(); items[Math.min(i + 1, items.length - 1)].focus(); }
        if (e.key === "ArrowUp") { e.preventDefault(); items[Math.max(i - 1, 0)].focus(); }
      });
      return li;
    });
    list.append(...items);
    const render = () => {
      btn.textContent = sel.options[sel.selectedIndex].textContent;
      items.forEach((li, i) => li.setAttribute("aria-selected", String(i === sel.selectedIndex)));
    };
    const toggle = (open) => {
      list.hidden = !open; btn.setAttribute("aria-expanded", String(open)); wrap.classList.toggle("open", open);
      if (open) items[sel.selectedIndex].focus();
    };
    const choose = (i) => {
      if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event("change", { bubbles: true })); }
      render(); toggle(false); btn.focus();
    };
    btn.addEventListener("click", () => toggle(list.hidden));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown") { e.preventDefault(); toggle(true); } });
    wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); toggle(false); btn.focus(); } });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) toggle(false); });
    sel.addEventListener("change", render);
    sel.form.addEventListener("reset", () => setTimeout(render));
    sel.classList.add("dd-native"); sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true");
    sel.after(wrap); wrap.append(btn, list);
    render();
  };
  enhanceSelect($("attendSelect"));
  enhanceSelect($("guestsSelect"));
  // Google Form không cho đọc phản hồi từ trang khác (no-cors), nên chỉ bắt được lỗi mạng, không bắt được lỗi phía Form
  // cfg: { action, <tên trường>: "entry.xxx" } trong config.js; chỉ gửi các trường có mã entry
  const isFormReady = (cfg) => /^https:\/\/docs\.google\.com\/forms\/.+\/formResponse$/.test((cfg && cfg.action) || "");
  const sendToGoogleForm = (cfg, data) => {
    if (!isFormReady(cfg)) return Promise.resolve(false);
    const body = new URLSearchParams();
    Object.keys(data).forEach((k) => { if (k !== "action" && cfg[k]) body.append(cfg[k], data[k]); });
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
      await sendToGoogleForm(W.rsvpForm, data);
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

  // Gửi lời chúc vào Google Form riêng (cấu hình wishForm trong config.js); chưa cấu hình thì ẩn cả mục
  if (!isFormReady(W.wishForm)) $("wishSec").remove();

  // Sổ lưu bút: đọc câu trả lời của Form lời chúc từ Google Sheet đã "Xuất bản lên web" dạng CSV
  const parseCsv = (text) => {
    const rows = []; let row = [], cell = "", quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') quoted = false;
        else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  };
  const wishItem = (name, message) => {
    const li = document.createElement("li");
    const q = document.createElement("p"); q.className = "wish-text"; q.textContent = `“${message}”`;
    const by = document.createElement("p"); by.className = "wish-name"; by.textContent = name;
    li.append(q, by);
    return li;
  };
  // Hiện đúng 5 lời chúc, nhiều hơn thì khung có thanh cuộn
  const fitWishList = () => {
    const list = $("wishList"), items = list.children;
    if (items.length <= 5) { list.style.maxHeight = ""; return; }
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    const h = [...items].slice(0, 5).reduce((sum, li) => sum + li.offsetHeight, 0) + gap * 4.5;
    list.style.maxHeight = `${Math.round(h)}px`;
  };
  const showWish = (name, message, atTop = false) => {
    const list = $("wishList");
    if (atTop) list.prepend(wishItem(name, message)); else list.append(wishItem(name, message));
    list.hidden = false;
    fitWishList();
  };
  const loadWishes = async () => {
    const url = W.wishSheetCsv || "";
    if (!$("wishSec") || !/^https:\/\/docs\.google\.com\/spreadsheets\/.+output=csv/.test(url)) return;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // Cột của Sheet câu trả lời: Dấu thời gian, Họ và tên, Lời chúc. Mới nhất lên đầu.
      parseCsv(await res.text()).slice(1)
        .map((r) => [String(r[1] || "").trim().slice(0, 100), String(r[2] || "").trim().slice(0, 1000)])
        .filter(([name, message]) => name && message)
        .reverse()
        .forEach(([name, message]) => showWish(name, message));
    } catch (err) {
      console.error("Không tải được sổ lưu bút", err);
    }
  };
  loadWishes();
  $("wishForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, submit = form.querySelector("[type=submit]");
    const raw = Object.fromEntries(new FormData(form));
    const data = { name: String(raw.name || "").trim().slice(0, 100), message: String(raw.message || "").trim().slice(0, 1000) };
    if (!data.name || !data.message) { $("wishMsg").textContent = "Bạn nhập giúp tụi mình tên và lời chúc nhé."; return; }
    submit.disabled = true;
    $("wishMsg").textContent = "Đang gửi...";
    try {
      await sendToGoogleForm(W.wishForm, data);
      $("wishMsg").textContent = `Cảm ơn ${data.name} đã gửi lời chúc tới tụi mình!`;
      // Sheet xuất bản cập nhật chậm vài phút, nên hiện ngay lời chúc vừa gửi ở đầu danh sách
      showWish(data.name, data.message, true);
      $("wishList").scrollTop = 0;
      form.reset();
    } catch (err) {
      console.error("Gửi lời chúc thất bại", err);
      $("wishMsg").textContent = "Chưa gửi được, bạn kiểm tra mạng rồi bấm gửi lại giúp tụi mình nhé.";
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
