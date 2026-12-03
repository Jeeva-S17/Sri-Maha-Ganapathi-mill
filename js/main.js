/* ============================================================
   Sri Maha Ganapathi Mill — Main JavaScript
   Warm Artisanal Editorial Theme · Full Bilingual EN / TA
   ============================================================ */

/* ---------- 1. Complete Translation Dictionary ---------- */
const translations = {
  en: {
    /* Navbar */
    nav_brand_sub: "ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில்",
    nav_home: "Home",
    nav_products: "Products",
    nav_story: "Our story",
    nav_enquire: "Enquire",

    /* Hero & Editorial Band */
    hero_pill_badge: "ESTABLISHED 1985 · MUTHUPETTAI",
    hero_title_tamil: "ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில்",
    hero_banner_desc: "Traditional Stone-Ground Flours, Aromatic Spices & 100% Pure Mara Chekku Oils. Ground fresh daily in Muthupettai with three generations of trusted purity.",
    hero_btn_products: "Explore Products ↓",
    hero_btn_whatsapp: "Contact Us 📞",
    hero_eyebrow: "A USEFUL LOCAL STOP",
    hero_heading: "Made for everyday cooking",
    hero_subtext: "Browse our starting range and tell us what you need. Product availability may vary — enquire for today's stock.",
    hero_tamil_tagline: "“தரமான மாவு, நம்பகமான சேவை”",
    stat_years: "Years Legacy",
    stat_products: "Fresh Flours",
    stat_pure: "Stone Ground",

    /* Products Header & Filter */
    products_eyebrow: "BROWSE THE RANGE",
    products_title: "Products",
    products_view_details: "View details →",
    cat_all: "All Products",
    cat_oil: "Mara Chekku Oils",
    cat_flour: "Flours & Grains",
    cat_rice: "Rice Products",
    cat_spice: "Spices & Masala",
    cat_special: "Specials",
    btn_enquire: "Enquire Now",
    modal_pack_label: "Available Packs",
    modal_whatsapp_btn: "Order on WhatsApp",

    /* Product Tags */
    tag_bestseller: "Bestseller",
    tag_popular: "Popular",
    tag_healthy: "Healthy",
    tag_daily: "Daily Use",
    tag_spicy: "Spicy",
    tag_pure: "Pure",
    tag_aromatic: "Aromatic",
    tag_premium: "Premium",
    tag_versatile: "Versatile",
    tag_signature: "Signature",
    tag_traditional: "Traditional",
    tag_essential: "Essential",
    tag_marachekku: "100% Mara Chekku",

    /* Product Cards */
    prod1_name: "Wheat Flour (Atta)",
    prod1_desc: "Finely ground whole wheat flour, perfect for soft rotis and chapatis. Stone-ground to retain nutrients.",
    prod1_avail: "500g, 1kg, 5kg",

    prod2_name: "Rice Flour",
    prod2_desc: "Silky smooth rice flour ideal for idiyappam, kozhukattai, and traditional sweets.",
    prod2_avail: "500g, 1kg",

    prod3_name: "Ragi Flour",
    prod3_desc: "Nutritious finger millet flour, great for porridge, dosa, and healthy rotis.",
    prod3_avail: "500g, 1kg",

    prod4_name: "Idli/Dosa Batter Flour",
    prod4_desc: "Ready-to-use blend of rice and urad dal flour for perfect idlis and crispy dosas.",
    prod4_avail: "500g, 1kg",

    prod5_name: "Chilli Powder",
    prod5_desc: "Vibrant red chilli powder made from handpicked Guntur chillies. Adds authentic heat and rich colour.",
    prod5_avail: "100g, 250g, 500g",

    prod6_name: "Turmeric Powder",
    prod6_desc: "Pure turmeric powder with high curcumin content. Bright colour, earthy aroma, and natural wellness.",
    prod6_avail: "100g, 250g, 500g",

    prod7_name: "Coriander Powder",
    prod7_desc: "Freshly ground coriander seeds powder for aromatic curries, gravies, and traditional rasam.",
    prod7_avail: "100g, 250g, 500g",

    prod8_name: "Multigrain Flour",
    prod8_desc: "A balanced healthy blend of wheat, ragi, jowar, and bajra for nutritious, fibre-rich rotis.",
    prod8_avail: "500g, 1kg",

    prod9_name: "Besan (Gram Flour)",
    prod9_desc: "Fine chickpea flour for pakoras, traditional sweets, and batters. Silky texture with nutty aroma.",
    prod9_avail: "250g, 500g, 1kg",

    prod10_name: "Sambar Powder",
    prod10_desc: "Our signature family spice blend for authentic South Indian sambar. Perfected over four decades.",
    prod10_avail: "100g, 250g, 500g",

    prod11_name: "Bajra Flour",
    prod11_desc: "Pearl millet flour, ideal for wholesome traditional rotis and immunity-boosting kambu koozh.",
    prod11_avail: "500g, 1kg",

    prod12_name: "Cumin Powder",
    prod12_desc: "Aromatic cumin powder for adding warm, earthy flavour and digestion support to your daily cooking.",
    prod12_avail: "100g, 250g",

    prod13_name: "Coconut Oil (100% Mara Chekku)",
    prod13_desc: "100% pure cold-pressed coconut oil extracted using traditional wooden chekku. Unrefined, unbleached, with fresh natural coconut aroma. Perfect for cooking and hair care.",
    prod13_avail: "500ml, 1L, 5L",

    prod14_name: "Sesame Oil / Gingelly (Mara Chekku)",
    prod14_desc: "Authentic wooden chekku cold-pressed sesame oil prepared with traditional palm jaggery. Rich golden colour, intense aroma, and packed with natural antioxidants.",
    prod14_avail: "500ml, 1L, 5L",

    prod15_name: "Groundnut Oil (Mara Chekku)",
    prod15_desc: "Traditional wooden cold-pressed peanut oil from handpicked premium groundnuts. Rich in nutrients, zero cholesterol, zero chemical processing, and ideal for daily cooking.",
    prod15_avail: "1L, 5L",

    /* Story Section */
    about_badge: "SINCE 1985 · MUTHUPETTAI",
    about_title: "A Legacy of Purity & Stone Grinding",
    about_p1: "Founded in 1985, Sri Maha Ganapathi Mill began as a humble neighbourhood flour mill with a single stone grinder and an unwavering commitment to purity. Today, three generations later, we continue to serve the Muthupettai community with the same dedication.",
    about_p2: "Unlike modern commercial steel rollers that overheat and strip away grain nutrients, our traditional stone mills grind at low temperatures to preserve natural oils, aroma, and fiber. We also offer custom grinding for personal grain stocks and bulk supplies for local restaurants.",

    /* Why Us */
    why_badge: "WHY CHOOSE US",
    why_title: "The Sri Maha Ganapathi Difference",
    why1_title: "Traditional Stone Grinding",
    why1_desc: "Natural stone grinding retains essential vitamins, wheat germ, and nutrition that industrial high-speed mills strip away.",
    why2_title: "Ground Fresh Daily",
    why2_desc: "We grind fresh every morning. No months-old warehouse packages — only freshly prepared flours packed with natural aroma.",
    why3_title: "Zero Additives",
    why3_desc: "100% pure grains and spices. Absolutely no bleaching agents, preservatives, artificial colourings, or fillers.",
    why4_title: "Trusted for 40+ Years",
    why4_desc: "Serving generations of families and local Muthupettai caterers with consistent quality and friendly neighbourhood service.",
    why5_title: "Custom Grinding",
    why5_desc: "எங்களிடம் : மிளகாய், மல்லி, அரிசி, எள், தேங்காய், கடலை அரைத்து தரப்படும். (Chilli, Coriander, Rice, Sesame, Coconut, Groundnut custom ground to order).",
    why6_title: "Direct Mill Pricing",
    why6_desc: "No middleman markups. Enjoy premium artisanal stone-ground freshness at fair, local neighbourhood pricing.",

    /* Testimonials */
    testimonials_badge: "COMMUNITY VOICES",
    testimonials_title: "What Our Customers Say",
    review1_text: "“We have been buying wheat flour from Ganapathi Mill for over 15 years. The chapatis stay soft until the evening. The quality never changes.”",
    review1_name: "Priya Shankar",
    review1_role: "Home Cook, RS Puram",
    review2_text: "“As a restaurant owner, consistent texture is critical. Sri Maha Ganapathi Mill provides freshly ground flour every week on time. Their sambar powder is our signature touch.”",
    review2_name: "Kumar Rajan",
    review2_role: "Restaurant Owner, Gandhipuram",
    review3_text: "“The stone-ground ragi and bajra flours are pure and aromatic. You can easily taste the difference compared to commercial brand packets.”",
    review3_name: "Meenakshi Devi",
    review3_role: "Mother & Health Enthusiast",

    /* Store Info & Hours */
    contact_badge: "FIND & CONNECT",
    contact_title: "Store Details & Enquiry",
    store_address_title: "Store Address",
    store_address: "Sri Maha Ganapathi Flour & Oil Mill, Thurapathi Kovil Mannarkudi Road, Hospital Street, Opp. Sandhai (சந்தை எதிர்புறம்), Muthupettai, Tamil Nadu 614704",
    store_hours_title: "Business Hours",
    hours_mon: "Monday",
    hours_tue: "Tuesday",
    hours_wed: "Wednesday",
    hours_thu: "Thursday",
    hours_fri: "Friday",
    hours_sat: "Saturday",
    hours_sun: "Sunday",
    contact_phone_title: "Call Us",
    contact_wa_title: "WhatsApp",
    contact_email_title: "Email Us",

    /* Form */
    form_title: "Make an Enquiry",
    form_desc: "Tell us your product requirements or grain grinding questions. We reply quickly via WhatsApp.",
    form_name_label: "Your Name *",
    form_name_ph: "Enter full name",
    form_phone_label: "Phone / WhatsApp *",
    form_phone_ph: "10-digit number",
    form_product_label: "Product of Interest",
    form_product_ph: "Select a product",
    form_product_other: "Custom Grinding / Bulk Order",
    form_msg_label: "Message / Quantity Needed",
    form_msg_ph: "E.g., need 10kg wheat flour for delivery...",
    form_submit: "Send Enquiry via WhatsApp 💬",
    form_success_title: "Enquiry Sent Successfully!",
    form_success_desc: "Thank you for contacting Sri Maha Ganapathi Mill. We will get back to you shortly.",

    /* Footer */
    footer_about: "Muthupettai's trusted traditional stone-ground flour mill since 1985. Delivering unadulterated freshness and time-tested quality for your family's daily cooking.",
    footer_quick_links: "Quick Navigation",
    footer_products: "Popular Items"
  },

  ta: {
    /* Navbar */
    nav_brand_sub: "ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில்",
    nav_home: "முகப்பு",
    nav_products: "பொருட்கள்",
    nav_story: "எங்கள் கதை",
    nav_enquire: "விசாரணை",

    /* Hero & Editorial Band */
    hero_pill_badge: "1985 முதல் · முத்துப்பேட்டை",
    hero_title_tamil: "ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில்",
    hero_banner_desc: "பாரம்பரிய கல் அரைப்பு மாவுகள், நறுமண மசாலாக்கள் மற்றும் 100% தூய மரச்செக்கு எண்ணெய். மூன்று தலைமுறை நம்பிக்கையுடன் முத்துப்பேட்டையில் தினமும் புதிதாக அரைக்கப்படுகிறது.",
    hero_btn_products: "பொருட்களைக் காண்க ↓",
    hero_btn_whatsapp: "தொடர்பு கொள்ளுங்கள் 📞",
    hero_eyebrow: "நம்பகமான உள்ளூர் ஆலை",
    hero_heading: "அன்றாட சமையலுக்கான தூய பொருட்கள்",
    hero_subtext: "எங்கள் பாரம்பரிய மாவுகளின் பட்டியலைப் பார்த்து, உங்களுக்குத் தேவையானதைத் தெரிவியுங்கள். அன்றைய இருப்பிற்கு விசாரிக்கவும்.",
    hero_tamil_tagline: "“தரமான மாவு, நம்பகமான சேவை”",
    stat_years: "ஆண்டுகால மரபு",
    stat_products: "புதிய மாவுகள்",
    stat_pure: "பாரம்பரிய கல் அரைப்பு",

    /* Products Header & Filter */
    products_eyebrow: "பொருட்களைக் காண்க",
    products_title: "பொருட்கள்",
    products_view_details: "விவரங்களைக் காண்க →",
    cat_all: "அனைத்தும்",
    cat_oil: "மரச்செக்கு எண்ணெய்",
    cat_flour: "மாவுகள் & தானியங்கள்",
    cat_rice: "அரிசி பொருட்கள்",
    cat_spice: "மசாலா & பொடிகள்",
    cat_special: "சிறப்பு வகைகள்",
    btn_enquire: "விசாரிக்க",
    modal_pack_label: "கிடைக்கும் அளவுகள்",
    modal_whatsapp_btn: "வாட்ஸ்அப்பில் ஆர்டர் செய்ய",

    /* Product Tags */
    tag_bestseller: "விற்பனையில் முதலிடம்",
    tag_popular: "பிரபலமானது",
    tag_healthy: "ஆரோக்கியமானது",
    tag_daily: "தினசரி பயன்பாடு",
    tag_spicy: "காரமானது",
    tag_pure: "தூய்மையானது",
    tag_aromatic: "நறுமணமிக்கது",
    tag_premium: "பிரீமியம்",
    tag_versatile: "பல்துறை",
    tag_signature: "தனித்துவம்",
    tag_traditional: "பாரம்பரியம்",
    tag_essential: "அத்தியாவசியம்",
    tag_marachekku: "100% தூய மரச்செக்கு",

    /* Product Cards */
    prod1_name: "கோதுமை மாவு (ஆட்டா)",
    prod1_desc: "மெல்லிய ரொட்டி மற்றும் சப்பாத்திக்கு ஏற்ற, நுண்ணிய முழு கோதுமை மாவு. ஊட்டச்சத்துகளை தக்கவைக்க கல் அரைப்பு.",
    prod1_avail: "500 கிராம், 1 கிலோ, 5 கிலோ",

    prod2_name: "அரிசி மாவு",
    prod2_desc: "இடியாப்பம், கொழுக்கட்டை மற்றும் பாரம்பரிய இனிப்புகளுக்கு ஏற்ற மென்மையான அரிசி மாவு.",
    prod2_avail: "500 கிராம், 1 கிலோ",

    prod3_name: "ராகி மாவு (கேழ்வரகு)",
    prod3_desc: "கூழ், தோசை மற்றும் ஆரோக்கியமான ரொட்டிக்கு ஏற்ற சத்தான கேழ்வரகு மாவு.",
    prod3_avail: "500 கிராம், 1 கிலோ",

    prod4_name: "இட்லி/தோசை மாவு",
    prod4_desc: "சரியான இட்லி மற்றும் மொறுமொறுப்பான தோசைக்கான அரிசி மற்றும் உளுந்து மாவு கலவை.",
    prod4_avail: "500 கிராம், 1 கிலோ",

    prod5_name: "மிளகாய் பொடி",
    prod5_desc: "கைகளால் தேர்ந்தெடுக்கப்பட்ட குண்டூர் மிளகாயிலிருந்து தயாரிக்கப்பட்ட தூய சிவப்பு மிளகாய் பொடி.",
    prod5_avail: "100 கிராம், 250 கிராம், 500 கிராம்",

    prod6_name: "மஞ்சள் பொடி",
    prod6_desc: "அதிக குர்குமின் கொண்ட தூய மஞ்சள் பொடி. பிரகாசமான நிறம், நறுமணம் மற்றும் இயற்கை ஆரோக்கியம்.",
    prod6_avail: "100 கிராம், 250 கிராம், 500 கிராம்",

    prod7_name: "கொத்தமல்லி பொடி",
    prod7_desc: "நறுமண கறிகள், குழம்புகள் மற்றும் ரசத்திற்கான புதிதாக அரைக்கப்பட்ட தனியா பொடி.",
    prod7_avail: "100 கிராம், 250 கிராம், 500 கிராம்",

    prod8_name: "பல தானிய மாவு",
    prod8_desc: "ஊட்டச்சத்தான ரொட்டிக்கு கோதுமை, ராகி, சோளம் மற்றும் கம்பு ஆகியவற்றின் சத்தான கலவை.",
    prod8_avail: "500 கிராம், 1 கிலோ",

    prod9_name: "கடலை மாவு (பேசன்)",
    prod9_desc: "பக்கோடா, இனிப்புகள் மற்றும் பஜ்ஜிக்கு ஏற்ற பட்டுப் போன்ற மென்மையான கடலை மாவு.",
    prod9_avail: "250 கிராம், 500 கிராம், 1 கிலோ",

    prod10_name: "சாம்பார் பொடி",
    prod10_desc: "உண்மையான தென்னிந்திய சாம்பாருக்கான எங்கள் பாரம்பரிய மசாலா கலவை. 40 ஆண்டுகால குடும்ப செய்முறை.",
    prod10_avail: "100 கிராம், 250 கிராம், 500 கிராம்",

    prod11_name: "கம்பு மாவு",
    prod11_desc: "பாரம்பரிய ரொட்டி மற்றும் சத்தான கம்மங்கூழுக்கு ஏற்ற உயர்தர கம்பு மாவு.",
    prod11_avail: "500 கிராம், 1 கிலோ",

    prod12_name: "சீரக பொடி",
    prod12_desc: "உங்கள் சமையலில் தனித்துவ நறுமணத்தையும் செரிமான நன்மையையும் சேர்க்கும் தூய சீரக பொடி.",
    prod12_avail: "100 கிராம், 250 கிராம்",

    prod13_name: "தேங்காய் எண்ணெய் (100% மரச்செக்கு)",
    prod13_desc: "பாரம்பரிய மரச்செக்கில் பிழியப்பட்ட 100% தூய தேங்காய் எண்ணெய். எந்தவித ரசாயனமும் இல்லாத இயற்கை நறுமணத்துடன் சமையல் மற்றும் தலைமுடி பராமரிப்புக்கு சிறந்தது.",
    prod13_avail: "500 மிலி, 1 லிட்டர், 5 லிட்டர்",

    prod14_name: "நல்லெண்ணெய் (மரச்செக்கு)",
    prod14_desc: "பனை வெல்லம் சேர்த்து பாரம்பரிய மரச்செக்கில் பிழியப்பட்ட உயர்தர நல்லெண்ணெய். தனித்துவ நறுமணம், பொன்னிறம் மற்றும் இயற்கை சத்துக்கள் நிறைந்தது.",
    prod14_avail: "500 மிலி, 1 லிட்டர், 5 லிட்டர்",

    prod15_name: "கடலை எண்ணெய் (மரச்செக்கு)",
    prod15_desc: "தேர்ந்தெடுக்கப்பட்ட தரமான வேர்க்கடலையிலிருந்து மரச்செக்கில் பிழியப்பட்ட தூய கடலை எண்ணெய். கொலஸ்ட்ரால் இல்லாத அன்றாட ஆரோக்கிய சமையலுக்கு ஏற்றது.",
    prod15_avail: "1 லிட்டர், 5 லிட்டர்",

    /* Story Section */
    about_badge: "1985 முதல் · முத்துப்பேட்டை",
    about_title: "தூய்மை & கல் அரைப்பின் நீடித்த மரபு",
    about_p1: "1985 இல் நிறுவப்பட்ட ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில் ஒரு கல் அரைப்பான் மற்றும் தூய்மைக்கான உறுதிப்பாட்டுடன் ஒரு சிறிய ஆலையாக தொடங்கியது. இன்று, மூன்று தலைமுறைகளுக்குப் பிறகும், அதே அர்ப்பணிப்புடன் முத்துப்பேட்டை மக்களுக்கு சேவை செய்கிறோம்.",
    about_p2: "தானியங்களின் ஊட்டச்சத்தை அழிக்கும் எஃகு ரோலர்கள் போலன்றி, நமது பாரம்பரிய கல் அரைப்பான்கள் குறைந்த வெப்பநிலையில் அரைத்து இயற்கை எண்ணெய்களையும் சத்துக்களையும் பாதுகாக்கின்றன. விருப்ப அரைப்பு மற்றும் மொத்த ஆர்டர்களும் வழங்குகிறோம்.",

    /* Why Us */
    why_badge: "ஏன் எங்களைத் தேர்ந்தெடுக்க வேண்டும்",
    why_title: "ஸ்ரீ மகாகணபதியின் தனிச்சிறப்பு",
    why1_title: "பாரம்பரிய கல் அரைப்பு",
    why1_desc: "நவீன அதிவேக ஆலைகள் அழிக்கும் இயற்கை வைட்டமின்கள் மற்றும் தாதுக்களை நமது கல் அரைப்பு முழுமையாக பாதுகாக்கிறது.",
    why2_title: "தினமும் புதிதாக அரைக்கப்படுகிறது",
    why2_desc: "ஒவ்வொரு காலையிலும் புதிதாக அரைக்கிறோம். பழைய கிடங்கு பாக்கெட்டுகள் இல்லை — இன்றே அரைக்கப்பட்ட புத்தம் புதிய மாவு.",
    why3_title: "சேர்க்கைகள் எதுவுமில்லை",
    why3_desc: "100% இயற்கை தானியங்கள். ப்ளீச்சிங் ஏஜெண்டுகள், கெமிக்கல்கள், செயற்கை நிறமிகள் எதுவும் இல்லை.",
    why4_title: "40+ ஆண்டுகால நம்பிக்கை",
    why4_desc: "மூன்று தலைமுறை குடும்பங்கள் மற்றும் முத்துப்பேட்டையின் முன்னணி உணவகங்களின் மாறாத நம்பிக்கை.",
    why5_title: "விருப்பப்படி அரைத்துத் தருதல்",
    why5_desc: "எங்களிடம் : மிளகாய், மல்லி, அரிசி, எள், தேங்காய், கடலை அரைத்து தரப்படும். விருப்பத்திற்கேற்ப நைஸாகவோ அல்லது கரகரப்பாகவோ அரைத்து தருகிறோம்.",
    why6_title: "நேரடி ஆலை விலை",
    why6_desc: "இடைத்தரகர்கள் இல்லாததால் பிரீமியம் கல் அரைப்புத் தரத்தை மலிவான மற்றும் நியாயமான விலையில் பெறலாம்.",

    /* Testimonials */
    testimonials_badge: "வாடிக்கையாளர் கருத்துகள்",
    testimonials_title: "எங்கள் வாடிக்கையாளர்கள் கூறுவது",
    review1_text: "“நாங்கள் 15 ஆண்டுகளாக கணபதி மில்லில் கோதுமை மாவு வாங்குகிறோம். சப்பாத்திகள் மாலை வரை மென்மையாக இருக்கும். தரத்தில் சமரசம் இல்லை.”",
    review1_name: "பிரியா சங்கர்",
    review1_role: "குடும்பத் தலைவி, ஆர்.எஸ். புரம்",
    review2_text: "“உணவகத்திற்கு நம்பகமான மாவு தரம் தேவை. ஸ்ரீ மகாகணபதி மில் வாரந்தோறும் சரியான நேரத்தில் புதிய மாவை வழங்குகிறது. இவர்களின் சாம்பார் பொடி மிகச் சிறப்பு.”",
    review2_name: "குமார் ராஜன்",
    review2_role: "உணவக உரிமையாளர், காந்திபுரம்",
    review3_text: "“இங்குள்ள கல் அரைப்பு ராகி மற்றும் கம்பு மாவு மிகவும் தூய்மையானது. பாக்கெட் பிராண்டுகளை விட இதன் சுவையும் நறுமணமும் அலாதியானது.”",
    review3_name: "மீனாட்சி தேவி",
    review3_role: "ஆரோக்கிய ஆர்வலர்",

    /* Store Info & Hours */
    contact_badge: "கண்டறிய & தொடர்பு கொள்ள",
    contact_title: "கடை விவரங்கள் & விசாரணை",
    store_address_title: "கடை முகவரி",
    store_address: "ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில், துரௌபதி கோவில் மன்னார்குடி ரோடு, மருத்துவமனை தெரு, சந்தை எதிர்புறம், முத்துப்பேட்டை, தமிழ்நாடு - 614704",
    store_hours_title: "வணிக நேரம்",
    hours_mon: "திங்கட்கிழமை",
    hours_tue: "செவ்வாய்க்கிழமை",
    hours_wed: "புதன்கிழமை",
    hours_thu: "வியாழக்கிழமை",
    hours_fri: "வெள்ளிக்கிழமை",
    hours_sat: "சனிக்கிழமை",
    hours_sun: "ஞாயிற்றுக்கிழமை",
    contact_phone_title: "அழைக்க",
    contact_wa_title: "வாட்ஸ்அப்",
    contact_email_title: "மின்னஞ்சல்",

    /* Form */
    form_title: "விசாரணை அனுப்பவும்",
    form_desc: "உங்கள் தேவைப்படும் பொருட்கள் அல்லது அரைப்பு விவரங்களை எழுதவும். வாட்ஸ்அப் மூலம் உடனடியாக பதிலளிப்போம்.",
    form_name_label: "உங்கள் பெயர் *",
    form_name_ph: "முழு பெயரை உள்ளிடவும்",
    form_phone_label: "தொலைபேசி / வாட்ஸ்அப் *",
    form_phone_ph: "10 இலக்க எண்",
    form_product_label: "தேவையான பொருள்",
    form_product_ph: "பொருளைத் தேர்ந்தெடுக்கவும்",
    form_product_other: "விருப்ப அரைப்பு / மொத்த ஆர்டர்",
    form_msg_label: "செய்தி / தேவையான அளவு",
    form_msg_ph: "எ.கா: 10 கிலோ கோதுமை மாவு தேவை...",
    form_submit: "வாட்ஸ்அப் மூலம் அனுப்பவும் 💬",
    form_success_title: "விசாரணை அனுப்பப்பட்டது!",
    form_success_desc: "தொடர்பு கொண்டதற்கு நன்றி. ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில் விரைவில் உங்களைத் தொடர்புகொள்ளும்.",

    /* Footer */
    footer_about: "1985 முதல் முத்துப்பேட்டையில் உங்கள் நம்பகமான பாரம்பரிய கல் அரைப்பு மாவு & ஆயில் ஆலை. குடும்ப சமையலுக்கு தூய, புதிய மாவுகள் மற்றும் செக்கு எண்ணெய்களை வழங்குகிறோம்.",
    footer_quick_links: "விரைவு இணைப்புகள்",
    footer_products: "பிரபலமான பொருட்கள்"
  }
};

