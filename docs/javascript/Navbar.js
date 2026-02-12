const navbar = document.getElementById("navbar");

navbar.innerHTML = `
  <header id="siteHeader" class="fixed inset-x-0 top-0 z-50">
    <div id="navContainer" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div id="navBar" class="relative mt-5 flex items-center justify-between rounded-2xl px-3 py-3 transition-all duration-300">
        <a href="index.html" class="inline-flex items-center gap-3 shrink-0">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
            <i class="fa-solid fa-shield-halved"></i>
          </span>
          <span id="brandText" class="text-lg font-semibold tracking-tight text-slate-900">SR-22 Prime</span>
        </a>

        <nav class="hidden lg:flex items-center gap-1">
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="index.html">Home</a>
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="about.html">About</a>
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="sr-22-insurance.html">SR-22 Insurance</a>
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="faq.html">FAQ</a>
          <a class="navLink rounded-2xl px-4 py-2 text-sm font-semibold transition" href="contact.html">Contact</a>
        </nav>

        <button
          id="menuBtn"
          type="button"
          aria-label="Open menu"
          aria-expanded="false"
          class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15 transition hover:bg-[#002366]/15 active:scale-[0.98] lg:hidden"
        >
          <i class="fa-solid fa-bars text-base"></i>
        </button>
      </div>
    </div>
  </header>

  <div id="menuOverlay" class="fixed inset-0 z-[60] hidden bg-slate-950/35 backdrop-blur-sm opacity-0 transition-opacity duration-300"></div>

  <aside
    id="menuPanel"
    class="fixed right-0 top-0 z-[70] h-full w-[86%] max-w-sm translate-x-full bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-200 transition-transform duration-300 ease-out overflow-y-auto"
    aria-hidden="true"
  >
    <div class="flex items-center justify-between px-5 py-5">
      <a href="index.html" class="inline-flex items-center gap-3">
        <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
          <i class="fa-solid fa-shield-halved"></i>
        </span>
        <span class="text-base font-semibold tracking-tight text-slate-900">SR-22 Prime</span>
      </a>

      <button
        id="closeBtn"
        type="button"
        aria-label="Close menu"
        class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-700 ring-1 ring-slate-200 transition hover:bg-[#002366]/10 hover:text-[#002366] active:scale-[0.98]"
      >
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
    </div>

    <div class="px-5 pb-7">
      <div class="rounded-2xl bg-[#002366] p-5 text-white">
        <p class="text-sm font-semibold">SR-22 guidance, simplified</p>
        <p class="mt-1 text-sm text-white/80">Clean steps. Minimal clutter. Premium experience.</p>

        <div class="mt-4 flex flex-wrap gap-2">
          <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15">
            <i class="fa-solid fa-circle-check text-[#FFC107]"></i>
            Clear next steps
          </span>
          <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15">
            <i class="fa-solid fa-shield text-[#FFC107]"></i>
            State minimum focus
          </span>
        </div>
      </div>

      <nav class="mt-5">
        <ul class="space-y-2">
          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="index.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
                <i class="fa-solid fa-house"></i>
              </span>
              Home
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="about.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
                <i class="fa-solid fa-circle-info"></i>
              </span>
              About
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="sr-22-insurance.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
                <i class="fa-solid fa-file-lines"></i>
              </span>
              SR-22 Insurance
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="faq.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
                <i class="fa-solid fa-circle-question"></i>
              </span>
              FAQ
            </a>
          </li>

          <li>
            <a class="mNavLink flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
              href="contact.html">
              <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15">
                <i class="fa-solid fa-envelope"></i>
              </span>
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <div class="mt-5 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
        <div class="flex items-start gap-3">
          <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#002366] ring-1 ring-slate-200">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
          </span>
          <div class="min-w-0">
            <p class="text-sm font-semibold text-slate-900">VIP UI, minimal noise</p>
            <p class="mt-1 text-sm text-slate-600">Everything you need, nothing you don’t.</p>
          </div>
        </div>
      </div>
    </div>
  </aside>
`;

const navBar = document.getElementById("navBar");
const navContainer = document.getElementById("navContainer");
const brandText = document.getElementById("brandText");
const menuBtn = document.getElementById("menuBtn");
const navLinks = Array.from(document.querySelectorAll(".navLink"));
const mNavLinks = Array.from(document.querySelectorAll(".mNavLink"));

const currentPage = (() => {
  const p = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  return p.includes(".html") ? p : "index.html";
})();

