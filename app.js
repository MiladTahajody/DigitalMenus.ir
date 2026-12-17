'use strict';
const allProjects = [
  {
    nameEn:  'Narvan',
    nameFa:  'نارون',
    descEn:  '● Dark & Light Themes</br>● English & Persian Languages</br>● Lightweight & Comprehensive Menu</br>● Easy and fast navigation and search</br>● Menu | Location | Contact | Order Cart',
    descFa:  '● تم دارک و لایت</br>● زبان فارسی و انگلیسی</br>● جایگزین سایت سبک و جامع</br>● ناوبری و جستجوی آسان و سریع</br>● منو | لوکیشن | تماس | سبد سفارش',
    menuUrl:  'https://digitalmenus.ir/Narvan/',
    logoSrc:  'logo/Narvan Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/zK3aROvHmN0?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/gud9882/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Neon',
    nameFa:  'نئون',
    descEn:  '● Six Colorful Styles</br>● Easy Navigations</br>● Image & Text Layouts</br>● Multi Language Support</br>● Interactive Item Selection',
    descFa:  '● شش مدل استایل رنگی</br>● ناوبری آسان و سریع</br>● مدل متنی ساده و عکس دار</br>● قابلیت پشتیبانی از چند زبانه</br>● امکان انتخاب تعاملی آیتم های منو',
    menuUrl:  'https://digitalmenus.ir/Neon/',
    logoSrc:  'logo/Neon Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/-CP3qaPO0Js?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/szsfx7u/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Aroma',
    nameFa:  'آروما',
    descEn:  '● Six Exclusive Styles</br>● Hybrid Navigations</br>● Image & Text Layouts</br>● Multi Language Support</br>● Interactive Item Selection',
    descFa:  '● شش مدل استایل لاکچری</br>● ناوبری دو حالته ترکیبی</br>● آیتمهای متنی ساده و عکس دار</br>● پشتیبانی از حالت چند زبانه</br>● انتخاب تعاملی آیتم های داخل منو',
    menuUrl:  'https://digitalmenus.ir/Aroma/',
    logoSrc:  'logo/Aroma Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/iClq5V2MxEg?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/rejl746/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Venus',
    nameFa:  'ونوس',
    descEn:  '● Five Unique Styles</br>● Multi Language</br>● Quick Navigation</br>● Image & Text Layouts</br>● Interactive Item Selection</br>● Horizontal & Vertical Scrolling',
    descFa:  '● پنج مدل استایل خاص</br>● قابلیت چند زبانه بودن</br>● ناوبری سریع بین دسته ها</br>● مدل متنی ساده و عکس دار</br>● انتخاب تعاملی آیتم های داخل منو</br>● امکان اسکرول بصورت افقی و عمودی',
    menuUrl:  'https://digitalmenus.ir/Venus/',
    logoSrc:  'logo/Venus Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/a74OjP9Ug4A?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/nmf291v/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Luma',
    nameFa:  'لوما',
    descEn:  '● Unique Style</br>● Dual Language</br>● Text Only Layout</br>● Elevator Navigation</br>● Support For Additional Details',
    descFa:  '● استایل خاص</br>● دو زبانه همزمان</br>● مدل متنی ساده</br>● ناوبری آسانسوری</br>● امکان افزودن جزئیات بیشتر',
    menuUrl:  'https://digitalmenus.ir/Luma',
    logoSrc:  'logo/Luma Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/gW9keRaXP2U?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/dav8b78/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Dark Zone',
    nameFa:  'دارک زون',
    descEn:  '● Unique Style</br>● Multi Language</br>● Quick Navigation</br>● Dark & Light Themes</br>● Image & Text Layouts</br>● Interactive Item Selection',
    descFa:  '● استایل خاص</br>● چند زبانه</br>● ناوبری سریع</br>● تم تیره و روشن</br>● مدل متنی ساده و عکس دار</br>● انتخاب تعاملی آیتم های داخل منو',
    menuUrl:  'https://digitalmenus.ir/DarkZone/',
    logoSrc:  'logo/DarkZone Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/BkCnvu3krHY?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/sws2s63/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Dream',
    nameFa:  'دریم',
    descEn:  '● Unique Style</br>● Multi Language</br>● Page Navigation</br>● Text Only Layout</br>● Support For More Details',
    descFa:  '● استایل خاص</br>● دو یا تک زبانه</br>● ناوبری صفحه ای</br>● مدل متنی ساده</br>● امکان افزودن جزئیات بیشتر',
    menuUrl:  'https://digitalmenus.ir/Dream/',
    logoSrc:  'logo/Dream Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/vLtDetYh0os?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/fwab923/vt/frame?titleShow=false'
  },
  {
    nameEn:  'Honey',
    nameFa:  'هانی',
    descEn:  '● Unique Style</br>● Multi Language</br>● Quick Navigation</br>● Dark & Light Themes</br>● Image & Text Layouts</br>● Interactive Item Selection',
    descFa:  '● استایل خاص</br>● چند زبانه</br>● ناوبری سریع</br>● تم تیره و روشن</br>● متنی ساده یا عکس دار</br>● انتخاب تعاملی آیتم های داخل منو',
    menuUrl:  'https://digitalmenus.ir/Honey/',
    logoSrc:  'logo/Honey Logo.svg',
    videoSrc: 'https://www.youtube.com/embed/GhiIZZyk1Vg?autoplay=0&cc_load_policy=0&controls=1&playsinline=1',
    videoSrcAparat: 'https://www.aparat.com/video/video/embed/videohash/hif74u9/vt/frame?titleShow=false'
  }
];

