/**
 * src/i18n.js
 * Complete trilingual dictionary (Arabic RTL default, English, French)
 * covering Header, Hero, and all 8 ordered post-hero conversion sections:
 *   1. Réassurance (#reassurance)
 *   2. Bénéfices capillaires (#benefits)
 *   3. Preuves de qualité (#quality)
 *   4. Mode d'utilisation (#usage)
 *   5. Histoire de la coopérative (#story)
 *   6. Avis authentiques (#reviews)
 *   7. Offre et formulaire (#order)
 *   8. FAQ (#faq)
 */

export const TRANSLATIONS = {
  ar: {
    dir: 'rtl',
    lang: 'ar',
    title: 'زيت أزير العطري - 15 مل | التعاونية الغابوية النسوية أند 2',
    announcementBar: 'من إنتاج تعاونية نسوية مغربية • الثمن شامل التوصيل • الدفع عند الاستلام',
    brandName: 'أند 2',
    brandSub: 'التعاونية الغابوية النسوية',
    navAbout: 'من نحن',
    navIngredients: 'الفوائد والجودة',
    navContact: 'اطلب الآن',
    scrollHint: 'مرّر للأسفل لاستكشاف القارورة',

    // Hero (First Screen — intact)
    aboutKicker: 'زيت أزير العطري - 15 مل',
    aboutTitle: 'قوة الطبيعة في روتين العناية بشعرك',
    aboutSubtitle: 'من إنتاج تعاونية نسوية مغربية',
    aboutLead:
      'زيت إكليل الجبل المغربي النقي 100%، مستخلص بالتقطير التقليدي بالبخار في قصر أند بزاوية سيدي حمزة ليمنح شعرك وفروة رأسك عناية طبيعية مركّزة.',
    aboutOriginLabel: 'المصدر',
    aboutOriginValue: 'قصر أند، الجماعة القروية زاوية سيدي حمزة، المغرب',
    aboutPurityLabel: 'ضمان النقاء',
    aboutPurityValue: 'منتوج طبيعي 100% — مقطر بالبخار',
    aboutOnsaLabel: 'الترخيص الصحي',
    aboutOnsaValue: 'ترخيص أونسا ONSA PAR.18.27.26',
    heroPriceAmount: '149 درهم',
    heroPriceShipping: 'الثمن شامل التوصيل',
    aboutCta: 'اطلب الآن - الدفع عند الاستلام',

    // 1. Réassurance
    trust1Title: 'التوصيل مجاني وشامل',
    trust1Sub: 'إلى جميع المدن المغربية خلال 24-72 ساعة',
    trust2Title: 'الدفع عند الاستلام',
    trust2Sub: 'افحص طلبيتك أولاً ثم ادفع بأمان تام',
    trust3Title: 'طبيعي 100% وخالٍ من الإضافات',
    trust3Sub: 'مرخص من أونسا ONSA PAR.18.27.26',
    trust4Title: 'تعاونية نسوية مغربية',
    trust4Sub: 'مباشرة من قصر أند، زاوية سيدي حمزة',

    // 2. Bénéfices capillaires
    benKicker: 'فوائد زيت أزير للشعر',
    benTitle: 'امنحي شعرك عناية مستوحاة من الطبيعة',
    benSubtitle: 'زيت أزير العطري - 15 مل • مستخلص من إكليل الجبل بالتقطير بالبخار',
    benLead:
      'أضيفي زيت أزير إلى روتين العناية بشعرك بعد تخفيفه للاستفادة من خلاصته العطرية المركّزة التي تدعم صحة فروة الرأس وحيوية الشعر بشكل طبيعي.',
    ben1Title: 'تنشيط فروة الرأس ودعم الكثافة',
    ben1Desc:
      'يساعد التدليك اللطيف بزيت أزير المخفف على تنشيط الدورة الدموية في فروة الرأس وتقوية الجذور لمظهر شعر أكثر امتلاءً وحيوية.',
    ben2Title: 'تقليل التساقط وتقوية الألياف',
    ben2Desc:
      'يغذي البصيلات ويقلل من هشاشة الشعر وتقصف الأطراف عند دمجه بانتظام مع زيت حامل طبيعي مثل الأركان أو الجوجوبا.',
    ben3Title: 'تنقية فروة الرأس ولمعان طبيعي',
    ben3Desc:
      'ينقّي فروة الرأس بلطف ويساعد على توازن الإفرازات الدهنية ويمنح شعرك لمعاناً صحياً وعبقاً عشبياً منعشاً.',

    // 3. Preuves de qualité
    qualKicker: 'شهادة الجودة والأصالة',
    qualTitle: 'نقاء مضمون وموثّق من المصدر',
    qualLead:
      'كل قطرة في قارورة 15 مل تخضع لمعايير تقطير وتعبئة دقيقة تحافظ على كامل المركبات العطرية الفعالة لنبتة إكليل الجبل البري.',
    qual1Tag: 'طريقة الاستخلاص',
    qual1Title: 'تقطير تقليدي بالبخار',
    qual1Desc: 'تقطير بطيء ببخار الماء دون أي مذيبات كيميائية للحفاظ على الزيوت الطيارة الطبيعية.',
    qual2Tag: 'النقاء 100%',
    qual2Title: 'زيت عطري خالص بدون تخفيف',
    qual2Desc: 'مكوّن واحد فقط: Rosmarinus officinalis النقي، خالٍ تماماً من البارابين والسيليكون والزيوت المعدنية.',
    qual3Tag: 'الترخيص والأصل',
    qual3Title: 'ترخيص أونسا PAR.18.27.26',
    qual3Desc: 'منتوج طبيعي 100% مرخص صحياً وموثق المصدر من قصر أند، الجماعة القروية زاوية سيدي حمزة.',
    qual4Tag: 'التعبئة والحفظ',
    qual4Title: 'زجاج عنبري 15 مل مع قطّارة دقيقة',
    qual4Desc: 'قارورة زجاجية داكنة واقية من أشعة UV للحفاظ على فعالية الزيت، تكفي لـ 6 إلى 8 أشهر من الاستعمال.',

    // 4. Mode d'utilisation
    useKicker: 'طريقة الاستعمال خطوة بخطوة',
    useTitle: '3 خطوات بسيطة لروتين شعرك الأسبوعي',
    useLead:
      'لأن زيت أزير زيت عطري نقي ومركّز 100%، تكفي بضع قطرات مخففة للحصول على أفضل عناية طبيعية.',
    use1Title: 'خفّفي 3 إلى 5 قطرات',
    use1Desc: 'امزجي 3 إلى 5 قطرات من زيت أزير العطري مع ملعقة كبيرة من زيت حامل طبيعي (الأركان، اللوز الحلو، أو الجوجوبا).',
    use2Title: 'دلّكي فروة الرأس بلطف',
    use2Desc: 'وزّعي المزيج على فروة الرأس ودلّكي بأطراف الأصابع بحركات دائرية هادئة لمدة 5 دقائق لتنشيط الامتصاص.',
    use3Title: 'اتركيه ثم اغسلي شعرك',
    use3Desc: 'اتركيه لمدة 30 إلى 60 دقيقة ثم اغسلي شعرك بشامبو لطيف. كرّري الروتين مرتين إلى 3 مرات أسبوعياً.',
    useCaution:
      'تنبيه مهم: زيت عطري نقي ومركّز — يُستعمل دائماً بعد تخفيفه في زيت حامل، مع تجنب ملامسة العينين واختباره على جزء صغير من الجلد قبل الاستعمال.',

    // 5. Histoire de la coopérative
    storyKicker: 'قصة التعاونية الغابوية النسوية أند 2',
    storyTitle: 'من الطبيعة المغربية إلى روتين العناية بك',
    storyLead:
      'في قلب قصر أند بالجماعة القروية زاوية سيدي حمزة، تجتمع نساء التعاونية الغابوية النسوية أند 2 للحفاظ على حرفة مغربية أصيلة تجمع بين احترام الغابة وإنتاج زيوت عطرية نقية.',
    storyP1Title: 'قطف بري مستدام',
    storyP1Desc: 'تُقطف أغصان أزير البري يدوياً بعناية في مواسمها المثالية لضمان تجدد النباتات الغابوية وحماية التنوع البيئي.',
    storyP2Title: 'تمكين المرأة القروية',
    storyP2Desc: 'كل قارورة تقتنينها تدعم مباشرة نساء قصر أند وأسرهن، وتساهم في تثمين النباتات الطبية والعطرية المحلية (PAA).',
    storyP3Title: 'إشراف كامل من الحقل إلى القارورة',
    storyP3Desc: 'من الفرز والتجفيف الطبيعي إلى التقطير والتعبئة تحت ترخيص ONSA PAR.18.27.26 دون أي وسطاء.',

    // 6. Avis authentiques
    revKicker: 'تجارب وآراء الزبونات',
    revTitle: 'آراء حقيقية من زبونات زيت أزير',
    revLead: 'ثقة مئات الزبونات في مختلف مدن المغرب بفضل نقاء الزيت ورائحته الطبيعية القوية.',
    rev1Text: '«من أول استعمال لاحظت أن الرائحة طبيعية وقوية جداً وليست مخلوطة مثل الزيوت التجارية. أضيف 4 قطرات مع زيت الأركان مرتين في الأسبوع وفرق التساقط أصبح واضحاً بعد شهر.»',
    rev1Author: 'سلمى ب.',
    rev1City: 'الدار البيضاء • زبونة موثقة',
    rev2Text: '«التغليف أنيق جداً والقارورة الزجاجية بالقطّارة عملية للغاية. وصلتني الطلبية في يومين مع الدفع عند الاستلام، والأجمل أنه منتوج تعاونية نسوية مغربية مرخص من أونسا.»',
    rev2Author: 'خديجة م.',
    rev2City: 'الرباط • زبونة موثقة',
    rev3Text: '«قارورة 15 مل تدوم طويلاً لأن الزيت مركّز وحقيقي 100%. أعطى فروة رأسي انتعاشاً رائعاً وخفف الجفاف والقشرة الخفيفة، سأطلب قارورة ثانية بالتأكيد.»',
    rev3Author: 'إيمان ك.',
    rev3City: 'مراكش • زبونة موثقة',

    // 7. Offre et formulaire
    contactKicker: 'عرض خاص مباشر من التعاونية',
    contactTitle: 'اطلبي زيت أزير العطري الآن',
    contactLead:
      'استفيدي من التوصيل المجاني والدفع عند الاستلام في جميع مدن المغرب — مباشرة من التعاونية الغابوية النسوية أند 2.',
    orderPriceLabel: 'زيت أزير العطري النقي',
    orderPrice: '149 درهم - 15 مل',
    orderShippingIncluded: 'الثمن شامل التوصيل',
    orderQtyLabel: 'الكمية',
    orderGuarantee1: '✓ التوصيل مجاني إلى باب المنزل',
    orderGuarantee2: '✓ الدفع عند الاستلام بدون أي مخاطر',
    orderGuarantee3: '✓ منتوج طبيعي 100% • ONSA PAR.18.27.26',
    orderBtnPrimary: 'اطلب الآن - الدفع عند الاستلام',
    orderBtnWhatsapp: 'للاستفسار تواصل معنا عبر واتساب',
    orderNote: 'للاستفسار تواصل معنا عبر واتساب • مرخص من أونسا PAR.18.27.26',
    formNamePlaceholder: 'الاسم الكامل',
    formPhonePlaceholder: 'رقم الهاتف أو واتساب (+212...)',
    formCityPlaceholder: 'المدينة / عنوان التوصيل',
    formSubmit: 'اطلب الآن - الدفع عند الاستلام',
    formError: 'يرجى إدخال الاسم الكامل ورقم الهاتف والمدينة لتأكيد الطلب.',
    formSuccess: 'شكراً لك! تم تسجيل طلبك بنجاح — يمكنك أيضاً الضغط على زر واتساب أدناه لتأكيد التوصيل فوراً.',

    // 8. FAQ
    faqKicker: 'الأسئلة الشائعة',
    faqTitle: 'كل ما تحتاجين معرفته قبل الطلب',
    faq1Q: 'هل زيت أزير نقي 100% أم مخفف بزيت آخر؟',
    faq1A: 'نعم، زيت أزير هو زيت عطري نقي ومركّز 100% مستخلص من إكليل الجبل البري بالتقطير بالبخار دون أي زيوت حاملة أو إضافات، ولذلك يُنصح دائماً بتخفيف 3 إلى 5 قطرات منه قبل وضعه على فروة الرأس.',
    faq2Q: 'كم تدوم قارورة 15 مل من الاستعمال؟',
    faq2A: 'تحتوي قارورة 15 مل على حوالي 300 قطرة مركّزة؛ وعند استعمال 4 إلى 5 قطرات مرتين في الأسبوع، تكفيك القارورة الواحدة من 6 إلى 8 أشهر تقريباً.',
    faq3Q: 'هل الثمن 149 درهم يشمل مصاريف التوصيل؟',
    faq3A: 'نعم، الثمن 149 درهم شامل للتوصيل إلى جميع المدن المغربية، والدفع يتم نقداً عند الاستلام بعد وصول الطلبية إليك.',
    faq4Q: 'كيف أتحقق من أن المنتوج أصلي ومرخص؟',
    faq4A: 'تحمل كل قارورة شعار التعاونية الغابوية النسوية أند 2 (قصر أند، زاوية سيدي حمزة) ورقم الترخيص الصحي الرسمي ONSA PAR.18.27.26 مطبوعاً بوضوح على الملصق.',
    faq5Q: 'هل يناسب جميع أنواع الشعر؟',
    faq5A: 'نعم، يناسب الشعر الدهني، العادي، والجاف عند تخفيفه بالزيت الحامل المناسب لنوع شعرك (مثل الجوجوبا للشعر الدهني أو الأركان واللوز الحلو للشعر الجاف).',

    // Footer
    footerBrand: 'التعاونية الغابوية النسوية أند 2',
    footerCopy: 'التعاونية الغابوية النسوية أند 2 — قصر أند، الجماعة القروية زاوية سيدي حمزة، المغرب.',
    footerOnsa: 'منتوج طبيعي 100% • ترخيص ONSA PAR.18.27.26'
  },

  en: {
    dir: 'ltr',
    lang: 'en',
    title: 'Zit Azir Essential Oil — 15 ml | Coopérative Forestière AND2',
    announcementBar: 'Crafted by a Moroccan Women’s Cooperative • Delivery Included • Cash on Delivery',
    brandName: 'AND2',
    brandSub: 'Coopérative Forestière',
    navAbout: 'About',
    navIngredients: 'Benefits & Quality',
    navContact: 'Order Now',
    scrollHint: 'Scroll to explore the bottle',

    aboutKicker: 'Rosemary Essential Oil — 15 ml',
    aboutTitle: 'The Power of Nature in Your Hair Care Routine',
    aboutSubtitle: 'Crafted by a Moroccan women’s cooperative',
    aboutLead:
      '100% pure Moroccan rosemary essential oil steam-distilled in Ksar Aned, Zaouiat Sidi Hamza, bringing concentrated botanical care to your scalp and hair.',
    aboutOriginLabel: 'Origin',
    aboutOriginValue: 'Ksar Aned, C.R Zaouiat Sidi Hamza, Morocco',
    aboutPurityLabel: 'Purity Guarantee',
    aboutPurityValue: '100% Natural Product — Steam Distilled',
    aboutOnsaLabel: 'Sanitary Authorization',
    aboutOnsaValue: 'ONSA PAR.18.27.26',
    heroPriceAmount: '149 DH',
    heroPriceShipping: 'Delivery Included',
    aboutCta: 'Order Now — Cash on Delivery',

    trust1Title: 'Free Delivery Included',
    trust1Sub: '24–72h nationwide shipping across Morocco',
    trust2Title: 'Cash on Delivery',
    trust2Sub: 'Inspect your order first, pay safely at delivery',
    trust3Title: '100% Pure & Natural',
    trust3Sub: 'Officially authorized ONSA PAR.18.27.26',
    trust4Title: 'Moroccan Women’s Cooperative',
    trust4Sub: 'Direct from Ksar Aned, Zaouiat Sidi Hamza',

    benKicker: 'Hair Care Benefits',
    benTitle: 'Give Your Hair Nature-Inspired Care',
    benSubtitle: 'Rosemary Essential Oil — 15 ml • Steam-Distilled Rosmarinus Officinalis',
    benLead:
      'Add Zit Azir to your hair care routine after dilution to harness its concentrated botanical essence for a revitalized scalp and stronger-looking hair.',
    ben1Title: 'Scalp Vitality & Fuller Density',
    ben1Desc:
      'Gentle scalp massage with diluted rosemary oil stimulates micro-circulation and energizes roots for visibly fuller, livelier hair.',
    ben2Title: 'Stronger Strands & Reduced Breakage',
    ben2Desc:
      'Nourishes follicles and helps fortify fragile lengths when paired regularly with Moroccan argan, jojoba, or sweet almond carrier oil.',
    ben3Title: 'Purified Scalp & Natural Shine',
    ben3Desc:
      'Helps clarify buildup, balance excess sebum, and leave hair with a crisp herbal freshness and healthy natural luster.',

    qualKicker: 'Proof of Quality & Purity',
    qualTitle: 'Verified Purity Traceable to the Atlas',
    qualLead:
      'Every 15 ml bottle follows strict distillation and bottling standards to protect the volatile aromatic compounds of wild Moroccan rosemary.',
    qual1Tag: 'Extraction Method',
    qual1Title: 'Traditional Steam Distillation',
    qual1Desc: 'Gentle, low-pressure water-vapor distillation with zero chemical solvents.',
    qual2Tag: '100% Pure',
    qual2Title: 'Undiluted Single Botanical Essence',
    qual2Desc: '100% Rosmarinus officinalis leaf oil — zero parabens, silicones, mineral oils, or synthetic perfume.',
    qual3Tag: 'Origin & Certification',
    qual3Title: 'ONSA Authorization PAR.18.27.26',
    qual3Desc: 'Certified 100% natural product harvested and bottled in Ksar Aned, C.R Zaouiat Sidi Hamza.',
    qual4Tag: 'Packaging',
    qual4Title: '15 ml UV-Shielded Amber Glass',
    qual4Desc: 'Dark pharmaceutical amber glass with precision dropper protects potency for 6–8 months of weekly care.',

    useKicker: 'Step-by-Step Usage Guide',
    useTitle: '3 Simple Steps for Your Weekly Hair Ritual',
    useLead: 'Because Zit Azir is 100% pure concentrated essential oil, just a few diluted drops deliver lasting botanical care.',
    use1Title: 'Dilute 3 to 5 Drops',
    use1Desc: 'Mix 3–5 drops of rosemary essential oil into one tablespoon of a natural carrier oil (argan, sweet almond, or jojoba).',
    use2Title: 'Massage Gently Into Scalp',
    use2Desc: 'Apply along the scalp and massage with fingertips in slow circular motions for 5 minutes.',
    use3Title: 'Leave On & Rinse Clean',
    use3Desc: 'Leave for 30–60 minutes before washing with a gentle shampoo. Repeat 2–3 times per week.',
    useCaution:
      'Safety note: Pure concentrated essential oil — always dilute in a carrier oil before topical use, avoid eye contact, and patch-test before first application.',

    storyKicker: 'Our Cooperative Story',
    storyTitle: 'From Moroccan Nature to Your Daily Routine',
    storyLead:
      'In Ksar Aned, C.R Zaouiat Sidi Hamza, the women of Coopérative Forestière Féminine AND2 preserve ancestral Moroccan herbal craft while protecting wild Atlas forests.',
    storyP1Title: 'Sustainable Wild-Harvesting',
    storyP1Desc: 'Wild rosemary sprigs are hand-trimmed selectively so mountain shrubs regenerate naturally every season.',
    storyP2Title: 'Empowering Rural Women',
    storyP2Desc: 'Every bottle directly supports rural women artisans and their families through ethical valorization of aromatic and medicinal plants (PAA).',
    storyP3Title: 'Direct Field-to-Bottle Craft',
    storyP3Desc: 'Sorted, distilled, and bottled directly at the cooperative under ONSA PAR.18.27.26 with zero middlemen.',

    revKicker: 'Authentic Customer Reviews',
    revTitle: 'Loved by Customers Across Morocco',
    revLead: 'Trusted for its unmistakable wild aroma, concentrated purity, and reliable cooperative quality.',
    rev1Text: '“From the very first drop you can tell it is genuinely pure and not diluted like commercial oils. I mix 4 drops with argan oil twice a week and noticed far less shedding after a month.”',
    rev1Author: 'Salma B.',
    rev1City: 'Casablanca • Verified Buyer',
    rev2Text: '“Beautiful amber dropper packaging and very fast 48-hour Cash on Delivery. Knowing it comes directly from a Moroccan women’s cooperative with ONSA certification makes it even better.”',
    rev2Author: 'Khadija M.',
    rev2City: 'Rabat • Verified Buyer',
    rev3Text: '“One 15 ml bottle lasts months because a few drops are enough. My scalp feels refreshed and balanced—definitely ordering again.”',
    rev3Author: 'Imane K.',
    rev3City: 'Marrakech • Verified Buyer',

    contactKicker: 'Direct Cooperative Offer',
    contactTitle: 'Order Your Zit Azir Essential Oil Today',
    contactLead: '149 DH with free delivery included and Cash on Delivery nationwide—direct from Coopérative Forestière Féminine AND2.',
    orderPriceLabel: 'Pure Rosemary Essential Oil',
    orderPrice: '149 DH — 15 ml',
    orderShippingIncluded: 'Delivery Included',
    orderQtyLabel: 'Quantity',
    orderGuarantee1: '✓ Free doorstep delivery included',
    orderGuarantee2: '✓ Safe Cash on Delivery across Morocco',
    orderGuarantee3: '✓ 100% Natural • ONSA PAR.18.27.26',
    orderBtnPrimary: 'Order Now — Cash on Delivery',
    orderBtnWhatsapp: 'Questions? Chat with us on WhatsApp',
    orderNote: 'Questions? Chat with us on WhatsApp • ONSA PAR.18.27.26',
    formNamePlaceholder: 'Your full name',
    formPhonePlaceholder: 'Phone or WhatsApp (+212...)',
    formCityPlaceholder: 'City / Delivery address',
    formSubmit: 'Order Now — Cash on Delivery',
    formError: 'Please fill in your full name, phone number, and delivery city.',
    formSuccess: 'Thank you! Your order request is confirmed — you can also tap WhatsApp below for instant dispatch confirmation.',

    faqKicker: 'Frequently Asked Questions',
    faqTitle: 'Everything You Need to Know Before Ordering',
    faq1Q: 'Is Zit Azir 100% pure essential oil or pre-diluted?',
    faq1A: 'It is 100% pure, undiluted Moroccan rosemary essential oil obtained via steam distillation. Always dilute 3–5 drops in a carrier oil before scalp application.',
    faq2Q: 'How long does one 15 ml bottle last?',
    faq2A: 'Each 15 ml bottle holds roughly 300 drops. Using 4–5 drops twice a week provides about 6 to 8 months of hair care.',
    faq3Q: 'Does 149 DH include delivery?',
    faq3A: 'Yes—149 DH includes free delivery across Morocco, and you pay cash when your order arrives.',
    faq4Q: 'How can I verify authenticity and ONSA certification?',
    faq4A: 'Every bottle carries the Coopérative Forestière Féminine AND2 emblem (Ksar Aned, Zaouiat Sidi Hamza) and official registration ONSA PAR.18.27.26 printed on the label.',
    faq5Q: 'Is it suitable for all hair types?',
    faq5A: 'Yes—simply pair it with the carrier oil suited to your hair type (jojoba for oily scalps, argan or sweet almond for dry hair).',

    footerBrand: 'Coopérative Forestière AND2',
    footerCopy: 'Coopérative Forestière Féminine AND2 — Ksar Aned, C.R Zaouiat Sidi Hamza, Morocco.',
    footerOnsa: '100% Natural Product • ONSA Authorization PAR.18.27.26'
  },

  fr: {
    dir: 'ltr',
    lang: 'fr',
    title: 'Huile Essentielle de Romarin — 15 ml | Coopérative Forestière AND2',
    announcementBar: 'Produit par une coopérative féminine marocaine • Livraison incluse • Paiement à la livraison',
    brandName: 'AND2',
    brandSub: 'Coopérative Forestière',
    navAbout: 'À propos',
    navIngredients: 'Bienfaits & Qualité',
    navContact: 'Commander',
    scrollHint: 'Faites défiler pour découvrir le flacon',

    aboutKicker: 'Huile Essentielle de Romarin — 15 ml',
    aboutTitle: 'La Force de la Nature dans Votre Routine Capillaire',
    aboutSubtitle: 'Produit par une coopérative féminine marocaine',
    aboutLead:
      'Huile essentielle de romarin marocain 100% pure, distillée à la vapeur à Ksar Aned, Zaouiat Sidi Hamza, pour revitaliser naturellement vos cheveux et votre cuir chevelu.',
    aboutOriginLabel: 'Origine',
    aboutOriginValue: 'Ksar Aned, C.R Zaouiat Sidi Hamza, Maroc',
    aboutPurityLabel: 'Garantie de Pureté',
    aboutPurityValue: 'Produit 100% Naturel — Distillé à la vapeur',
    aboutOnsaLabel: 'Autorisation Sanitaire',
    aboutOnsaValue: 'Autorisation ONSA PAR.18.27.26',
    heroPriceAmount: '149 DH',
    heroPriceShipping: 'Livraison incluse',
    aboutCta: 'Commander — Paiement à la livraison',

    trust1Title: 'Livraison Gratuite Incluse',
    trust1Sub: 'Partout au Maroc sous 24 à 72h',
    trust2Title: 'Paiement à la Livraison',
    trust2Sub: 'Vérifiez votre colis et payez en toute sécurité',
    trust3Title: '100% Naturelle & Pure',
    trust3Sub: 'Autorisation sanitaire ONSA PAR.18.27.26',
    trust4Title: 'Coopérative Féminine Marocaine',
    trust4Sub: 'En direct de Ksar Aned, Zaouiat Sidi Hamza',

    benKicker: 'Bienfaits Capillaires',
    benTitle: 'Offrez à Vos Cheveux un Soin Inspiré de la Nature',
    benSubtitle: 'Huile Essentielle de Romarin — 15 ml • Distillée à la vapeur',
    benLead:
      'Intégrez l’huile de romarin diluée à votre routine capillaire pour profiter d’une essence pure reconnue pour tonifier le cuir chevelu et fortifier la chevelure.',
    ben1Title: 'Vitalité du Cuir Chevelu & Densité',
    ben1Desc:
      'Le massage doux à l’huile diluée stimule la microcirculation du cuir chevelu et redonne tonus et volume aux racines.',
    ben2Title: 'Cheveux Plus Forts & Moins de Casse',
    ben2Desc:
      'Fortifie la fibre capillaire et limite la casse lorsqu’elle est associée régulièrement à une huile végétale (argan, jojoba ou amande douce).',
    ben3Title: 'Cuir Chevelu Purifié & Éclat Naturel',
    ben3Desc:
      'Aide à purifier le cuir chevelu, équilibrer l’excès de sébum et révéler une brillance naturelle au parfum herbacé frais.',

    qualKicker: 'Preuves de Qualité',
    qualTitle: 'Une Pureté Certifiée et Traçable',
    qualLead:
      'Chaque flacon de 15 ml suit des standards stricts de distillation et de conditionnement pour préserver tous les actifs du romarin sauvage.',
    qual1Tag: 'Extraction',
    qual1Title: 'Distillation Traditionnelle à la Vapeur',
    qual1Desc: 'Distillation douce à la vapeur d’eau, sans solvants chimiques ni chauffage excessif.',
    qual2Tag: 'Pureté 100%',
    qual2Title: 'Huile Essentielle Pure Sans Additifs',
    qual2Desc: '100% Rosmarinus officinalis pur : zéro parabènes, silicones, huiles minérales ou parfums de synthèse.',
    qual3Tag: 'Origine & Certification',
    qual3Title: 'Autorisation ONSA PAR.18.27.26',
    qual3Desc: 'Produit 100% naturel récolté et mis en flacon à Ksar Aned, C.R Zaouiat Sidi Hamza.',
    qual4Tag: 'Conditionnement',
    qual4Title: 'Verre Ambré 15 ml avec Compte-Gouttes',
    qual4Desc: 'Le verre ambré anti-UV protège les actifs aromatiques pour 6 à 8 mois de soin hebdomadaire.',

    useKicker: 'Mode d’Utilisation',
    useTitle: '3 Étapes Simples pour Votre Routine Hebdomadaire',
    useLead: 'Parce que cette huile essentielle est pure et concentrée à 100%, quelques gouttes diluées suffisent.',
    use1Title: 'Diluez 3 à 5 Gouttes',
    use1Desc: 'Mélangez 3 à 5 gouttes dans une cuillère à soupe d’huile végétale (argan, amande douce ou jojoba).',
    use2Title: 'Massez le Cuir Chevelu',
    use2Desc: 'Appliquez raie par raie puis massez délicatement du bout des doigts pendant 5 minutes.',
    use3Title: 'Laissez Poser puis Lavez',
    use3Desc: 'Laissez poser 30 à 60 minutes avant un shampoing doux. À renouveler 2 à 3 fois par semaine.',
    useCaution:
      'Précaution : huile essentielle pure et concentrée — toujours diluer dans une huile végétale avant application, éviter le contact avec les yeux.',

    storyKicker: 'Histoire de la Coopérative',
    storyTitle: 'De la Nature Marocaine à Votre Routine de Soin',
    storyLead:
      'À Ksar Aned (C.R Zaouiat Sidi Hamza), les femmes de la Coopérative Forestière Féminine AND2 perpétuent un savoir-faire artisanal respectueux des forêts de l’Atlas.',
    storyP1Title: 'Cueillette Sauvage Durable',
    storyP1Desc: 'Les tiges de romarin sauvage sont cueillies à la main de façon raisonnée afin de préserver la régénération naturelle.',
    storyP2Title: 'Autonomisation des Femmes Rurales',
    storyP2Desc: 'Chaque flacon soutient directement les artisanes rurales à travers la valorisation éthique des plantes aromatiques et médicinales (PAA).',
    storyP3Title: 'Circuit Court Certifié',
    storyP3Desc: 'Récoltée, distillée et conditionnée sur place sous autorisation ONSA PAR.18.27.26 sans intermédiaires.',

    revKicker: 'Avis Authentiques',
    revTitle: 'Elles Ont Adopté Notre Huile de Romarin',
    revLead: 'Appréciée partout au Maroc pour sa pureté concentrée, son parfum authentique et sa qualité coopérative.',
    rev1Text: '« Dès l’ouverture on sent que c’est une vraie huile essentielle pure. Je mélange 4 gouttes avec de l’argan deux fois par semaine et la différence est nette après un mois. »',
    rev1Author: 'Salma B.',
    rev1City: 'Casablanca • Cliente vérifiée',
    rev2Text: '« Flacon compte-gouttes très pratique et livraison rapide en 48h avec paiement à la livraison. Savoir qu’elle vient d’une coopérative féminine autorisée ONSA rassure énormément. »',
    rev2Author: 'Khadija M.',
    rev2City: 'Rabat • Cliente vérifiée',
    rev3Text: '« Les 15 ml durent des mois tellement l’huile est concentrée. Mon cuir chevelu est apaisé et frais, je recommande vivement. »',
    rev3Author: 'Imane K.',
    rev3City: 'Marrakech • Cliente vérifiée',

    contactKicker: 'Offre Directe Coopérative',
    contactTitle: 'Commandez Votre Huile de Romarin Pure',
    contactLead: '149 DH livraison gratuite incluse et paiement à la livraison partout au Maroc — en direct de la Coopérative AND2.',
    orderPriceLabel: 'Huile Essentielle Pure',
    orderPrice: '149 DH — 15 ml',
    orderShippingIncluded: 'Livraison incluse',
    orderQtyLabel: 'Quantité',
    orderGuarantee1: '✓ Livraison gratuite incluse à domicile',
    orderGuarantee2: '✓ Paiement à la livraison sans risque',
    orderGuarantee3: '✓ 100% Naturelle • ONSA PAR.18.27.26',
    orderBtnPrimary: 'Commander — Paiement à la livraison',
    orderBtnWhatsapp: 'Une question ? Contactez-nous sur WhatsApp',
    orderNote: 'Une question ? Contactez-nous sur WhatsApp • ONSA PAR.18.27.26',
    formNamePlaceholder: 'Votre nom complet',
    formPhonePlaceholder: 'Téléphone ou WhatsApp (+212...)',
    formCityPlaceholder: 'Ville / Adresse de livraison',
    formSubmit: 'Commander — Paiement à la livraison',
    formError: 'Veuillez renseigner votre nom complet, téléphone et ville.',
    formSuccess: 'Merci ! Votre commande est enregistrée — cliquez sur WhatsApp ci-dessous pour confirmation immédiate.',

    faqKicker: 'Questions Fréquentes',
    faqTitle: 'Tout Savoir Avant de Commander',
    faq1Q: 'L’huile est-elle 100% pure ou déjà diluée ?',
    faq1A: 'C’est une huile essentielle 100% pure et concentrée obtenue par distillation à la vapeur. Il faut toujours la diluer (3 à 5 gouttes dans une huile végétale) avant application.',
    faq2Q: 'Combien de temps dure un flacon de 15 ml ?',
    faq2A: 'Un flacon de 15 ml contient environ 300 gouttes, soit 6 à 8 mois d’utilisation à raison de 4 à 5 gouttes deux fois par semaine.',
    faq3Q: 'Le prix de 149 DH inclut-il la livraison ?',
    faq3A: 'Oui, 149 DH inclut la livraison partout au Maroc avec paiement en espèces à la réception.',
    faq4Q: 'Comment vérifier l’authenticité et l’autorisation ONSA ?',
    faq4A: 'Chaque flacon porte le sceau de la Coopérative Forestière Féminine AND2 (Ksar Aned, Zaouiat Sidi Hamza) et la mention officielle ONSA PAR.18.27.26.',
    faq5Q: 'Convient-elle à tous les types de cheveux ?',
    faq5A: 'Oui, il suffit de choisir l’huile végétale adaptée à votre cuir chevelu (jojoba pour cheveux gras, argan ou amande douce pour cheveux secs).',

    footerBrand: 'Coopérative Forestière AND2',
    footerCopy: 'Coopérative Forestière Féminine AND2 — Ksar Aned, C.R Zaouiat Sidi Hamza, Maroc.',
    footerOnsa: 'Produit 100% Naturel • Autorisation ONSA PAR.18.27.26'
  }
};
