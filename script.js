(() => {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = new Date(W.date);
  const pad = (n) => String(n).padStart(2, "0");

  // Tên khách mời qua link: ?to=Anh%20Tuấn
  const to = new URLSearchParams(location.search).get("to");
  if (to) $("guestName").textContent = to;

  // Ngày giờ theo giờ Việt Nam (không phụ thuộc múi giờ máy khách)
  const vn = new Date(d.getTime() + 7 * 3600e3);
  const day = vn.getUTCDate(), month = vn.getUTCMonth() + 1, year = vn.getUTCFullYear();
  const weekday = ["CHỦ NHẬT", "THỨ HAI", "THỨ BA", "THỨ TƯ", "THỨ NĂM", "THỨ SÁU", "THỨ BẢY"][vn.getUTCDay()];

  document.title = `Thiệp cưới ${W.groom} & ${W.bride}`;
  $("heroImg").src = W.heroImage;
  $("featureImg").src = W.featureImage || W.gallery[0] || W.heroImage;
  $("thanksImg").src = W.thanksImage || W.heroImage;
  $("heroGroom").textContent = $("pGroom").textContent = W.groom;
  $("heroBride").textContent = $("pBride").textContent = W.bride;
  $("pGroomRole").textContent = W.groomRole || "";
  $("pBrideRole").textContent = W.brideRole || "";
  $("heroDate").textContent = `${pad(day)} . ${pad(month)} . ${year}`;
  $("introNames").textContent = `${W.groom} & ${W.bride}`;
  $("footNames").textContent = `${W.groom} & ${W.bride}`;

  const fam = (label, f) => `<div><h3>${label}</h3>${f.members.map((m) => `<p><small>${esc(m.label)}</small>${esc(m.name)}</p>`).join("")}<p class="addr">${esc(f.address)}</p></div>`;
  $("families").innerHTML = fam("NHÀ TRAI", W.families.groom) + `<span class="rule"></span>` + fam("NHÀ GÁI", W.families.bride);

  const [ceremony, party] = [W.events[0], W.events[W.events.length - 1]];
  const when = (e, lead) => `
    <div class="when">
      ${lead ? `<p class="caps">${lead}</p>` : ""}
      <p class="time">VÀO LÚC ${esc(e.time)}</p>
      <div class="date-row"><span>${weekday}</span><b>${pad(day)}</b><span>THÁNG ${pad(month)}</span></div>
      <p>NĂM ${year}</p>
      ${e.lunar ? `<p class="lunar">(${esc(e.lunar)})</p>` : ""}
    </div>`;
  $("ceremony").innerHTML = when(ceremony, `${esc(ceremony.name)} ĐƯỢC CỬ HÀNH<br />TẠI ${esc(ceremony.venue)}`);
  $("party").innerHTML = when(party);

  // Lịch tháng (tuần bắt đầu từ Thứ Hai), đánh dấu ngày cưới
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate();
  $("calendar").innerHTML = `<h4>THÁNG ${pad(month)} · ${year}</h4><div class="cal-grid">` +
    ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((x) => `<span class="dow">${x}</span>`).join("") +
    "<span></span>".repeat(offset) +
    Array.from({ length: total }, (_, i) => `<span${i + 1 === day ? ' class="on"' : ""}>${i + 1}</span>`).join("") + "</div>";

  const inv = W.invitation;
  const stamp = (t) => t.toISOString().replace(/[-:]|\.\d{3}/g, "");
  $("addCal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(`Đám cưới ${W.groom} & ${W.bride}`)}` +
    `&dates=${stamp(d)}/${stamp(new Date(d.getTime() + 3 * 3600e3))}` +
    `&location=${encodeURIComponent(`${inv.place}, ${inv.address}`)}`;

  $("invPlace").textContent = inv.place;
  $("invAddress").textContent = inv.address;
  $("invMap").href = inv.map;
  $("mapFrame").src = `https://maps.google.com/maps?q=${encodeURIComponent(inv.mapQuery || `${inv.place.replace(/\s*\(.*\)/, "")}, ${inv.address}`)}&z=16&output=embed`;

  $("timeline").innerHTML = W.timeline.map((t) => `
    <li><span class="t">${esc(t.time)}</span><div><h4>${esc(t.title)}</h4><p>${esc(t.desc)}</p></div></li>`).join("");
  $("dressText").textContent = W.dresscode.text;
  $("swatches").innerHTML = W.dresscode.colors.map((c) => `<span style="background:${esc(c)}"></span>`).join("");

  $("story").innerHTML = W.story.map((s) => `
    <div><figure><img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy" /></figure>
      <p class="eyebrow">${esc(s.tag)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");

  $("gallery").innerHTML = W.gallery.map((src) => `<img src="${esc(src)}" alt="Ảnh cưới" loading="lazy" />`).join("");

  $("gifts").innerHTML = W.gifts.map((g) => `
    <div class="gift">
      <h3>${esc(g.role)}</h3>
      <div class="name">${esc(g.name)}</div>
      ${g.qr ? `<img src="${esc(g.qr)}" alt="QR ${esc(g.name)}" />` : ""}
      <p class="acc">${esc(g.account)} · ${esc(g.bank)}</p>
      <button class="btn-cream" data-copy="${esc(g.account)}">Sao chép STK</button>
    </div>`).join("");

  // Màn mở đầu: chạm để mở phong bì
  const intro = $("intro");
  let startAnims = () => {};
  const openCard = () => {
    if (intro.classList.contains("open")) return;
    intro.classList.add("open"); document.body.classList.remove("locked"); document.body.classList.add("opened");
    setTimeout(() => startAnims(), 900);
  };
  intro.addEventListener("click", openCard);
  intro.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(); } });

  // Countdown
  const tick = () => {
    let diff = Math.max(0, d - new Date()) / 1000;
    $("cdD").textContent = Math.floor(diff / 86400);
    $("cdH").textContent = Math.floor((diff % 86400) / 3600);
    $("cdM").textContent = Math.floor((diff % 3600) / 60);
    $("cdS").textContent = Math.floor(diff % 60);
  };
  tick(); setInterval(tick, 1000);

  // Toast + copy
  const toast = (msg) => { const t = $("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2000); };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (b) navigator.clipboard?.writeText(b.dataset.copy).then(() => toast("Đã sao chép số tài khoản"));
  });

  // Lightbox
  const lb = $("lightbox");
  $("gallery").addEventListener("click", (e) => { if (e.target.tagName === "IMG") { lb.querySelector("img").src = e.target.src; lb.classList.add("open"); } });
  lb.addEventListener("click", () => lb.classList.remove("open"));

  // Gửi dữ liệu form (Google Sheets nếu có formEndpoint)
  const send = async (type, data) => {
    if (!W.formEndpoint) return;
    try { await fetch(W.formEndpoint, { method: "POST", mode: "no-cors", body: JSON.stringify({ type, ...data, at: new Date().toISOString() }) }); } catch (_) {}
  };

  $("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    await send("rsvp", data);
    $("rsvpMsg").textContent = `Cảm ơn ${data.name}! Tụi mình đã nhận được xác nhận của bạn.`;
    e.target.reset();
  });

  // Lời chúc
  const KEY = "wedding-wishes";
  const local = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (_) { return []; } };
  const renderWishes = () => {
    $("wishes").innerHTML = [...local(), ...W.wishes].map((w) =>
      `<div class="wish"><p>“${esc(w.text)}”</p><footer>${esc(w.name)}</footer></div>`).join("");
  };
  renderWishes();
  $("wishForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    try { localStorage.setItem(KEY, JSON.stringify([data, ...local()])); } catch (_) {}
    await send("wish", data);
    renderWishes(); e.target.reset(); toast("Cảm ơn lời chúc của bạn ❤");
  });

  // Nhạc nền
  const audio = $("bgm"), btn = $("musicBtn"), hint = $("hint");
  if (!W.music) { btn.style.display = "none"; hint.style.display = "none"; }
  else audio.src = W.music;
  const setPlaying = (p) => { btn.classList.toggle("playing", p); btn.textContent = p ? "♪" : "✕"; };
  const toggle = () => { audio.paused ? audio.play().then(() => setPlaying(true)).catch(() => {}) : (audio.pause(), setPlaying(false)); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); hint.classList.add("hide"); toggle(); });
  const firstTouch = () => { hint.classList.add("hide"); if (W.music && audio.paused) toggle(); };
  document.addEventListener("click", firstTouch, { once: true });
  document.addEventListener("touchstart", firstTouch, { once: true });

  // Hiệu ứng xuất hiện từng phần tử khi cuộn tới (bắt đầu sau khi mở phong bì)
  const mark = (sel, type, step = 0.1) => document.querySelectorAll(sel).forEach((el) => {
    const i = [...el.parentNode.children].indexOf(el);
    el.classList.add("anim", type);
    el.style.setProperty("--d", `${(i % 6) * step}s`);
  });
  mark(".hero-names > .eyebrow, .hero-names .names > *, .hero-date, .invite", "up", 0.18);
  mark(".panel, .feature, .calendar, .map, .form, .heart", "zoom", 0);
  mark(".panel-title, .panel > .caps, .panel .names > *, .when > *, .countdown > div, #addCal", "up");
  mark(".families > div:first-child, .timeline li:nth-child(odd)", "left");
  mark(".families > div:last-child, .timeline li:nth-child(even)", "right");
  mark(".panel-flowers, .swatches span, .gallery img", "zoom", 0.15);
  mark(".sec > .title, .sec > .eyebrow, .sec > .note, .sec > .venue, .sec > .address, .sec > .btn, .story > div, .gift, .thanks-text > *", "up");
  mark(".thanks, .signoff", "fade", 0);
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  startAnims = () => document.querySelectorAll(".anim").forEach((el) => io.observe(el));
})();
