// AP Cybersecurity theme: red/blue team switch, decrypting headings and a capture-the-flag hunt.
// Only this course loads this file. Everything here is extra: the site works without it.
(function () {
  var body = document.body;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  // ---------- Red team / blue team switch ----------
  var clock = document.querySelector(".clock");
  if (clock) {
    var sw = document.createElement("div");
    sw.className = "cyb-team"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Team colors");
    sw.innerHTML = '<button type="button" data-team="red" title="Red team: attackers (pink and red)">Red team</button><button type="button" data-team="blue" title="Blue team: defenders (blue)">Blue team</button>';
    clock.parentNode.insertBefore(sw, clock);
    var setTeam = function (t) {
      body.classList.toggle("team-blue", t === "blue");
      sw.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.team === t ? "true" : "false"); });
      store.set("cyb-team", t);
    };
    setTeam(store.get("cyb-team") === "blue" ? "blue" : "red");
    sw.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setTeam(b.dataset.team); });
  }

  // ---------- Decrypting headings: scramble, then lock in left to right ----------
  var GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEFXZ$%&";
  function decrypt(el) {
    if (reduce || el.dataset.done || el.children.length) return;
    var text = el.textContent, n = text.length, frame = 0, total = Math.min(40, 12 + n);
    el.dataset.done = "1"; el.classList.add("cyb-decrypt"); el.setAttribute("aria-label", text);
    (function step() {
      var lock = Math.floor((frame / total) * n), html = "";
      for (var i = 0; i < n; i++) {
        var ch = text[i];
        if (i < lock || ch === " ") html += ch.replace(/&/g, "&amp;").replace(/</g, "&lt;");
        else html += '<span class="x" aria-hidden="true">' + GLYPHS[(Math.random() * GLYPHS.length) | 0].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</span>";
      }
      el.innerHTML = html;
      if (frame++ < total) requestAnimationFrame(function () { setTimeout(step, 28); });
      else el.textContent = text;
    })();
  }
  var heads = document.querySelectorAll(".page-head h1, .hero h1, .section-head h2");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { decrypt(e.target); io.unobserve(e.target); } }); });
    heads.forEach(function (h) { io.observe(h); });
  }

  // ---------- Capture the flag ----------
  // Five flags hide on five pages. Finding one saves it in this browser only.
  var FLAGS = [
    { id: "monitor", page: "/", where: ".console .panel-bar", hint: "Home: somewhere on the course monitor" },
    { id: "rules", page: "/start/", where: "#lab-agreement, .prose h2:last-of-type", hint: "Start here: near the agreement you sign" },
    { id: "toolkit", page: "/tools/", where: "main section h2, .prose h2", hint: "Tools: inside the toolkit" },
    { id: "firewall", page: "/unit-3/", where: ".page-head", hint: "Securing Networks: up in the banner" },
    { id: "exam", page: "/ap-exam/", where: ".prose h2:nth-of-type(2), .prose h2", hint: "AP Exam: between the headings" },
  ];
  var got = (store.get("cyb-flags") || "").split(",").filter(Boolean);
  var FLAG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3"/><path d="M5 4h12l-3 4 3 4H5"/></svg>';
  var toast = document.createElement("div"); toast.className = "cyb-toast"; toast.setAttribute("role", "status"); body.appendChild(toast);
  function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove("show"); }, 3200); }

  var foot = document.querySelector(".foot");
  var ctf = document.createElement("button");
  ctf.type = "button"; ctf.className = "cyb-ctf";
  function count() { ctf.innerHTML = '<span aria-hidden="true">⚑</span> Capture the flag: <b>' + got.length + "/" + FLAGS.length + "</b> found"; }
  count();
  if (foot) foot.appendChild(ctf);

  var dlg = null;
  function badge() {
    if (typeof HTMLDialogElement !== "function") return;
    if (!dlg) { dlg = document.createElement("dialog"); dlg.className = "cyb-badge"; body.appendChild(dlg); dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); }); }
    var all = got.length === FLAGS.length;
    dlg.innerHTML = '<div class="in">' +
      '<svg class="seal" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="cyb-seal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f43f5e"/><stop offset=".5" stop-color="#f831f7"/><stop offset=".5" stop-color="#38bdf8"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>' +
      '<path d="M60 6 L104 22 V54 C104 84 84 104 60 114 C36 104 16 84 16 54 V22 Z" fill="none" stroke="url(#cyb-seal)" stroke-width="5"/>' +
      (all ? '<path d="M40 60 L54 74 L82 44" fill="none" stroke="#4ade80" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' : '<text x="60" y="72" text-anchor="middle" font-size="30" font-family="Chakra Petch, sans-serif" font-weight="700" fill="#f831f7">' + got.length + "/" + FLAGS.length + "</text>") + "</svg>" +
      "<h3>" + (all ? "All flags captured" : "Capture the flag") + "</h3>" +
      "<p>" + (all ? "Good recon. You checked every corner, like an analyst on a real engagement. Show your teacher this screen." : "Five flags hide on this site. Look closely: they are small and faint. Found flags are saved in this browser only.") + "</p>" +
      "<ul>" + FLAGS.map(function (f) { return '<li class="' + (got.indexOf(f.id) >= 0 ? "got" : "") + '">' + f.hint + "</li>"; }).join("") + "</ul>" +
      '<p class="actions" style="justify-content:center"><button class="button" type="button" data-close>Back to the mission</button>' +
      (got.length ? ' <button class="button button-ghost" type="button" data-reset>Reset flags</button>' : "") + "</p></div>";
    var r = dlg.querySelector("[data-reset]");
    if (r) r.addEventListener("click", function () { got = []; store.set("cyb-flags", ""); count(); dlg.close(); location.reload(); });
    dlg.showModal();
  }
  ctf.addEventListener("click", badge);

  var here = body.dataset.page || location.pathname;
  FLAGS.forEach(function (f) {
    if (f.page !== here || got.indexOf(f.id) >= 0) return;
    var host = null;
    f.where.split(",").some(function (sel) { host = document.querySelector(sel.trim()); return !!host; });
    if (!host) host = document.querySelector("main");
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    var b = document.createElement("button");
    b.type = "button"; b.className = "cyb-flag"; b.innerHTML = FLAG_SVG; b.setAttribute("aria-label", "Hidden flag");
    b.style.right = "8px"; b.style.top = "6px";
    host.appendChild(b);
    b.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      got.push(f.id); store.set("cyb-flags", got.join(",")); count(); b.remove();
      say("FLAG{" + f.id + "} captured · " + got.length + "/" + FLAGS.length);
      if (got.length === FLAGS.length) setTimeout(badge, 700);
    });
  });
})();