/* ---------- Globals ---------- */
const WHATSAPP_NUMBER = "919750493150";
let currentLang = "en";

/* =============================================================
   2. Language Switching Logic (Single Pill Button)
   ============================================================= */
function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  if (!t) return;

  /* data-i18n → textContent */
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  /* data-i18n-placeholder → placeholder */
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key] !== undefined) {
      el.placeholder = t[key];
    }
  });

  /* Update Lang Pill Button Label */
  const labelEl = document.querySelector("#langBtnLabel");
  if (labelEl) {
    labelEl.textContent = lang === "en" ? "தமிழ்" : "English";
  }

  /* HTML lang attribute */
  document.documentElement.lang = lang;

  /* Persist */
  try {
    localStorage.setItem("smg-preferred-lang", lang);
  } catch (e) {}
}

function initLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem("smg-preferred-lang");
  } catch (e) {}

  const initialLang = saved && translations[saved] ? saved : "en";
  applyLanguage(initialLang);

  const toggleBtn = document.querySelector("#langToggleBtn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextLang = currentLang === "en" ? "ta" : "en";
      applyLanguage(nextLang);
    });
  }
}

/* =============================================================
   3. Mobile Navigation Drawer
   ============================================================= */
function initMobileNav() {
  const hamburger = document.querySelector("#hamburgerBtn");
  const navMenu = document.querySelector("#navMenu");
  if (!hamburger || !navMenu) return;

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  /* Close on nav link click */
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  /* Close on outside tap */
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });
}

