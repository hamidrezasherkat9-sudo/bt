
/* =====================================
   BAROOK TANDIS - GLOBAL CONTACT WIDGET
===================================== */

// فقط این سه مقدار را تغییر بده
const BAROOK_CONTACT = {
  phone: "+989125408364",
  whatsapp: "989125408364",
  bale: "989125408364"
};

(() => {
  // جلوگیری از ایجاد دوباره آیکون
  if (document.getElementById("barookContactWidget")) return;

  const widget = document.createElement("div");

  widget.id = "barookContactWidget";
  widget.className = "contact-widget";

  widget.innerHTML = `
    <div class="contact-panel" id="barookContactPanel">

      <button class="contact-close" id="barookContactClose"
        aria-label="بستن">×</button>

      <div class="contact-panel-header">
        <strong>ارتباط با باروک تندیس</strong>
        <p>از طریق یکی از راه‌های زیر با ما در ارتباط باشید.</p>
      </div>

      <a class="contact-option"
         href="tel:${BAROOK_CONTACT.phone}">
        <span class="contact-icon"
          style="background:#e8f5ec;color:#21834b">
          <svg viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z"/>
          </svg>
        </span>
        <span>
          <strong>تماس تلفنی</strong>
          <small>تماس مستقیم با ما</small>
        </span>
      </a>

      <a class="contact-option"
         href="https://wa.me/${BAROOK_CONTACT.whatsapp}"
         target="_blank" rel="noopener">
        <span class="contact-icon"
          style="background:#e5f5ed;color:#168653">
          <svg viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8">
            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/>
            <path d="M9 8.5c.3-.5.6-.5.9-.1l.8 1.5c.2.3.1.6-.1.8l-.5.6c.7 1.2 1.5 2 2.7 2.6l.6-.6c.2-.2.5-.3.8-.1l1.4.7c.4.2.4.6.2.9-.4.7-1.1 1-1.8 1-2.6-.2-6.6-3.8-6.8-6.4-.1-.4.5-.9 1.8-.9Z"/>
          </svg>
        </span>
        <span>
          <strong>واتساپ</strong>
          <small>گفت‌وگوی آنلاین</small>
        </span>
      </a>

      <a class="contact-option"
         href="https://ble.ir/${BAROOK_CONTACT.bale}"
         target="_blank" rel="noopener">
        <span class="contact-icon"
          style="background:#e9efff;color:#244fc5">
          <svg viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.8">
            <path d="m21 3-7.2 18-3.5-7.3L3 10.2 21 3Z"/>
            <path d="m10.3 13.7 4.5-4.5"/>
          </svg>
        </span>
        <span>
          <strong>پیام‌رسان بله</strong>
          <small>ارسال پیام به ما</small>
        </span>
      </a>

    </div>

    <button class="contact-toggle"
      id="barookContactToggle"
      aria-label="راه‌های ارتباطی"
      aria-expanded="false"
      aria-controls="barookContactPanel">

      <svg id="barookContactIcon"
        viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>
      </svg>
    </button>
  `;

  document.body.appendChild(widget);

  const toggle = widget.querySelector("#barookContactToggle");
  const close = widget.querySelector("#barookContactClose");
  const icon = widget.querySelector("#barookContactIcon");

  function setOpen(open) {
    widget.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));

    icon.innerHTML = open
      ? '<path d="M18 6 6 18M6 6l12 12"/>'
      : '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>';
  }

  toggle.addEventListener("click", () => {
    setOpen(!widget.classList.contains("open"));
  });

  close.addEventListener("click", () => setOpen(false));

  document.addEventListener("click", event => {
    if (!widget.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setOpen(false);
  });
})();