// ---------- Hero: drifting mist + a target net (pink dots that link up; the cursor locks on) ----------
(function () {
  var hero = document.querySelector(".hero");
  if (!hero) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shade = hero.querySelector(".hero-shade");
  var after = shade ? shade.nextSibling : hero.firstChild;
  // Mist: three soft layers low in the hero, like the fog in the art. CSS animates them.
  var mist = document.createElement("div");
  mist.className = "cyb-mist"; mist.setAttribute("aria-hidden", "true");
  mist.innerHTML = "<i></i><i></i><i></i>";
  hero.insertBefore(mist, after);
  if (reduce || !window.HTMLCanvasElement) return;
  var c = document.createElement("canvas");
  c.className = "cyb-net"; c.setAttribute("aria-hidden", "true");
  hero.insertBefore(c, mist.nextSibling);
  var ctx = c.getContext("2d"), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var nodes = [], packets = [], mouse = { x: -999, y: -999 }, LINK = 160, LOCK = 120;
  function size() {
    W = hero.clientWidth; H = hero.clientHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var want = Math.round((W * H) / 18000);
    while (nodes.length < want) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, r: Math.random() < 0.18 ? 3 : 1.7, lock: 0 });
    nodes.length = want;
    nodes.forEach(function (n) { if (n.x > W) n.x = Math.random() * W; if (n.y > H) n.y = Math.random() * H; });
  }
  size(); window.addEventListener("resize", size);
  if ("ResizeObserver" in window) new ResizeObserver(function () { if (hero.clientWidth !== W || hero.clientHeight !== H) size(); }).observe(hero);
  hero.addEventListener("mousemove", function (e) { var b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  hero.addEventListener("mouseleave", function () { mouse.x = mouse.y = -999; });
  var visible = true;
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
  // Red team = pink, Blue team = blue (follows the team switch).
  var PAL = {
    red: { link: "248,49,247", hot: "254,200,250", dot: "rgba(254,127,254,0.75)", small: "rgba(248,49,247,0.5)", glow: "#f831f7" },
    blue: { link: "56,189,248", hot: "207,236,254", dot: "rgba(125,211,252,0.75)", small: "rgba(56,189,248,0.5)", glow: "#38bdf8" }
  };
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    var P = document.body.classList.contains("team-blue") ? PAL.blue : PAL.red;
    ctx.clearRect(0, 0, W, H);
    var i, j, a, b, dx, dy, d;
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i]; a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1;
      if (a.y < 0 || a.y > H) a.vy *= -1;
      var target = Math.hypot(a.x - mouse.x, a.y - mouse.y) < LOCK ? 1 : 0;
      a.lock += (target - a.lock) * 0.08;
    }
    for (i = 0; i < nodes.length; i++) for (j = i + 1; j < nodes.length; j++) {
      a = nodes[i]; b = nodes[j]; dx = a.x - b.x; dy = a.y - b.y; d = Math.sqrt(dx * dx + dy * dy);
      if (d > LINK) continue;
      var heat = Math.max(a.lock, b.lock);
      ctx.strokeStyle = "rgba(" + (heat > 0.3 ? P.hot : P.link) + "," + ((0.22 + 0.4 * heat) * (1 - d / LINK)) + ")";
      ctx.lineWidth = 0.8 + 0.6 * heat;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      if (packets.length < 22 && Math.random() < (heat > 0.3 ? 0.02 : 0.001)) packets.push({ a: a, b: b, t: 0, s: 0.008 + Math.random() * 0.012 });
    }
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      ctx.fillStyle = "rgba(8,8,15,0.45)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r + 1.6, 0, 6.283); ctx.fill();
      ctx.fillStyle = a.r > 2.5 ? P.dot : P.small;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
      if (a.lock > 0.05) {
        // Target lock: a bracket ring closes in on dots near the cursor.
        var rr = a.r + 4 + 8 * (1 - a.lock);
        ctx.strokeStyle = "rgba(" + P.hot + "," + (0.8 * a.lock) + ")"; ctx.lineWidth = 1;
        for (var q = 0; q < 4; q++) { ctx.beginPath(); ctx.arc(a.x, a.y, rr, q * 1.571 + 0.35, q * 1.571 + 1.22); ctx.stroke(); }
      }
    }
    for (i = packets.length - 1; i >= 0; i--) {
      var p = packets[i]; p.t += p.s;
      if (p.t >= 1) { packets.splice(i, 1); continue; }
      var x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
      ctx.fillStyle = "rgba(" + P.hot + ",0.85)"; ctx.shadowColor = P.glow; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(x, y, 2, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
    }
  }
  frame();
})();