const menuSection = {
  id:       'menus',
  nameEn:   'Our Digital Menus',
  nameFa:   'منوهای دیجیتال ما',
  descEn:   'A distinctive and diverse collection of luxury, QR digital menus for café , restaurant , fast-food , and bakery.',
  descFa:   'مجموعه‌ای متفاوت و متنوع از منوهای دیجیتال لاکچری و قابل اسکن برای کافه‌ ، رستوران , فست فود و بیکری.',
  projects: allProjects
};

let isIran = false;

async function detectRegionAndSwapVideos() {
  try {
    const res  = await fetch('https://ipwho.is/');
    const data = await res.json();
    isIran = !!(data && data.success !== false && data.country_code === 'IR');
  } catch (e) {
    isIran = false;
  }

  if (!isIran) return;

  document.querySelectorAll('iframe[data-video-aparat]').forEach(iframe => {
    const aparatSrc = iframe.dataset.videoAparat;
    if (aparatSrc) {
      iframe.src = aparatSrc;
      iframe.dataset.baseSrc = aparatSrc;

      const videoItem = iframe.closest('.gallery-item');
      if (videoItem) {
        videoItem.classList.add('video-native');
        iframe.dataset.native = 'true';
        iframe.style.pointerEvents = 'auto';
      }
    }
  });
}

(function initLanguageSwitch() {
  const root    = document.documentElement;
  const buttons = document.querySelectorAll('.lang-btn');
  const STORAGE_KEY = 'digitalmenus-lang';

  function setLanguage(lang) {
    const dir = lang === 'fa' ? 'rtl' : 'ltr';
    root.setAttribute('lang', lang);
    root.setAttribute('dir', dir);
    buttons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }

  let initialLang = 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fa') initialLang = saved;
  } catch (e) {}
  setLanguage(initialLang);

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      setLanguage(lang);
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    });
  });
})();

(function buildSection() {
  const container = document.getElementById('sectionsContainer');
  const cat = menuSection;

  const wrap = document.createElement('div');
  wrap.className = 'menus-wrap';

  const sec = document.createElement('section');
  sec.id        = cat.id;
  sec.className = 'section';

  const hdr = document.createElement('div');
  hdr.className = 'section-header reveal';
  hdr.innerHTML = `
    <h2 class="section-title lang-en">${cat.nameEn}</h2>
    <h2 class="section-title lang-fa">${cat.nameFa}</h2>
    <p class="section-desc lang-en">${cat.descEn}</p>
    <p class="section-desc lang-fa">${cat.descFa}</p>`;
  sec.appendChild(hdr);

  const grid = document.createElement('div');
  grid.className = 'projects-grid';

  cat.projects.forEach((proj, pIdx) => {
    grid.appendChild(buildProjectCard(proj, pIdx));
  });

  sec.appendChild(grid);
  wrap.appendChild(sec);
  container.appendChild(wrap);

  detectRegionAndSwapVideos();
})();

