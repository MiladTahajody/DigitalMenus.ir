// مدیریت نام، اطلاعات کافه، دسته‌ها و محصولات در این فایل انجام می‌شود.
// زبان انگلیسی اختیاری است: برای حذف کامل آن، کلیدهای en را از داده‌ها پاک کنید.
// برای دریافت محتوا از Google Sheets، نشانی Apps Script را در sheetEndpoint قرار دهید.
window.CAFE_CONTENT = {
  sheetEndpoint: "", // نمونه: https://script.google.com/macros/s/DEPLOYMENT_ID/exec

  brand: {
    name: { fa: "کافه نارون", en: "NARVAN CAFÉ" },
    tagline: { fa: "قهوه‌ای برای مکث", en: "A little pause, well brewed." },
    logo: "assets/logo.svg", // مسیر فایل لوگوی SVG را جایگزین کنید.
    telegramUrl: "https://t.me/milad_tahajody",
    phone: "+989125708694", // شماره نمونه؛ با شماره کافه عوض شود.
    hours: { fa: "هر روز ۸ صبح تا ۱۱ شب", en: "Daily 8 am to 11 pm" }
  },

  address: {
    line: { fa: "تهران، میدان نیاوران", en: "Niavaran Square, Tehran" },
    coordinates: { lat: 35.810902, lng: 51.470345 }, // مختصات نمونه؛ موقعیت کافه را وارد کنید.
    mapZoom: 16
  },

  socials: [
    { platform: "instagram", label: { fa: "اینستاگرام", en: "Instagram" }, url: "https://instagram.com/milad_tahajody" },
    { platform: "whatsapp", label: { fa: "واتساپ", en: "WhatsApp" }, url: "https://wa.link/mvhs6i" }
  ],

  categories: [
    {
      id: "espresso",
      icon: "assets/category-icons/espresso.svg",
      name: { fa: "قهوه‌های اسپرسو", en: "Espresso bar" },
      description: { fa: "از دانه تا فنجان، با دقت دم‌آوری می‌شود.", en: "Carefully pulled, cup by cup." },
      items: [
        { id: "espresso-single", name: { fa: "اسپرسو", en: "Espresso" }, description: { fa: "یک شات قهوه تازه‌ آسیاب‌شده", en: "A single shot of freshly ground coffee" }, priceToman: 85000 },
        { id: "espresso-double", name: { fa: "اسپرسو دبل", en: "Double espresso" }, description: { fa: "دو شات اسپرسو با کرمای غلیظ", en: "Two rich shots with a silky crema" }, priceToman: 115000 },
        { id: "americano", name: { fa: "آمریکانو", en: "Americano" }, description: { fa: "اسپرسو و آب داغ؛ ساده و خوش‌عطر", en: "Espresso and hot water, clean and aromatic" }, priceToman: 115000 },
        { id: "espresso-macchiato", name: { fa: "اسپرسو ماکیاتو", en: "Espresso macchiato" }, description: { fa: "اسپرسو با کمی فوم شیر", en: "Espresso finished with a touch of milk foam" }, priceToman: 125000 }
      ]
    },
    {
      id: "milk-coffee",
      icon: "assets/category-icons/milk-coffee.svg",
      name: { fa: "قهوه‌های شیری", en: "Coffee & milk" },
      description: { fa: "ترکیب اسپرسو با شیر تازه و بافت ابریشمی.", en: "Espresso balanced with fresh, silky milk." },
      items: [
        { id: "cappuccino", name: { fa: "کاپوچینو", en: "Cappuccino" }, description: { fa: "اسپرسو، شیر بخار داده و فوم مخملی", en: "Espresso, steamed milk and velvety foam" }, priceToman: 155000 },
        { id: "cafe-latte", name: { fa: "کافه لاته", en: "Café latte" }, description: { fa: "اسپرسوی ملایم با شیر گرم", en: "A mellow espresso with warm milk" }, priceToman: 165000 },
        { id: "flat-white", name: { fa: "فلت‌وایت", en: "Flat white" }, description: { fa: "دابل اسپرسو با میکروفوم لطیف", en: "Double espresso with fine microfoam" }, priceToman: 170000 },
        { id: "mocha", name: { fa: "موکا", en: "Mocha" }, description: { fa: "اسپرسو، شکلات تلخ و شیر", en: "Espresso, dark chocolate and milk" }, priceToman: 185000 }
      ]
    },
    {
      id: "brew",
      icon: "assets/category-icons/brew.svg",
      name: { fa: "قهوه‌های دمی", en: "Slow coffee" },
      description: { fa: "برای وقتی که می‌خواهی طعم دانه را آرام‌تر بشناسی.", en: "Take your time with the character of each bean." },
      items: [
        { id: "v60", name: { fa: "وی۶۰", en: "V60 pour-over" }, description: { fa: "دم‌آوری دستی؛ انتخاب دانه در کافه", en: "Hand-poured; ask us about today’s beans" }, priceToman: 185000 },
        { id: "french-press", name: { fa: "فرنچ‌پرس", en: "French press" }, description: { fa: "فنجانی پرعطر با بافتی گرد و نرم", en: "A full-bodied, aromatic cup" }, priceToman: 175000 },
        { id: "cold-brew", name: { fa: "کولدبرو", en: "Cold brew" }, description: { fa: "قهوه سرددم ۱۸ ساعته، نرم و کم‌تلخ", en: "An 18-hour steep, smooth and mellow" }, priceToman: 190000 },
        { id: "aeropress", name: { fa: "ایروپرس", en: "AeroPress" }, description: { fa: "قهوه دمی با عصاره‌ای شفاف و متعادل", en: "A clean, balanced hand-brew" }, priceToman: 185000 }
      ]
    },
    {
      id: "tea",
      icon: "assets/category-icons/tea.svg",
      name: { fa: "چای و دمنوش", en: "Tea & infusions" },
      description: { fa: "فنجانی گرم، با عطر گیاهان و برگ‌های تازه.", en: "A warm cup of leaves, herbs and quiet." },
      items: [
        { id: "earl-grey", name: { fa: "چای ارل‌گری", en: "Earl Grey" }, description: { fa: "چای سیاه با عطر برگاموت", en: "Black tea scented with bergamot" }, priceToman: 125000 },
        { id: "persian-tea", name: { fa: "چای ایرانی", en: "Persian tea" }, description: { fa: "چای خوش‌رنگ، همراه نبات", en: "Brewed black tea, served with rock candy" }, priceToman: 90000 },
        { id: "chamomile", name: { fa: "دمنوش بابونه", en: "Chamomile infusion" }, description: { fa: "بابونه و کمی عسل طبیعی", en: "Chamomile with a little local honey" }, priceToman: 135000 },
        { id: "hibiscus", name: { fa: "دمنوش به‌لیمو و بهارنارنج", en: "Lemon verbena & orange blossom" }, description: { fa: "ترکیبی گیاهی با عطری لطیف", en: "A fragrant, gently floral herbal blend" }, priceToman: 140000 }
      ]
    },
    {
      id: "cold-drinks",
      icon: "assets/category-icons/cold-drinks.svg",
      name: { fa: "نوشیدنی‌های خنک", en: "Cold drinks" },
      description: { fa: "خنک و تازه؛ برای روزهای آفتابی.", en: "Fresh and chilled for brighter days." },
      items: [
        { id: "iced-latte", name: { fa: "آیس‌لاته", en: "Iced latte" }, description: { fa: "اسپرسو و شیر سرد روی یخ", en: "Espresso and cold milk over ice" }, priceToman: 175000 },
        { id: "iced-americano", name: { fa: "آیس‌آمریکانو", en: "Iced Americano" }, description: { fa: "اسپرسوی خنک با آب و یخ", en: "Chilled espresso, water and ice" }, priceToman: 135000 },
        { id: "matcha-latte", name: { fa: "ماچا لاته", en: "Matcha latte" }, description: { fa: "ماچای ژاپنی با شیر سرد", en: "Japanese matcha whisked with cold milk" }, priceToman: 210000 },
        { id: "lemonade", name: { fa: "لیموناد خانگی", en: "House lemonade" }, description: { fa: "لیموترش تازه، نعنا و آب گازدار", en: "Fresh lime, mint and sparkling water" }, priceToman: 145000 }
      ]
    },
    {
      id: "breakfast",
      icon: "assets/category-icons/breakfast.svg",
      name: { fa: "صبحانه و میان‌وعده", en: "Breakfast & light bites" },
      description: { fa: "چیزهای ساده و دوست‌داشتنی برای شروع روز.", en: "Easy favourites for a slower morning." },
      items: [
        { id: "avocado-toast", name: { fa: "تست آووکادو", en: "Avocado toast" }, description: { fa: "نان خمیرترش، آووکادو، تخم‌مرغ و سبزی تازه", en: "Sourdough, avocado, egg and fresh herbs" }, priceToman: 285000 },
        { id: "granola", name: { fa: "گرانولا و ماست", en: "Granola & yoghurt" }, description: { fa: "گرانولای خانگی، ماست یونانی و میوه فصل", en: "House granola, Greek yoghurt and seasonal fruit" }, priceToman: 235000 },
        { id: "cheese-sandwich", name: { fa: "ساندویچ پنیر و سبزی", en: "Herb & cheese sandwich" }, description: { fa: "پنیر دست‌ساز و سبزی تازه در نان گرم", en: "Artisan cheese and herbs in warm bread" }, priceToman: 225000 },
        { id: "omelette", name: { fa: "املت گوجه", en: "Tomato omelette" }, description: { fa: "تخم‌مرغ، گوجه تازه و نان سنگک", en: "Eggs, fresh tomato and sangak bread" }, priceToman: 245000 }
      ]
    },
    {
      id: "desserts",
      icon: "assets/category-icons/desserts.svg",
      name: { fa: "کیک و شیرینی", en: "Cake & sweets" },
      description: { fa: "هر روز تازه؛ مناسب یک فنجان قهوه.", en: "Baked fresh, made for a coffee break." },
      items: [
        { id: "carrot-cake", name: { fa: "کیک هویج و گردو", en: "Carrot & walnut cake" }, description: { fa: "با دارچین و روکش پنیر خامه‌ای", en: "Cinnamon sponge with cream-cheese frosting" }, priceToman: 185000 },
        { id: "brownie", name: { fa: "براونی شکلاتی", en: "Chocolate brownie" }, description: { fa: "شکلات تلخ و گردو؛ کمی گرم سرو می‌شود", en: "Dark chocolate and walnuts, served warm" }, priceToman: 175000 },
        { id: "cheesecake", name: { fa: "چیزکیک وانیلی", en: "Vanilla cheesecake" }, description: { fa: "چیزکیک لطیف با سس میوه فصل", en: "Creamy vanilla cheesecake with seasonal fruit" }, priceToman: 210000 },
        { id: "croissant", name: { fa: "کروسان کره‌ای", en: "Butter croissant" }, description: { fa: "لایه‌لایه، تازه و طلایی", en: "Golden, flaky and baked this morning" }, priceToman: 145000 }
      ]
    }
  ]
};