/* =============================================================
   4. Smooth Scrolling & Active State
   ============================================================= */
function initSmoothScroll() {
  const OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* Update active nav link on scroll */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 120;
      let currentId = "";

      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });

      /* Navbar shadow effect */
      const navbar = document.querySelector("#navbar");
      if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
      }
    },
    { passive: true }
  );
}

/* =============================================================
   5. Category Filter Pills
   ============================================================= */
function initCategoryFilter() {
  const pills = document.querySelectorAll("#categoryFilter .cat-pill");
  const cards = document.querySelectorAll(".product-card");
  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const cat = pill.dataset.category;

      cards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.style.transition = "opacity 0.25s ease, transform 0.25s ease";
        card.style.opacity = "0";
        card.style.transform = "scale(0.97)";

        setTimeout(() => {
          card.style.display = match ? "flex" : "none";
          if (match) {
            void card.offsetWidth;
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }
        }, 180);
      });
    });
  });
}

/* =============================================================
   6. Enquiry Form Submission & Product Card Action
   ============================================================= */
function scrollToEnquiryWithProduct(prodName) {
  const productSelect = document.querySelector("#product");
  const nameInput = document.querySelector("#name");
  const contactSection = document.querySelector("#contact");

  if (contactSection) {
    const top = contactSection.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top, behavior: "smooth" });
  }

  setTimeout(() => {
    if (productSelect && prodName) {
      productSelect.value = prodName;
      if (!productSelect.value || productSelect.selectedIndex === 0) {
        for (let i = 0; i < productSelect.options.length; i++) {
          if (productSelect.options[i].value === prodName || productSelect.options[i].text.includes(prodName)) {
            productSelect.selectedIndex = i;
            break;
          }
        }
      }
    }
    if (nameInput) nameInput.focus();
  }, 450);
}

