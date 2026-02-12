const footer = document.getElementById("footer");
footer.innerHTML = `
<footer class="bg-white">
  <div class="border-t border-slate-200">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <a href="index.html" class="inline-flex items-center gap-3">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#002366] text-white">
              <i class="fa-solid fa-shield-halved"></i>
            </span>
            <span class="text-lg font-semibold text-slate-900">SR-22 Insurance</span>
          </a>

          <p class="mt-4 max-w-sm text-sm text-slate-600">
            Premium clarity for SR-22. Simple guidance, clean steps, and support when you need it.
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a href="tel:1-844-328-0306"
               class="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-[#002366] ring-1 ring-slate-200 transition hover:bg-slate-100">
              <i class="fa-solid fa-phone"></i>
              1-844-328-0306
            </a>
            <a href="contact.html"
               class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC107] px-4 py-3 text-sm font-semibold text-[#002366] transition hover:opacity-95">
              <i class="fa-solid fa-envelope"></i>
              Contact
            </a>
          </div>

          <div class="mt-6 flex items-center gap-3 text-xs text-slate-500">
            <span class="inline-flex items-center gap-2 rounded-full bg-[#002366]/5 px-4 py-2 ring-1 ring-[#002366]/10 text-[#002366]">
              <i class="fa-solid fa-lock"></i>
              Secure experience
            </span>
            <span class="inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 ring-1 ring-slate-200">
              <i class="fa-solid fa-circle-check text-[#002366]"></i>
              Clear steps
            </span>
          </div>
        </div>

        <div class="lg:col-span-8">
          <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p class="text-sm font-semibold text-slate-900">Pages</p>
              <ul class="mt-4 space-y-3 text-sm">
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="index.html">Home</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="about.html">About</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="sr-22-insurance.html">SR-22 Insurance</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="faq.html">FAQ</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="contact.html">Contact</a></li>
              </ul>
            </div>

            <div>
              <p class="text-sm font-semibold text-slate-900">Guides</p>
              <ul class="mt-4 space-y-3 text-sm">
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="sr-22-insurance.html">SR-22 Basics</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="sr-22-insurance.html#non-owner">Non-owner SR-22</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="sr-22-insurance.html#sr22-vs-fr44">SR-22 vs FR-44</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="faq.html">Common Questions</a></li>
              </ul>
            </div>

            <div>
              <p class="text-sm font-semibold text-slate-900">Support</p>
              <ul class="mt-4 space-y-3 text-sm">
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="contact.html">Contact Support</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="faq.html">Help Center</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="contact.html#hours">Hours</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="contact.html#locations">Locations</a></li>
              </ul>
            </div>

            <div>
              <p class="text-sm font-semibold text-slate-900">Legal</p>
              <ul class="mt-4 space-y-3 text-sm">
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="#">Terms & Conditions</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="#">Privacy Policy</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="#">Legal Disclosures</a></li>
                <li><a class="text-slate-600 transition hover:text-[#002366]" href="#">Accessibility</a></li>
              </ul>
            </div>
          </div>

          <div class="mt-10 rounded-2xl bg-[#002366] p-6 text-white ring-1 ring-[#002366]/20">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p class="text-sm font-semibold">Need SR-22 help right now?</p>
                <p class="mt-1 text-xs text-white/80">Get quick support and clear next steps.</p>
              </div>
              <div class="flex flex-wrap gap-3">
                <a href="sr-22-insurance.html"
                   class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC107] px-5 py-3 text-sm font-semibold text-[#002366] transition hover:opacity-95">
                  Explore SR-22
                  <i class="fa-solid fa-arrow-right"></i>
                </a>
                <a href="tel:1-844-328-0306"
                   class="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/15">
                  Call
                  <i class="fa-solid fa-phone"></i>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

    <div class="bg-slate-50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs text-slate-500">
            © 2010-2026 SR-22 Insurance. All rights reserved.
          </p>

          <div class="flex flex-wrap items-center gap-3">
            <a href="#" class="text-xs font-semibold text-slate-500 transition hover:text-[#002366]">Cookie Preferences</a>
            <span class="text-slate-300">•</span>
            <a href="#" class="text-xs font-semibold text-slate-500 transition hover:text-[#002366]">Do Not Sell or Share My Personal Information</a>
          </div>

          <div class="flex items-center gap-2">
            <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-slate-200 text-slate-700 transition hover:bg-slate-100">
              <i class="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-slate-200 text-slate-700 transition hover:bg-slate-100">
              <i class="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-slate-200 text-slate-700 transition hover:bg-slate-100">
              <i class="fa-brands fa-instagram"></i>
            </a>
            <a href="#" class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-slate-200 text-slate-700 transition hover:bg-slate-100">
              <i class="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        <div class="mt-4 text-xs text-slate-500 leading-relaxed">
          Product offerings, coverages, payment plans, discounts, and features are subject to verification and vary by state and program. Individual experience may vary. Rates and potential savings are subject to qualifications and vary by state and program.
        </div>
      </div>
    </div>
  </div>
</footer>

`;
