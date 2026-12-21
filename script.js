(() => {
  const W = window.WEDDING;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const d = new Date(W.date);
  const pad = (n) => String(n).padStart(2, "0");
  const names = `${W.groom} &amp; ${W.bride}`;

  // Tên khách mời qua link: ?to=Anh%20Tuấn
  const to = new URLSearchParams(location.search).get("to");
  if (to) $("guestName").textContent = to;

  document.title = `Thiệp cưới ${W.groom} & ${W.bride}`;
  $("heroImg").src = W.heroImage;
  $("backdrop").style.backgroundImage = `url(${W.heroImage})`;
  $("heroDate").textContent = `${pad(d.getDate())} ${pad(d.getMonth() + 1)} ${String(d.getFullYear()).slice(2)}`;
  $("heroNames").innerHTML = names;
  $("footNames").innerHTML = names;

  const inv = W.invitation;
  $("invTitle").textContent = inv.title;
  $("invDate").textContent = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  $("invTime").textContent = inv.time;
  $("invPlace").textContent = inv.place;
  $("invAddress").textContent = inv.address;
  $("invMap").href = inv.map;

  const fam = (label, f) => `<div><h3>${label}</h3>${f.members.map((m) => `<p>${esc(m.label)}: <strong>${esc(m.name)}</strong></p>`).join("")}<p class="muted" style="margin-top:8px;font-size:14px">${esc(f.address)}</p></div>`;
  $("families").innerHTML = fam("NHÀ TRAI", W.families.groom) + fam("NHÀ GÁI", W.families.bride) + `
    <div class="couple">
      <p class="muted">Trân trọng báo tin Lễ Thành Hôn của con chúng tôi</p>
      <p class="couple-name script">${esc(W.groomFull)}</p>
      <p class="couple-role">${esc(W.groomRole)} <span class="script">&amp;</span> ${esc(W.brideRole)}</p>
      <p class="couple-name script">${esc(W.brideFull)}</p>
    </div>`;
  if (W.invitation.lunar) $("invLunar").textContent = `(${W.invitation.lunar})`;

  $("events").innerHTML = W.events.map((e) => `
    <div class="event">
      <h3>${esc(e.name)}</h3>
      <div class="time">${esc(e.time)}</div>
      <div><strong>${esc(e.date)}</strong></div>
      <p class="lunar">(${esc(e.lunar)})</p>
      <p class="venue">${esc(e.venue)}</p>
      <p class="muted">${esc(e.address)}</p>
      <a class="btn-outline" href="${esc(e.map)}" target="_blank" rel="noopener">Chỉ đường</a>
    </div>`).join("");

  $("timeline").innerHTML = W.timeline.map((t) => `
    <li><span class="t">${esc(t.time)}</span><div><h4>${esc(t.title)}</h4><p>${esc(t.desc)}</p></div></li>`).join("");
  $("dressText").textContent = W.dresscode.text;
  $("swatches").innerHTML = W.dresscode.colors.map((c) => `<span style="background:${esc(c)}"></span>`).join("");

  $("story").innerHTML = W.story.map((s) => `
    <div class="reveal"><img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy" />
      <p class="eyebrow">${esc(s.tag)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");

  $("gallery").innerHTML = W.gallery.map((src) => `<img src="${esc(src)}" alt="Ảnh cưới" loading="lazy" />`).join("");

  $("gifts").innerHTML = W.gifts.map((g) => `
    <div class="gift">
      <h3>${esc(g.role)}</h3>
      <div class="name">${esc(g.name)}</div>
      ${g.qr ? `<img src="${esc(g.qr)}" alt="QR ${esc(g.name)}" />` : ""}
      <p class="acc">${esc(g.account)} · ${esc(g.bank)}</p>
      <button class="btn-outline" data-copy="${esc(g.account)}">Sao chép STK</button>
    </div>`).join("");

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

  // Hiệu ứng cuộn
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