function buildProjectCard(proj, pIdx) {
  const card = document.createElement('div');
  card.className = 'project-card reveal';
  card.style.transitionDelay = `${pIdx * 0.08}s`;

  const menuLinkHTML = `
    <a href="${proj.menuUrl}" target="_blank" rel="noopener noreferrer" class="menu-link">
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
           viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
        <polyline points="15 3 21 3 21 9"/>
        <line x1="10" y1="14" x2="21" y2="3"/>
      </svg>
      <span class="lang-en">View Online Menu ↗</span>
      <span class="lang-fa">مشاهده منوی آنلاین</span>
    </a>`;

  card.innerHTML = `
    <div class="project-header">
      <h3 class="project-name lang-en">${proj.nameEn}</h3>
      <h3 class="project-name lang-fa">${proj.nameFa}</h3>
      <p class="project-desc lang-en">${proj.descEn}</p>
      <p class="project-desc lang-fa">${proj.descFa}</p>
      ${menuLinkHTML}
    </div>`;

  const gallery = document.createElement('div');
  gallery.className = 'project-gallery';

  const logoItem = document.createElement('div');
  logoItem.className = 'gallery-item logo-item';
  logoItem.setAttribute('aria-label', `Logo — ${proj.nameEn}`);

  const logoImg = document.createElement('img');
  logoImg.className = 'logo-image';
  logoImg.alt        = `${proj.nameEn} logo`;
  logoImg.loading    = 'lazy';

  const logoFallback = document.createElement('div');
  logoFallback.className = 'logo-placeholder';
  logoFallback.innerHTML = `
    <div class="logo-placeholder-frame">
      <svg width="48" height="48" fill="none" stroke="currentColor"
           stroke-width="1.2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <path d="M3 9h18"/>
        <path d="M9 21V9"/>
      </svg>
    </div>
    <span class="logo-placeholder-text lang-en">Logo file missing</span>
    <span class="logo-placeholder-text lang-fa">فایل لوگو یافت نشد</span>`;

  logoImg.onerror = () => { logoImg.style.display = 'none'; logoFallback.style.display = 'flex'; };
  logoImg.src = proj.logoSrc;

  logoItem.appendChild(logoImg);
  logoItem.appendChild(logoFallback);

  gallery.appendChild(logoItem);

  const videoItem = document.createElement('div');
  videoItem.className = 'gallery-item';
  videoItem.dataset.type = 'video';
  videoItem.innerHTML = `
    <div class="gallery-video-wrap">
      <iframe src="${proj.videoSrc}"
              data-video-aparat="${proj.videoSrcAparat}"
              data-base-src="${proj.videoSrc}"
              title="Preview video — ${proj.nameEn}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
              allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="video-play-btn" aria-label="Play preview video">
      <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="28" fill="rgba(0,0,0,0.45)"/>
        <path d="M23 19l18 9-18 9V19z" fill="white"/>
      </svg>
    </div>`;
  gallery.appendChild(videoItem);

  card.appendChild(gallery);
  return card;
}

(function initVideoPlay() {
  let currentlyPlaying = null;

  function pauseVideo(videoItem) {
    const iframe  = videoItem.querySelector('iframe');
    const playBtn = videoItem.querySelector('.video-play-btn');
    const native  = iframe && iframe.dataset.native === 'true';
    if (iframe) {
      if (!native) iframe.style.pointerEvents = 'none';
      iframe.src = iframe.dataset.baseSrc;
    }
    if (playBtn && !native) playBtn.style.display = 'flex';
  }

  document.addEventListener('click', e => {
    const pb = e.target.closest('.video-play-btn');
    if (!pb) return;

    const videoItem = pb.closest('.gallery-item');
    const iframe = pb.previousElementSibling.querySelector('iframe');
    if (!iframe) return;

    if (currentlyPlaying && currentlyPlaying !== videoItem) {
      pauseVideo(currentlyPlaying);
    }

    pb.style.display = 'none';
    iframe.style.pointerEvents = 'auto';
    if (iframe.src.includes('autoplay=0')) {
      iframe.src = iframe.src.replace('autoplay=0', 'autoplay=1');
    } else if (iframe.src.includes('?')) {
      iframe.src += '&autoplay=1';
    } else {
      iframe.src += '?autoplay=1';
    }

    currentlyPlaying = videoItem;
  });

  setInterval(() => {
    const active = document.activeElement;
    if (!active || active.tagName !== 'IFRAME' || active.dataset.native !== 'true') return;

    const videoItem = active.closest('.gallery-item');
    if (!videoItem || videoItem === currentlyPlaying) return;

    if (currentlyPlaying) pauseVideo(currentlyPlaying);
    currentlyPlaying = videoItem;
  }, 150);
})();

(function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.07 });

  function observeAll() {
    document.querySelectorAll('.reveal:not(.observed)').forEach(el => {
      el.classList.add('observed');
      io.observe(el);
    });
  }
  observeAll();
  new MutationObserver(observeAll)
    .observe(document.getElementById('sectionsContainer'), { childList:true, subtree:true });
})();
