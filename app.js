/* Ajay Gupta website: fills sections from data.js, menu, scroll effects,
   enquiry form, UPI, app install, offline. Content lives in data.js. */
(function () {
  const S = window.SITE || {};
  const IG_DM = "https://ig.me/m/ajay_fitnesscoach3010";
  const root = document.documentElement;
  root.classList.add("js");

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (isStandalone) root.classList.add("standalone");
  const ua = navigator.userAgent || "";
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isPhone = /Android|iPhone|iPad|iPod/.test(ua) || isIOS;

  const wa = String(S.whatsapp || "").replace(/\D/g, "");
  const hasWA = wa.length >= 10;

  /* ---------- Packages ---------- */
  const plans = $("#plans");
  const planSelect = $("#planSelect");
  (S.packages || []).forEach((p) => {
    const el = document.createElement("article");
    el.className = "plan reveal" + (p.featured ? " plan-feat" : "");
    el.innerHTML =
      (p.tag ? `<span class="plan-tag">${esc(p.tag)}</span>` : "") +
      `<span class="plan-len">${esc(p.length)}</span>` +
      `<h3>${esc(p.name)}</h3>` +
      (p.price ? `<div class="plan-price">${esc(p.price)}</div>` : `<div class="plan-price ask">Ask for price</div>`) +
      `<ul>${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` +
      `<button class="btn ${p.featured ? "btn-lime" : "btn-ghost"}" type="button">Enquire about this</button>`;
    el.querySelector("button").addEventListener("click", () => pickPlan(p.name));
    plans.appendChild(el);
    const opt = document.createElement("option");
    opt.textContent = p.name + " (" + p.length + ")";
    opt.value = p.name;
    planSelect.insertBefore(opt, planSelect.lastElementChild);
  });
  planSelect.value = "Not sure yet";

  function pickPlan(name) {
    planSelect.value = name;
    $("#contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#enquiry [name=name]").focus({ preventScroll: true }), 600);
  }

  /* ---------- Client stories ---------- */
  const stories = $("#clientStories");
  if ((S.clientStories || []).length) {
    S.clientStories.forEach((c) => {
      const el = document.createElement("article");
      el.className = "story reveal";
      el.innerHTML =
        `<div class="story-pics"><img src="${esc(c.before)}" alt="${esc(c.name)} before" loading="lazy"><img src="${esc(c.after)}" alt="${esc(c.name)} after" loading="lazy"><span>Before</span><span>After</span></div>` +
        `<div class="story-body"><b>${esc(c.result)}</b><h4>${esc(c.name)}</h4><p>${esc(c.story)}</p></div>`;
      stories.appendChild(el);
    });
  } else {
    stories.innerHTML =
      `<div class="empty reveal"><div><h4>Client stories are coming here</h4>` +
      `<p>Real before-and-after results from Ajay's clients will be shared here, with their permission. For now, see the "Results Speak" highlight on his Instagram.</p></div>` +
      `<a class="btn btn-ghost" href="https://www.instagram.com/ajay_fitnesscoach3010/" target="_blank" rel="noopener">See on Instagram</a></div>`;
  }

  /* ---------- Testimonials ---------- */
  const reviews = $("#reviews");
  if ((S.testimonials || []).length) {
    S.testimonials.forEach((t) => {
      const el = document.createElement("figure");
      el.className = "review reveal";
      el.innerHTML = `<p>${esc(t.text)}</p><footer><b>${esc(t.name)}</b>${t.detail ? `<span>${esc(t.detail)}</span>` : ""}</footer>`;
      reviews.appendChild(el);
    });
  } else {
    reviews.innerHTML =
      `<div class="empty reveal"><div><h4>Trained with Ajay?</h4>` +
      `<p>Share your experience. Your review will help others take their first step.</p></div>` +
      `<a class="btn btn-lime" href="${hasWA ? "https://wa.me/" + wa + "?text=" + encodeURIComponent("Hi Ajay, here is my review: ") : IG_DM}" target="_blank" rel="noopener">Send your review</a></div>`;
  }

  /* ---------- WhatsApp card ---------- */
  if (hasWA) {
    const card = $("#waCard");
    card.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent("Hi Ajay, I saw your website. I want to start my fitness journey.");
    $("#waNumber").textContent = "+" + wa.replace(/^(\d{2})(\d{5})(\d+)$/, "$1 $2 $3");
    card.hidden = false;
  }

  /* ---------- UPI ---------- */
  const pay = $("#pay");
  if (S.upi) {
    // QR + Copy only: UPI apps often block "open UPI app" links for personal IDs
    $("#upiId").textContent = S.upi;
    const copyBtn = $("#copyUpi");
    copyBtn.addEventListener("click", async () => {
      const ok = await copyText(S.upi);
      copyBtn.textContent = ok ? "Copied" : "Copy failed";
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 2000);
    });
  } else {
    pay.hidden = true;
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      ta.remove(); return ok;
    }
  }

  /* ---------- Enquiry form ---------- */
  const form = $("#enquiry");
  const note = $("#formNote");
  const sendBtn = $("#sendBtn");
  function say(html, kind) { note.innerHTML = html; note.className = "form-note" + (kind ? " " + kind : ""); }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.name.value.trim();
    const phoneDigits = f.phone.value.replace(/\D/g, "");
    f.name.setAttribute("aria-invalid", String(!name));
    f.phone.setAttribute("aria-invalid", String(phoneDigits.length < 10 || phoneDigits.length > 13));
    if (!name) { say("Please write your name.", "err"); f.name.focus(); return; }
    if (phoneDigits.length < 10 || phoneDigits.length > 13) { say("Please write a valid mobile number.", "err"); f.phone.focus(); return; }

    const data = { name, phone: f.phone.value.trim(), goal: f.goal.value, mode: f.mode.value, plan: f.plan.value, message: f.message.value.trim() };
    const text =
      "Hi Ajay, I want to start coaching.\n" +
      "Name: " + data.name + "\nMobile: " + data.phone + "\nGoal: " + data.goal +
      "\nTraining: " + data.mode + "\nPackage: " + data.plan + (data.message ? "\nMessage: " + data.message : "");

    if (hasWA) {
      window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      say("WhatsApp is opening with your message. Press send there.", "ok");
      return;
    }

    if (S.enquiryEmail) {
      sendBtn.disabled = true; say("Sending...");
      try {
        const r = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(S.enquiryEmail), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.assign({ _subject: "New enquiry from your website: " + data.name, _template: "table", _captcha: "false" }, data)),
        });
        if (!r.ok) throw new Error(String(r.status));
        form.reset(); planSelect.value = "Not sure yet";
        say("Thank you! Ajay will contact you soon.", "ok");
      } catch (_) {
        say('Could not send right now. Please message Ajay on <a href="' + IG_DM + '" target="_blank" rel="noopener">Instagram</a>.', "err");
      } finally { sendBtn.disabled = false; }
      return;
    }

    // No WhatsApp or email set: copy the message and hand over to Instagram chat
    const copied = await copyText(text);
    say((copied ? "Your message is copied. " : "") +
      '<a class="btn btn-lime btn-sm" href="' + IG_DM + '" target="_blank" rel="noopener">Open Instagram chat</a> ' +
      (copied ? "and paste it there." : "and send your goal to Ajay."), "ok");
  });
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") e.target.removeAttribute("aria-invalid"); });

  /* ---------- Year ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Menu ---------- */
  const menuBtn = $("#menuBtn");
  const nav = $("#nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Header line, floating button, active link ---------- */
  const top = $(".top");
  const floatCta = $(".float-cta");
  const hero = $(".hero");
  const contact = $("#contact");
  let contactVisible = false;
  function onScroll() {
    top.classList.toggle("scrolled", window.scrollY > 8);
    if (floatCta && hero) floatCta.classList.toggle("show", hero.getBoundingClientRect().bottom < 0 && !contactVisible);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    items.forEach((el) => io.observe(el));
    new IntersectionObserver((entries) => { contactVisible = entries[0].isIntersecting; onScroll(); }).observe(contact);

    const links = [...nav.querySelectorAll("a")];
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
  } else {
    items.forEach((el) => el.classList.add("in"));
  }
  onScroll();

  /* ---------- App install ---------- */
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; });
  window.addEventListener("appinstalled", () => { deferredPrompt = null; root.classList.add("standalone"); });

  const sheet = $("#installSheet");
  function showHelp(which) {
    sheet.querySelectorAll(".how").forEach((el) => { el.hidden = which !== "both" && el.dataset.how !== which; });
    if (typeof sheet.showModal === "function") sheet.showModal(); else sheet.setAttribute("open", "");
  }
  document.querySelectorAll("[data-install]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const want = btn.dataset.install;
      if (want === "ios" || (!want && isIOS)) { showHelp("ios"); return; }
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try { await deferredPrompt.userChoice; } catch (_) { /* ignore */ }
        deferredPrompt = null;
        return;
      }
      showHelp(want === "android" ? "android" : "both");
    });
  });

  /* ---------- Offline + installable ---------- */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
  }
})();
