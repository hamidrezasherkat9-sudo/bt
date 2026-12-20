"use strict";

/* =========================================
   BAROOK TANDIS — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  /* -----------------------------------------
     PAGE LOADER
  ----------------------------------------- */

  const loader = $("#pageLoader");
  document.body.classList.add("loading");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("loaded");
      document.body.classList.remove("loading");
    }, 450);
  });

  // جلوگیری از باقی ماندن لودر در صورت تأخیر منابع
  setTimeout(() => {
    loader?.classList.add("loaded");
    document.body.classList.remove("loading");
  }, 2500);


  /* -----------------------------------------
     HEADER SCROLL
  ----------------------------------------- */

  const header = $("#siteHeader");

  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 30);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });


  /* -----------------------------------------
     MOBILE MENU
  ----------------------------------------- */

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("open");
      menuToggle?.classList.remove("active");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (
      mainNav?.classList.contains("open") &&
      !mainNav.contains(event.target) &&
      !menuToggle?.contains(event.target)
    ) {
      mainNav.classList.remove("open");
      menuToggle?.classList.remove("active");
    }
  });


  /* -----------------------------------------
     ACTIVE NAVIGATION
  ----------------------------------------- */

  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navLinks.forEach(link => {
        const target = link.getAttribute("href");
        link.classList.toggle("active", target === `#${entry.target.id}`);
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => navObserver.observe(section));


  /* -----------------------------------------
     COLLECTION FILTER
  ----------------------------------------- */

  const filterButtons = $$(".filter-button");
  const collectionCards = $$(".collection-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      collectionCards.forEach(card => {
        const category = card.dataset.category;
        const shouldShow = filter === "all" || category === filter;

        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });


  /* -----------------------------------------
     GALLERY LIGHTBOX
  ----------------------------------------- */

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxClose = $("#lightboxClose");

  const openLightbox = imageUrl => {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imageUrl;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("active");
    document.body.style.overflow = "";
  };

  $$(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const imageUrl = item.dataset.image;
      if (imageUrl) openLightbox(imageUrl);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLightbox();
  });


  /* -----------------------------------------
     CONTACT FORM
     نسخه فعلی نمایشی است و اطلاعات را ارسال
     واقعی نمی‌کند. اتصال بک‌اند بعداً انجام شود.
  ----------------------------------------- */

  const contactForm = $("#contactForm");
  const formFeedback = $("#formFeedback");
  const toast = $("#toast");

  const showToast = message => {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  };

  contactForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);

    const request = {
      id: Date.now(),
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      createdAt: new Date().toISOString()
    };

    // ذخیره محلی صرفاً برای نمایش دمو
    try {
      const savedRequests = JSON.parse(
        localStorage.getItem("barook_contact_requests") || "[]"
      );

      savedRequests.push(request);

      localStorage.setItem(
        "barook_contact_requests",
        JSON.stringify(savedRequests)
      );

      if (formFeedback) {
        formFeedback.textContent =
          "درخواست شما در نسخه نمایشی ثبت شد. برای ارسال واقعی باید فرم به سرور متصل شود.";
      }

      showToast("درخواست در نسخه نمایشی ثبت شد.");
      contactForm.reset();

    } catch (error) {
      if (formFeedback) {
        formFeedback.textContent =
          "ذخیره‌سازی در مرورگر امکان‌پذیر نبود.";
      }
    }
  });


  /* -----------------------------------------
     REVEAL ANIMATIONS
  ----------------------------------------- */

  const revealTargets = [
    ".section-heading",
    ".about-visual",
    ".about-content",
    ".collection-card",
    ".process-item",
    ".feature-image",
    ".feature-content",
    ".gallery-item",
    ".contact-copy",
    ".contact-form"
  ];

  revealTargets.forEach(selector => {
    $$(selector).forEach(element => element.classList.add("reveal"));
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  $$(".reveal").forEach(element => revealObserver.observe(element));


  /* -----------------------------------------
     LANGUAGE BUTTON
     آماده‌سازی ظاهری انتخاب زبان
  ----------------------------------------- */

  const languageButton = $("#languageButton");
  const languageLabel = $("#languageLabel");

  const languages = ["FA", "EN", "AR"];
  let languageIndex = 0;

  languageButton?.addEventListener("click", () => {
    languageIndex = (languageIndex + 1) % languages.length;

    const selectedLanguage = languages[languageIndex];
    languageLabel.textContent = selectedLanguage;

    if (selectedLanguage === "FA") {
      document.documentElement.lang = "fa";
      document.documentElement.dir = "rtl";
      showToast("زبان فارسی انتخاب شد.");
    } else if (selectedLanguage === "EN") {
      showToast("نسخه انگلیسی هنوز آماده نشده است.");
      languageLabel.textContent = "FA";
      languageIndex = 0;
    } else {
      showToast("نسخه عربی هنوز آماده نشده است.");
      languageLabel.textContent = "FA";
      languageIndex = 0;
    }
  });


  /* -----------------------------------------
     IMAGE FALLBACK
  ----------------------------------------- */

  $$("img").forEach(image => {
    image.addEventListener("error", () => {
      image.style.opacity = "0";
      image.style.background = "#d9d9d3";
    });
  });

});