function initProductModal() {
  const modal = document.querySelector("#productModal");
  if (!modal) return;

  const closeBtn = modal.querySelector("#productModalClose");
  const modalImg = modal.querySelector("#modalProductImg");
  const modalTag = modal.querySelector("#modalProductTag");
  const modalTamil = modal.querySelector("#modalProductTamil");
  const modalTitle = modal.querySelector("#modalProductTitle");
  const modalDesc = modal.querySelector("#modalProductDesc");
  const modalPacks = modal.querySelector("#modalProductPacks");
  const modalEnquireBtn = modal.querySelector("#modalEnquireBtn");
  const modalWhatsappBtn = modal.querySelector("#modalWhatsappBtn");

  let activeProductName = "";

  const closeModal = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const openModalFromCard = (card) => {
    const img = card.querySelector(".product-card-thumb img");
    const tag = card.querySelector(".product-badge-tag");
    const tamilLabel = card.querySelector(".product-card-tamil-label, .oil-card-label");
    const title = card.querySelector(".product-card-title");
    const desc = card.querySelector(".product-card-desc");
    const packs = card.querySelector(".product-pack-size");
    const enquireBtn = card.querySelector(".btn-enquire-card[data-product]");

    const titleText = title ? title.textContent.trim() : "";
    activeProductName = enquireBtn ? enquireBtn.dataset.product : titleText;

    if (modalImg && img) {
      modalImg.src = img.getAttribute("src") || "";
      modalImg.alt = img.getAttribute("alt") || titleText;
    }
    if (modalTag) {
      modalTag.textContent = tag ? tag.textContent.trim() : "";
      modalTag.style.display = modalTag.textContent ? "" : "none";
    }
    if (modalTamil) {
      modalTamil.textContent = tamilLabel ? tamilLabel.textContent.trim() : "";
      modalTamil.style.display = modalTamil.textContent ? "" : "none";
    }
    if (modalTitle) modalTitle.textContent = titleText;
    if (modalDesc) modalDesc.textContent = desc ? desc.textContent.trim() : "";
    if (modalPacks) modalPacks.textContent = packs ? packs.textContent.trim() : "";

    if (modalWhatsappBtn) {
      const msg = `Hello Sri Maha Ganapathi Mill, I would like to enquire about *${activeProductName || titleText}*.`;
      modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  document.querySelectorAll(".product-card").forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-enquire-card")) return;
      openModalFromCard(card);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest(".btn-enquire-card")) return;
        e.preventDefault();
        openModalFromCard(card);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  if (modalEnquireBtn) {
    modalEnquireBtn.addEventListener("click", () => {
      const targetProd = activeProductName;
      closeModal();
      scrollToEnquiryWithProduct(targetProd);
    });
  }
}

function initEnquiryActions() {
  const form = document.querySelector("#enquiryForm");
  const successBanner = document.querySelector("#formSuccess");

  /* Handle "Enquire Now" on product cards */
  document.querySelectorAll(".btn-enquire-card[data-product]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      scrollToEnquiryWithProduct(btn.dataset.product);
    });
  });

  /* Handle Form Submit */
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name")?.value.trim();
    const phone = form.querySelector("#phone")?.value.trim();
    const product = form.querySelector("#product")?.value || "General Enquiry";
    const message = form.querySelector("#message")?.value.trim() || "—";

    if (!name || !phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    const whatsappText = [
      "🌾 *New Product Enquiry — Sri Maha Ganapathi Mill*",
      "",
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      `📦 Product: ${product}`,
      `💬 Message: ${message}`
    ].join("\n");

    const encoded = encodeURIComponent(whatsappText);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");

    if (successBanner) {
      form.style.display = "none";
      successBanner.classList.add("active");

      setTimeout(() => {
        form.reset();
        successBanner.classList.remove("active");
        form.style.display = "";
      }, 5000);
    } else {
      form.reset();
    }
  });
}

/* =============================================================
   Initialize Everything
   ============================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initMobileNav();
  initSmoothScroll();
  initCategoryFilter();
  initProductModal();
  initEnquiryActions();
});
