/* Barook Tandis — FA / EN / AR switcher for index.html
   Keys are direct text fragments (whitespace and ZWNJ ignored when matching).
   Value: [English, Arabic]. */
(() => {
  const D = {
    "باروک تندیس": ["Barook Tandis", "باروك تاندیس"],
    "خانه": ["Home", "الرئيسية"],
    "داستان ما": ["Our Story", "قصتنا"],
    "مجموعه آثار": ["Collections", "المجموعات"],
    "فرآیند ساخت": ["Process", "مراحل الصنع"],
    "گالری": ["Gallery", "المعرض"],
    "تماس": ["Contact", "تواصل"],
    "سفارش اختصاصی": ["Custom Order", "طلب خاص"],
    "استودیو طراحی و ساخت آثار هنری": ["Art design & fabrication studio", "استوديو تصميم وتصنيع الأعمال الفنية"],
    "تهران ایران": ["Tehran, Iran", "طهران، إيران"],
    "هنر، فراتر از یک شیء": ["Art, beyond the object", "الفن يتجاوز الشيء"],
    "به فرم": ["Give", "امنح"],
    "جان": ["form", "الشكل"],
    "ببخش.": ["a soul.", "روحاً."],
    "ما به اشیا فقط شکل نمی‌دهیم؛ به ایده‌ها هویت می‌بخشیم.": ["We don't only shape objects; we give ideas their identity.", "نحن لا نشكّل الأشياء فحسب، بل نمنح الأفكار هويتها."],
    "باروک تندیس، جایی برای تلاقی هنر، طراحی و ساخت دقیق است.": ["Barook Tandis is where art, design and precise craft meet.", "باروك تاندیس مكان يلتقي فيه الفن والتصميم والصناعة الدقيقة."],
    "کشف مجموعه آثار": ["Explore Collections", "استكشف المجموعات"],
    "داستان باروک": ["Our Story", "قصة باروك"],
    "فرم، ماده، معنا": ["Form, material, meaning", "الشكل والمادة والمعنى"],
    "طراحی متفاوت، ماندگاری همیشگی": ["Distinct design, lasting presence", "تصميم مختلف، حضور دائم"],
    "ما به جزئیات": ["We believe in", "نؤمن"],
    "اعتقاد داریم.": ["details.", "بالتفاصيل."],
    "هر اثر، از یک ایده آغاز می‌شود؛ با انتخاب درست متریال شکل می‌گیرد و با دقت در جزئیات به چیزی فراتر از یک محصول تبدیل می‌شود.": ["Every piece begins as an idea, takes shape through the right material, and through care for detail becomes more than a product.", "كل عمل يبدأ بفكرة، ويتشكل بالمادة الصحيحة، ويتحول بعناية بالتفاصيل إلى ما هو أبعد من منتج."],
    "۰۱ / درباره باروک": ["01 / About Barook", "٠١ / عن باروك"],
    "ما فقط نمی‌سازیم؛": ["We don't just build;", "نحن لا نصنع فقط،"],
    "خلق می‌کنیم.": ["we create.", "بل نبدع."],
    "نگاهی تازه به طراحی، هنر و ساخت؛ برای کسانی که به معمولی بودن قانع نیستند.": ["A fresh view of design, art and making, for those who won't settle for ordinary.", "نظرة جديدة إلى التصميم والفن والصناعة، لمن لا يقنعون بالعادي."],
    "باور داریم یک اثر خوب، پیش از آنکه دیده شود، باید احساس شود.": ["We believe a good piece must be felt before it is seen.", "نؤمن بأن العمل الجيد يجب أن يُحَسّ قبل أن يُرى."],
    "باروک تندیس با تمرکز بر طراحی خلاقانه و اجرای دقیق، تلاش می‌کند میان زیبایی‌شناسی، کیفیت ساخت و هویت هر سفارش تعادل ایجاد کند. از ایده اولیه تا محصول نهایی، هر مرحله با توجه به شخصیت اثر پیش می‌رود.": ["Barook Tandis focuses on creative design and precise execution, balancing aesthetics, craftsmanship and the identity of every commission. From the first idea to the final piece, each stage follows the character of the work.", "يركز باروك تاندیس على التصميم الإبداعي والتنفيذ الدقيق، ويسعى إلى الموازنة بين الجمال وجودة الصنع وهوية كل طلب. من الفكرة الأولى حتى القطعة النهائية، تسير كل مرحلة وفق شخصية العمل."],
    "نگاه خلاقانه": ["Creative vision", "رؤية إبداعية"],
    "ساخت دقیق": ["Precise making", "صناعة دقيقة"],
    "طراحی ماندگار": ["Lasting design", "تصميم خالد"],
    "بیشتر": ["Learn", "اعرف"],
    "بدانید": ["more", "المزيد"],
    "۰۲ / منتخب آثار": ["02 / Selected Works", "٠٢ / أعمال مختارة"],
    "فرم‌هایی برای": ["Forms made", "أشكال صُنعت"],
    "به‌یادماندن.": ["to be remembered.", "لتبقى في الذاكرة."],
    "هر مجموعه، دنیای مخصوص به خودش را دارد. آثار ما را کشف کنید.": ["Each collection has its own world. Discover our works.", "لكل مجموعة عالمها الخاص. اكتشف أعمالنا."],
    "درخواست مشاوره": ["Request a consultation", "اطلب استشارة"],
    "همه آثار": ["All works", "كل الأعمال"],
    "تندیس و مجسمه": ["Sculptures", "منحوتات وتماثيل"],
    "جوایز و افتخارات": ["Awards & Honours", "جوائز وتكريمات"],
    "تندیس‌های هنری": ["Art Sculptures", "منحوتات فنية"],
    "طراحی اختصاصی": ["Bespoke Design", "تصميم خاص"],
    "آثار ویژه و محدود": ["Limited Art Objects", "قطع فنية محدودة"],
    "زیبایی در": ["Beauty lives", "الجمال يسكن"],
    "جزئیات": ["in", "في"],
    "متولد": ["details.", "التفاصيل."],
    "می‌شود.": ["", ""],
    "یک ایده جسورانه، وقتی با دقت ساخته شود، به اثری ماندگار تبدیل خواهد شد.": ["A bold idea, crafted with care, becomes an enduring work.", "فكرة جريئة، إذا صُنعت بعناية، تصبح عملاً خالداً."],
    "با فلسفه ما آشنا شوید": ["Discover our philosophy", "تعرّف على فلسفتنا"],
    "۰۳ / مسیر خلق اثر": ["03 / How a Piece Comes to Life", "٠٣ / مسار صناعة العمل"],
    "از ایده تا": ["From idea to", "من الفكرة إلى"],
    "واقعیت.": ["reality.", "الواقع."],
    "هر سفارش مسیر خودش را دارد؛ اما کیفیت در تمام مراحل ثابت است.": ["Every order has its own path, but quality holds at every stage.", "لكل طلب مساره الخاص، لكن الجودة ثابتة في كل المراحل."],
    "گفت‌وگو و ایده": ["Dialogue & Idea", "الحوار والفكرة"],
    "شناخت نیاز، بررسی ایده و تعریف هویت اثر.": ["Understanding the need, exploring the idea and defining the identity of the piece.", "فهم الحاجة، ودراسة الفكرة، وتحديد هوية العمل."],
    "طراحی و توسعه": ["Design & Development", "التصميم والتطوير"],
    "تبدیل ایده به طرح و انتخاب متریال مناسب.": ["Turning the idea into a design and choosing the right material.", "تحويل الفكرة إلى تصميم واختيار المادة المناسبة."],
    "ساخت و اجرا": ["Making & Execution", "الصناعة والتنفيذ"],
    "اجرای دقیق طرح با تمرکز بر کیفیت و جزئیات.": ["Precise execution of the design with focus on quality and detail.", "تنفيذ دقيق للتصميم مع التركيز على الجودة والتفاصيل."],
    "تحویل نهایی": ["Final Delivery", "التسليم النهائي"],
    "بررسی نهایی و آماده‌سازی اثر برای تحویل.": ["Final review and preparation of the piece for delivery.", "المراجعة النهائية وتجهيز العمل للتسليم."],
    "۰۴ / امضای باروک": ["04 / The Barook Signature", "٠٤ / توقيع باروك"],
    "متفاوت بودن،": ["Being different", "التميّز"],
    "یک انتخاب نیست؛": ["is not a choice;", "ليس خياراً؛"],
    "هویت ماست.": ["it is our identity.", "إنه هويتنا."],
    "ما به تکرار فرم‌های آشنا بسنده نمی‌کنیم. هر پروژه فرصتی است برای تجربه یک نگاه تازه، کشف یک ترکیب جدید و خلق اثری که شخصیت مستقل خودش را داشته باشد.": ["We don't settle for repeating familiar forms. Every project is a chance to try a fresh view, discover a new combination and create a piece with its own independent character.", "لا نكتفي بتكرار الأشكال المألوفة. كل مشروع فرصة لتجربة نظرة جديدة، واكتشاف تركيبة جديدة، وخلق عمل له شخصيته المستقلة."],
    "پروژه‌ات را شروع کن": ["Start your project", "ابدأ مشروعك"],
    "۰۵ / قاب‌هایی از هنر": ["05 / Frames of Art", "٠٥ / لقطات من الفن"],
    "نگاهی به دنیای": ["A look into the", "نظرة إلى عالم"],
    "باروک.": ["Barook.", "باروك."],
    "۰۶ / شروع یک همکاری": ["06 / Start a Collaboration", "٠٦ / ابدأ تعاوناً"],
    "ایده‌ای در ذهن": ["Have an idea?", "لديك فكرة؟"],
    "داری؟": ["", ""],
    "بسازیمش.": ["let's create it.", "لنصنعها."],
    "برای سفارش اختصاصی، دریافت مشاوره یا همکاری با ما در ارتباط باشید.": ["For a bespoke order, a consultation or collaboration, get in touch.", "للطلب الخاص أو الاستشارة أو التعاون، تواصل معنا."],
    "ایران ، تهران": ["Tehran, Iran", "طهران، إيران"],
    "نام و نام خانوادگی": ["Full name", "الاسم الكامل"],
    "شماره تماس": ["Phone", "رقم الهاتف"],
    "موضوع درخواست": ["Subject", "موضوع الطلب"],
    "انتخاب کنید": ["Select", "اختر"],
    "سفارش تندیس و مجسمه": ["Statue & sculpture order", "طلب تمثال ومنحوتة"],
    "همکاری و سایر موارد": ["Collaboration & other", "تعاون وأمور أخرى"],
    "توضیحات پروژه": ["Project details", "تفاصيل المشروع"],
    "ارسال درخواست": ["Send request", "إرسال الطلب"],
    "نام شما": ["Your name", "اسمك"],
    "کمی درباره ایده‌تان بنویسید...": ["Tell us a little about your idea...", "احكِ لنا قليلاً عن فكرتك..."],
    "هنر، فرم و ماندگاری؛": ["Art, form and permanence;", "فن، شكل، وخلود؛"],
    "در یک نگاه متفاوت.": ["seen differently.", "بنظرة مختلفة."],
    "بازگشت به بالا": ["Back to top", "العودة للأعلى"]
  };

  const norm = s => s.replace(/[\s\u200c\u200e\u200f]/g, "");
  const DICT = new Map(Object.entries(D).map(([k, v]) => [norm(k), v]));
  const textOrig = new Map();
  const attrOrig = new Map();
  const LANGS = ["fa", "en", "ar"];
  let current = 0;

  const walker = () => document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

  function applyText(lang) {
    const w = walker();
    let n;
    while ((n = w.nextNode())) {
      const p = n.parentNode;
      if (!p || p.nodeName === "SCRIPT" || p.nodeName === "STYLE") continue;
      if (!textOrig.has(n)) {
        const hit = DICT.get(norm(n.nodeValue));
        if (!hit) continue;
        textOrig.set(n, n.nodeValue);
      }
      const orig = textOrig.get(n);
      if (lang === 0) { n.nodeValue = orig; continue; }
      const lead = orig.match(/^\s*/)[0];
      const trail = orig.match(/\s*$/)[0];
      n.nodeValue = lead + DICT.get(norm(orig))[lang - 1] + trail;
    }
  }

  function applyAttrs(lang) {
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (!attrOrig.has(el)) {
        const hit = DICT.get(norm(el.getAttribute("placeholder")));
        if (!hit) return;
        attrOrig.set(el, el.getAttribute("placeholder"));
      }
      const orig = attrOrig.get(el);
      el.setAttribute("placeholder", lang === 0 ? orig : DICT.get(norm(orig))[lang - 1]);
    });
  }

  function setLang(lang) {
    document.documentElement.lang = LANGS[lang];
    document.documentElement.dir = lang === 1 ? "ltr" : "rtl";
    applyText(lang);
    applyAttrs(lang);
    const label = document.getElementById("languageLabel");
    if (label) label.textContent = LANGS[lang].toUpperCase();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const old = document.getElementById("languageButton");
    if (!old) return;
    // replace the placeholder handler from app.js with the real switcher
    const btn = old.cloneNode(true);
    old.replaceWith(btn);

    const names = ["فارسی", "English", "العربية"];
    const menu = document.createElement("div");
    menu.setAttribute("role", "menu");
    menu.style.cssText = "position:fixed;z-index:9999;display:none;min-width:160px;background:#f4f2ec;color:#111;border:1px solid rgba(0,0,0,.12);box-shadow:0 14px 40px rgba(0,0,0,.14);padding:6px";

    const items = names.map((name, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "menuitem");
      b.textContent = name;
      b.style.cssText = "display:block;width:100%;background:none;border:0;padding:10px 14px;text-align:start;cursor:pointer;font:inherit;color:inherit";
      b.addEventListener("click", e => {
        e.stopPropagation();
        current = i;
        setLang(i);
        close();
      });
      menu.appendChild(b);
      return b;
    });
    document.body.appendChild(menu);

    const isOpen = () => menu.style.display === "block";

    function open() {
      const r = btn.getBoundingClientRect();
      menu.style.top = (r.bottom + 8) + "px";
      menu.style.left = "auto";
      menu.style.right = (innerWidth - r.right) + "px";
      items.forEach((b, i) => { b.style.fontWeight = i === current ? "600" : "400"; });
      menu.style.display = "block";
      btn.setAttribute("aria-expanded", "true");
    }

    function close() {
      menu.style.display = "none";
      btn.setAttribute("aria-expanded", "false");
    }

    btn.setAttribute("aria-haspopup", "menu");
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", e => {
      e.stopPropagation();
      isOpen() ? close() : open();
    });
    document.addEventListener("click", e => {
      if (isOpen() && !menu.contains(e.target)) close();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") close();
    });
  });
})();