const applyActiveLinks = () => {
  navLinks.forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const active = href === currentPage;

    a.classList.toggle("bg-[#002366]/10", active);
    a.classList.toggle("text-[#002366]", active);
    a.classList.toggle("ring-1", active);
    a.classList.toggle("ring-[#002366]/15", active);

    if (!active) {
      a.classList.add("text-slate-700");
      a.classList.remove("text-[#002366]");
      a.classList.add("hover:text-[#002366]");
      a.classList.add("hover:bg-[#002366]/5");
    } else {
      a.classList.remove("text-slate-700");
    }

    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  mNavLinks.forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const active = href === currentPage;

    a.classList.toggle("bg-[#002366]/5", active);
    a.classList.toggle("ring-[#002366]/20", active);

    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
};

const setTopStyle = () => {
  if (navContainer) navContainer.className = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-300";
  if (navBar) navBar.className = "relative mt-5 flex items-center justify-between rounded-2xl px-3 py-3 transition-all duration-300 bg-white/70 ring-1 ring-slate-200 shadow-sm shadow-slate-900/5 backdrop-blur";
  if (brandText) brandText.className = "text-lg font-semibold tracking-tight text-slate-900";
  if (menuBtn) menuBtn.className = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15 transition hover:bg-[#002366]/15 active:scale-[0.98] lg:hidden";
  applyActiveLinks();
};

const setScrolledStyle = () => {
  if (navContainer) navContainer.className = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 transition-all duration-300";
  if (navBar) navBar.className = "relative mt-2 flex items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-300 bg-white/90 ring-1 ring-slate-200 shadow-lg shadow-slate-900/5 backdrop-blur";
  if (brandText) brandText.className = "text-lg font-semibold tracking-tight text-slate-900";
  if (menuBtn) menuBtn.className = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#002366]/10 text-[#002366] ring-1 ring-[#002366]/15 transition hover:bg-[#002366]/15 active:scale-[0.98] lg:hidden";
  applyActiveLinks();
};

const menuBtnEl = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const overlay = document.getElementById("menuOverlay");
const panel = document.getElementById("menuPanel");

const lockScroll = () => {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
};

const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
};

const setMenuClosed = (immediate = false) => {
  if (!overlay || !panel) return;

  if (immediate) {
    overlay.style.transition = "none";
    panel.style.transition = "none";
  }

  overlay.classList.add("hidden");
  overlay.classList.add("opacity-0");
  overlay.classList.remove("opacity-100");

  panel.classList.add("translate-x-full");
  panel.classList.remove("translate-x-0");
  panel.style.transform = "translateX(100%)";
  panel.setAttribute("aria-hidden", "true");

  if (menuBtnEl) menuBtnEl.setAttribute("aria-expanded", "false");
  unlockScroll();

  if (immediate) {
    overlay.offsetHeight;
    panel.offsetHeight;
    overlay.style.transition = "";
    panel.style.transition = "";
  }
};

const openMenu = () => {
  if (!overlay || !panel) return;

  overlay.classList.remove("hidden");
  lockScroll();
  panel.setAttribute("aria-hidden", "false");
  if (menuBtnEl) menuBtnEl.setAttribute("aria-expanded", "true");

  requestAnimationFrame(() => {
    overlay.classList.remove("opacity-0");
    overlay.classList.add("opacity-100");
    panel.classList.remove("translate-x-full");
    panel.classList.add("translate-x-0");
    panel.style.transform = "translateX(0)";
  });
};

const closeMenu = () => {
  if (!overlay || !panel) return;

  overlay.classList.add("opacity-0");
  overlay.classList.remove("opacity-100");

  panel.classList.add("translate-x-full");
  panel.classList.remove("translate-x-0");
  panel.style.transform = "translateX(100%)";
  panel.setAttribute("aria-hidden", "true");

  if (menuBtnEl) menuBtnEl.setAttribute("aria-expanded", "false");
  unlockScroll();

  setTimeout(() => overlay.classList.add("hidden"), 300);
};

if (menuBtnEl) menuBtnEl.addEventListener("click", openMenu);
if (closeBtn) closeBtn.addEventListener("click", closeMenu);
if (overlay) overlay.addEventListener("click", closeMenu);
window.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

const applyNavState = () => {
  const atTop = window.scrollY <= 8;
  if (atTop) setTopStyle();
  else setScrolledStyle();
};

let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    applyNavState();
    ticking = false;
  });
};

window.addEventListener("scroll", onScroll, { passive: true });
applyActiveLinks();
applyNavState();
setMenuClosed(true);
