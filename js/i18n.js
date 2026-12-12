/* القاموس: العربية هي الأصل داخل HTML، وهنا الإنجليزية فقط */
window.I18N = {
  en: {
    skip:"Skip to work","nav.works":"Work","nav.video":"Video","nav.prompts":"Prompts","nav.play":"Games","nav.contact":"Contact",
    theme:"Toggle dark and light mode",
    "hero.name":"Ahmad Ayman",
    "hero.lead":"I work in AI applications: I turn an idea into an image, a product shot, a video or a browser game, with carefully written prompts and results you can show a client.",
    "hero.cta1":"View work","hero.cta2":"Get in touch","hero.cap":"Ahmad’s Coffee: a product and visual identity made entirely with AI",
        "works.h":"Selected Work","works.p":"AI-generated images of products, cities and ads. Each one started as a written prompt.",
    "w1.t":"Computer mouse, exploded view","w1.d":"A teardown view with a label on every internal part, in 4K.",
    "w2.t":"Dell Latitude laptop ad","w2.d":"The device from every angle, with the details a buyer wants.",
    "w3.t":"Damascus at sunset","w3.d":"A wide shot with cinematic light, the Umayyad Mosque in the foreground.",
    "w4.t":"Mecca, made for stock-photo specs","w4.d":"An image written to meet stock-photo site requirements.",
    "w5.t":"Marketing cartoon character","w5.d":"A cartoon-style persona for a marketing expert.",
    "video.h":"Video Ads","video.p":"Three styles for one ad: realistic, animated and with voice-over. Press to play.",
    v1:"Nagham Bunn ad · 8 s",v2:"Animated promo · 8 s",v3:"Realistic ad · 10 s",
    "pr.h":"From Prompt to Image","pr.p":"These are the original prompts I wrote (in Arabic). Pick one to see its result next to it.",
    "pr.t0":"Damascus","pr.t1":"Mouse","pr.t2":"Laptop",
    "play.h":"Games & Decks","play.p":"Games that run in the browser, and training decks I designed to teach AI.",
    g1:"Hangman built with HTML, CSS and JavaScript, hosted on GitHub Pages.",
    "g2.t":"Intelligence Challenge","g2.p":"A quiz game published on Playabl.ai.",
    "g3.t":"Workshop: Design Your Logo with AI","g3.p":"A 10-slide deck: from the first prompt to comparing three directions, then colors, fonts and the full identity.",
    "g4.t":"NotebookLM deck","g4.p":"A 15-slide deck on organizing and summarizing content.",
    open:"Open game",
    "c.h":"Have an idea that needs an image, a video or a game?","c.p":"Tell me what you want, and I’ll start with the first prompt.",
    top:"Back to top"
  },
  ar:{} /* تُملأ من HTML عند التشغيل */
};
window.PROMPTS = {
  ar:[
    ["أريد صورة لأفق دمشق وخصوصًا المسجد الأموي عند غروب الشمس، واقعية للغاية، إضاءة سينمائية، ولقطة بزاوية واسعة، جودة 8K.","img/damascus.jpg","النتيجة: أفق دمشق عند الغروب"],
    ["أنت خبير إلكترونيات، ابنِ لي صورة لماوس الحاسوب بمنظور التفكيك مع وضع تسميات للعناصر، دقة عالية 4K.","img/mouse.jpg","النتيجة: ماوس مفكك بتسميات"],
    ["أنت مسؤول إعلانات في شركة إلكترونيات، ابنِ لي صورة لهذا الجهاز (جديد) من جميع الجوانب تتضمن التفاصيل المهمة للمشتري، أضواء دافئة وواقعية، جودة 8K.","img/laptop.jpg","النتيجة: إعلان اللابتوب"]
  ],
  en:[
    ["I want an image of the Damascus skyline, especially the Umayyad Mosque at sunset, ultra realistic, cinematic lighting, wide-angle shot, 8K quality.","img/damascus.jpg","Result: Damascus skyline at sunset"],
    ["You are an electronics expert. Build me an exploded-view image of a computer mouse with labels on each part, high resolution 4K.","img/mouse.jpg","Result: labeled exploded mouse"],
    ["You are an ad manager at an electronics company. Build me an image of this device (brand new) from every side, including the details a buyer wants, warm realistic light, 8K quality.","img/laptop.jpg","Result: the laptop ad"]
  ]
};
