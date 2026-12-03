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
    nav_mill: "Our Mill",
    nav_faq: "FAQ",
    nav_enquire: "Enquire",
    btn_install_app: "📲 Install App",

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
    search_ph: "Search flours, oils, spices... (e.g., ragi, nallennai, மஞ்சள்)",
    search_empty: "No matching products found. Try another keyword or view all products.",
    search_reset: "Show All Products",
    cat_all: "All Products",
    cat_oil: "Mara Chekku Oils",
    cat_flour: "Flours & Grains",
    cat_rice: "Rice Products",
    cat_spice: "Spices & Masala",
    cat_special: "Specials",
    btn_enquire: "Enquire Now",
    btn_add_list: "+ Add to List",
    btn_added_list: "✓ Added",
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
    footer_products: "Popular Items",

    /* Mill Gallery & Process */
    mill_eyebrow: "INSIDE OUR MILL",
    mill_title: "Traditional Craft & Purity Process",
    mill_subtitle: "From carefully cleaned whole grains and sun-dried spices to slow stone grinding and wooden Mara Chekku oil extraction.",
    step1_title: "Clean & Sun-Dry",
    step1_desc: "Whole grains, chillies, and oilseeds are hand-sorted and naturally sun-dried before milling.",
    step2_title: "Stone & Wooden Chekku",
    step2_desc: "Low-heat stone grinding and traditional wooden Mara Chekku retain natural oils, vitamins, and aroma.",
    step3_title: "Fresh Daily Packing",
    step3_desc: "Ground and pressed fresh daily in small batches with zero chemicals, bleaching, or preservatives.",
    gal1_title: "Stone Flour Grinding Unit",
    gal1_desc: "Slow stone milling keeps flours cool, soft, and nutrient-rich.",
    gal2_title: "Wooden Mara Chekku Press",
    gal2_desc: "Cold-pressed extraction preserves authentic taste and antioxidants.",
    gal3_title: "Unrefined Chekku Oils",
    gal3_desc: "Freshly extracted coconut, sesame, and groundnut oils bottled pure.",
    gal4_title: "Aromatic Spice Milling",
    gal4_desc: "Single-batch chilli, turmeric, coriander, and signature sambar blends.",

    /* FAQ */
    faq_badge: "COMMON QUESTIONS",
    faq_title: "Frequently Asked Questions",
    faq1_q: "Can we bring our own coconut, sesame, or chillies for custom milling?",
    faq1_a: "Yes! We do custom stone grinding and Mara Chekku oil extraction for your own sun-dried chilli, coriander, rice, wheat, coconut, sesame (ellu), and groundnut stocks.",
    faq2_q: "What is the minimum quantity for custom grinding or oil pressing?",
    faq2_a: "For flours and spices, you can bring as little as 1 kg. For Mara Chekku oil extraction (coconut, sesame, groundnut), we recommend at least 5–10 kg of dried kernel/seeds for best oil yield.",
    faq3_q: "How long do Mara Chekku oils and fresh flours stay fresh?",
    faq3_a: "Since we add zero preservatives, stone-ground flours stay freshest for 3–4 weeks in an airtight container. Unrefined Mara Chekku oils stay fresh for 4–6 months in a cool, dry place away from direct sunlight.",
    faq4_q: "Do you take bulk orders for hotels, weddings, and temple functions?",
    faq4_a: "Yes, we regularly supply fresh flours, sambar powder, and pure Mara Chekku oils in bulk (5kg / 5L and custom packs) to hotels, caterers, and family functions in and around Muthupettai.",
    faq5_q: "How can I check today's fresh stock or place an enquiry?",
    faq5_a: "Add your required items to the Enquiry List above or message us directly on WhatsApp (+91 97504 93150). We confirm today's fresh batch availability and readiness quickly.",

    /* Contact, Basket & Modal */
    btn_open_maps: "Open in Google Maps →",
    basket_title: "🧺 Your Enquiry List",
    basket_clear: "Clear All",
    modal_pack_label: "Available Packs",
    modal_whatsapp_btn: "Order on WhatsApp",
    modal_process_lbl: "Method:",
    modal_benefit_lbl: "Benefits:",
    modal_storage_lbl: "Storage:",
    modal_select_pack: "Pack Size",
    modal_qty_lbl: "Qty",
    btn_open_whatsapp: "Open WhatsApp 💬"
  },

  ta: {
    /* Navbar */
    nav_brand_sub: "ஸ்ரீ மகாகணபதி பிளவர் & ஆயில் மில்",
    nav_home: "முகப்பு",
    nav_products: "பொருட்கள்",
    nav_story: "எங்கள் கதை",
    nav_mill: "எங்கள் ஆலை",
    nav_faq: "கேள்விகள்",
    nav_enquire: "விசாரணை",
    btn_install_app: "📲 ஆப்பை நிறுவு",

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
    search_ph: "மாவு, எண்ணெய், மசாலா தேடுங்கள்... (எ.கா: ராகி, நல்லெண்ணெய்)",
    search_empty: "பொருந்தும் பொருட்கள் கிடைக்கவில்லை. வேறு வார்த்தையை முயற்சிக்கவும்.",
    search_reset: "அனைத்து பொருட்களையும் காட்டு",
    cat_all: "அனைத்தும்",
    cat_oil: "மரச்செக்கு எண்ணெய்",
    cat_flour: "மாவுகள் & தானியங்கள்",
    cat_rice: "அரிசி பொருட்கள்",
    cat_spice: "மசாலா & பொடிகள்",
    cat_special: "சிறப்பு வகைகள்",
    btn_enquire: "விசாரிக்க",
    btn_add_list: "+ பட்டியலில் சேர்",
    btn_added_list: "✓ சேர்க்கப்பட்டது",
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
    footer_products: "பிரபலமான பொருட்கள்",

    /* Mill Gallery & Process */
    mill_eyebrow: "எங்கள் ஆலைக்குள்",
    mill_title: "பாரம்பரிய தயாரிப்பு & தூய்மை முறை",
    mill_subtitle: "சுத்தம் செய்யப்பட்ட முழு தானியங்கள் மற்றும் வெயிலில் உலர்த்திய மசாலாக்கள் முதல் மெதுவான கல் அரைப்பு மற்றும் மரச்செக்கு எண்ணெய் வரை.",
    step1_title: "சுத்தம் & வெயில் உலர்த்தல்",
    step1_desc: "முழு தானியங்கள், மிளகாய் மற்றும் எண்ணெய் வித்துக்கள் கைகளால் சுத்தம் செய்யப்பட்டு இயற்கையாக வெயிலில் உலர்த்தப்படுகின்றன.",
    step2_title: "கல் அரைப்பு & மரச்செக்கு",
    step2_desc: "குறைந்த வெப்பத்தில் கல் அரைப்பு மற்றும் பாரம்பரிய மரச்செக்கு இயற்கை எண்ணெய், வைட்டமின் மற்றும் நறுமணத்தை பாதுகாக்கிறது.",
    step3_title: "தினசரி புதிய பேக்கிங்",
    step3_desc: "ரசாயனம் அல்லது பதப்படுத்திகள் இன்றி தினமும் சிறிய அளவில் புதிதாக அரைத்து பேக் செய்யப்படுகிறது.",
    gal1_title: "கல் அரைப்பு மாவு இயந்திரம்",
    gal1_desc: "மெதுவான கல் அரைப்பு மாவை குளிர்ச்சியாகவும், மென்மையாகவும், சத்துடனும் வைத்திருக்கும்.",
    gal2_title: "பாரம்பரிய மரச்செக்கு ஆலை",
    gal2_desc: "குளிர் அழுத்த முறை இயற்கை சுவை மற்றும் ஆன்டிஆக்ஸிடன்ட்களை பாதுகாக்கிறது.",
    gal3_title: "தூய செக்கு எண்ணெய்கள்",
    gal3_desc: "புதிதாக ஆட்டப்பட்ட தேங்காய், நல்லெண்ணெய் மற்றும் கடலை எண்ணெய் சுத்தமாக பாட்டில் செய்யப்படுகிறது.",
    gal4_title: "நறுமண மசாலா அரைப்பு",
    gal4_desc: "தனித்தனியாக அரைக்கப்படும் மிளகாய், மஞ்சள், மல்லி மற்றும் சிறப்பு சாம்பார் பொடி.",

    /* FAQ */
    faq_badge: "பொதுவான கேள்விகள்",
    faq_title: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    faq1_q: "நாங்களே தேங்காய், எள் அல்லது மிளகாய் கொண்டு வந்தால் அரைத்து/ஆட்டித் தருவீர்களா?",
    faq1_a: "ஆம்! நீங்கள் கொண்டு வரும் உலர்த்திய மிளகாய், மல்லி, அரிசி, கோதுமை, கொப்பரை தேங்காய், எள் மற்றும் கடலையை உங்கள் கண்முன்னே அரைத்து / மரச்செக்கில் ஆட்டித் தருகிறோம்.",
    faq2_q: "தனிப்பட்ட அரைவை அல்லது மரச்செக்கு எண்ணெய் ஆட்ட குறைந்தபட்ச அளவு என்ன?",
    faq2_a: "மாவு மற்றும் மசாலா அரைக்க 1 கிலோ முதல் கொண்டு வரலாம். மரச்செக்கில் எண்ணெய் ஆட்ட (தேங்காய், எள், கடலை) நல்ல எண்ணெய் மகசூலுக்கு குறைந்தது 5–10 கிலோ பரிந்துரைக்கிறோம்.",
    faq3_q: "மரச்செக்கு எண்ணெய் மற்றும் புதிய மாவுகள் எத்தனை நாட்கள் கெடாமல் இருக்கும்?",
    faq3_a: "ரசாயனம் சேர்க்காததால் கல் அரைப்பு மாவுகள் காற்று புகாத டப்பாவில் 3–4 வாரங்கள் வரை புதிதாக இருக்கும். மரச்செக்கு எண்ணெய்கள் நிழலான உலர்ந்த இடத்தில் 4–6 மாதங்கள் வரை நன்றாக இருக்கும்.",
    faq4_q: "முத்துப்பேட்டை சுற்றியுள்ள ஹோட்டல், திருமணம் மற்றும் கோவில் விசேஷங்களுக்கு மொத்த ஆர்டர் எடுக்கிறீர்களா?",
    faq4_a: "ஆம், முத்துப்பேட்டை மற்றும் சுற்றுவட்டார ஹோட்டல்கள், கேட்டரிங் மற்றும் விசேஷங்களுக்கு 5 கிலோ / 5 லிட்டர் மற்றும் தேவையான அளவுகளில் மொத்தமாக வழங்குகிறோம்.",
    faq5_q: "இன்றைய புதிய இருப்பை எப்படி தெரிந்துகொள்வது மற்றும் விசாரணை அனுப்புவது?",
    faq5_a: "மேலே உள்ள பட்டியலில் தேவையான பொருட்களை சேர்த்து அனுப்பலாம் அல்லது +91 97504 93150 என்ற வாட்ஸ்அப் எண்ணில் நேரடியாக தொடர்பு கொள்ளலாம்.",

    /* Contact, Basket & Modal */
    btn_open_maps: "Google Maps-ல் திறக்க →",
    basket_title: "🧺 உங்கள் பொருட்கள் பட்டியல்",
    basket_clear: "அனைத்தையும் நீக்கு",
    modal_pack_label: "கிடைக்கும் அளவுகள்",
    modal_whatsapp_btn: "வாட்ஸ்அப்பில் ஆர்டர் செய்ய",
    modal_process_lbl: "முறை:",
    modal_benefit_lbl: "நன்மைகள்:",
    modal_storage_lbl: "சேமிப்பு:",
    modal_select_pack: "அளவு",
    modal_qty_lbl: "எண்ணிக்கை",
    btn_open_whatsapp: "வாட்ஸ்அப் திறக்க 💬"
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

  /* Re-render dynamic language-dependent UI */
  if (typeof renderBasket === "function") renderBasket();
  if (typeof updateStoreStatusBadge === "function") updateStoreStatusBadge();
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
   5. Product Metadata, Search, Filter & Multi-Item Basket
   ============================================================= */
const PRODUCT_DETAILS = {
  "Wheat Flour (Atta)": {
    sizes: ["500g", "1kg", "5kg"],
    keywords: "atta godhumai chapati roti whole wheat கோதுமை மாவு ஆட்டா",
    process_en: "Low-RPM traditional stone grinding preserves wheat germ and natural bran.",
    process_ta: "குறைந்த வேக பாரம்பரிய கல் அரைப்பால் கோதுமைத் தவிடு மற்றும் சத்துக்கள் பாதுகாக்கப்படுகின்றன.",
    benefits_en: "High dietary fiber, keeps chapatis soft till evening, aids steady energy.",
    benefits_ta: "அதிக நார்ச்சத்து கொண்டது; சப்பாத்தி மாலை வரை மென்மையாக இருக்கும்.",
    storage_en: "Store in an airtight container; best used within 3–4 weeks.",
    storage_ta: "காற்று புகாத டப்பாவில் வைக்கவும்; 3–4 வாரங்களுக்குள் பயன்படுத்துவது சிறந்தது."
  },
  "Rice Flour": {
    sizes: ["500g", "1kg"],
    keywords: "arisi maavu idiyappam kozhukattai puttu அரிசி மாவு",
    process_en: "Washed, shade-dried raw rice finely milled for silky-smooth texture.",
    process_ta: "கழுவி உலர்த்திய பச்சரிசியை நுண்ணியதாக அரைத்து தயாரிக்கப்படுகிறது.",
    benefits_en: "Naturally gluten-free, light on digestion, ideal for steamed dishes.",
    benefits_ta: "குளூட்டன் இல்லாதது, எளிதில் செரிமானம் ஆகும், இடியாப்பம்/கொழுக்கட்டைக்கு ஏற்றது.",
    storage_en: "Keep dry in a sealed jar for up to 1 month.",
    storage_ta: "உலர்ந்த ஜாரில் 1 மாதம் வரை பாதுகாப்பாக வைக்கலாம்."
  },
  "Ragi Flour": {
    sizes: ["500g", "1kg"],
    keywords: "kezhvaragu finger millet kool kanji கேழ்வரகு ராகி",
    process_en: "Cleaned finger millet stone-ground fresh without heat damage.",
    process_ta: "சுத்தம் செய்யப்பட்ட கேழ்வரகு வெப்பமின்றி கல் அரைப்பில் அரைக்கப்படுகிறது.",
    benefits_en: "Rich in natural calcium, iron, and fiber; great for diabetics & kids.",
    benefits_ta: "கால்சியம், இரும்புச்சத்து மற்றும் நார்ச்சத்து நிறைந்தது; குழந்தைகள் முதல் பெரியவர் வரை ஏற்றது.",
    storage_en: "Store in an airtight container in a cool spot for 3–4 weeks.",
    storage_ta: "குளிர்ந்த இடத்தில் காற்று புகாத டப்பாவில் 3–4 வாரங்கள் வைத்திருக்கலாம்."
  },
  "Idli/Dosa Batter Flour": {
    sizes: ["500g", "1kg"],
    keywords: "idli dosa batter urad dal மாவு இட்லி தோசை",
    process_en: "Balanced ratio of parboiled rice and black gram milled to uniform fineness.",
    process_ta: "புழுங்கல் அரிசி மற்றும் உளுந்து சரியான விகிதத்தில் அரைத்த கலவை.",
    benefits_en: "Quick fermentation for fluffy idlis and golden crispy dosas.",
    benefits_ta: "பஞ்சு போன்ற இட்லி மற்றும் மொறுமொறு தோசை விரைவாக செய்ய உதவும்.",
    storage_en: "Keep sealed away from moisture; use within 3 weeks.",
    storage_ta: "ஈரப்பதம் இல்லாமல் மூடி 3 வாரங்களுக்குள் பயன்படுத்தவும்."
  },
  "Chilli Powder": {
    sizes: ["100g", "250g", "500g"],
    keywords: "milagai thool red chilli guntur காரம் மிளகாய் தூள்",
    process_en: "Sun-dried stemless Guntur chillies ground in cool batches with zero artificial colour.",
    process_ta: "வெயிலில் உலர்த்திய குண்டூர் மிளகாய் செயற்கை நிறமி இன்றி அரைக்கப்படுகிறது.",
    benefits_en: "Rich natural capsaicin, vibrant red colour, and authentic South Indian heat.",
    benefits_ta: "இயற்கையான சிவப்பு நிறம் மற்றும் அசல் சுவை தருகிறது.",
    storage_en: "Store in a dry glass or steel container for 4–6 months.",
    storage_ta: "உலர்ந்த கண்ணாடி அல்லது எவர்சில்வர் டப்பாவில் 4–6 மாதங்கள் வைக்கலாம்."
  },
  "Turmeric Powder": {
    sizes: ["100g", "250g", "500g"],
    keywords: "manjal thool haldi curcumin மஞ்சள் தூள்",
    process_en: "High-curcumin Erode/Salem turmeric fingers milled pure with zero fillers.",
    process_ta: "தரமான மஞ்சள் கிழங்குகள் கலப்படமின்றி தூய்மையாக அரைக்கப்படுகின்றன.",
    benefits_en: "Natural immunity booster, antibacterial properties, rich earthy aroma.",
    benefits_ta: "நோய் எதிர்ப்பு சக்தியை அதிகரிக்கும்; இயற்கை கிருமிநாசினி.",
    storage_en: "Keep tightly closed away from steam for 6 months.",
    storage_ta: "நீராவி படாதவாறு இறுக்கமாக மூடி 6 மாதங்கள் வரை பயன்படுத்தலாம்."
  },
  "Coriander Powder": {
    sizes: ["100g", "250g", "500g"],
    keywords: "malli thool dhaniya thaniya மல்லி கொத்தமல்லி தூள்",
    process_en: "Sun-dried aromatic coriander seeds milled to retain volatile essential oils.",
    process_ta: "வெயிலில் உலர்த்திய மல்லி விதைகள் நறுமணம் மாறாமல் அரைக்கப்படுகின்றன.",
    benefits_en: "Cooling for digestion, thickens curries naturally with fresh fragrance.",
    benefits_ta: "செரிமானத்திற்கு உதவும்; குழம்புக்கு இயற்கை மணமும் சுவையும் தரும்.",
    storage_en: "Keep airtight in a cool cupboard for 3–4 months.",
    storage_ta: "குளிர்ந்த இடத்தில் காற்று புகாத டப்பாவில் 3–4 மாதங்கள் வைக்கலாம்."
  },
  "Multigrain Flour": {
    sizes: ["500g", "1kg"],
    keywords: "sathu maavu health mix multigrain சத்து மாவு பல தானிய",
    process_en: "Nutritious blend of wheat, ragi, jowar, and bajra stone-milled together.",
    process_ta: "கோதுமை, ராகி, சோளம் மற்றும் கம்பு சேர்த்து கல் அரைப்பில் தயாரிக்கப்பட்டது.",
    benefits_en: "Balanced protein, complex carbs, and high fiber for wholesome meals.",
    benefits_ta: "புரதம் மற்றும் நார்ச்சத்து நிறைந்த முழுமையான தினசரி உணவு.",
    storage_en: "Best consumed within 3–4 weeks in an airtight container.",
    storage_ta: "3–4 வாரங்களுக்குள் காற்று புகாத டப்பாவில் வைத்து பயன்படுத்தவும்."
  },
  "Besan (Gram Flour)": {
    sizes: ["250g", "500g", "1kg"],
    keywords: "kadalai maavu chickpea bajji pakora கடலை மாவு",
    process_en: "Pure chana dal finely milled for silky batter consistency without lumps.",
    process_ta: "தரமான கடலைப்பருப்பு கட்டி தட்டாமல் மென்மையாக அரைக்கப்படுகிறது.",
    benefits_en: "High plant protein, great for snacks, sweets, and natural skin care.",
    benefits_ta: "தாவர புரதம் நிறைந்தது; பஜ்ஜி, இனிப்பு மற்றும் சரும பராமரிப்புக்கும் சிறந்தது.",
    storage_en: "Store airtight in a cool dry place for 1–2 months.",
    storage_ta: "உலர்ந்த இடத்தில் 1–2 மாதங்கள் வரை பாதுகாப்பாக வைக்கலாம்."
  },
  "Sambar Powder": {
    sizes: ["100g", "250g", "500g"],
    keywords: "sambar podi masala kuzhambu சாம்பார் பொடி",
    process_en: "40-year family recipe of roasted spices, pulses, and herbs ground fresh.",
    process_ta: "40 ஆண்டுகால பாரம்பரிய முறையில் வறுத்த மசாலா மற்றும் பருப்பு வகைகள் அரைத்த கலவை.",
    benefits_en: "No added colour or preservatives; delivers authentic homestyle Tamil sambar taste.",
    benefits_ta: "நிறமி இல்லாமல் வீட்டுச் சாம்பார் சுவையைத் தரும் தனித்துவ மசாலா.",
    storage_en: "Store tightly sealed for 3–4 months to retain roasted aroma.",
    storage_ta: "வறுத்த மணம் மாறாமல் இருக்க இறுக்கமாக மூடி 3–4 மாதங்கள் வைக்கலாம்."
  },
  "Bajra Flour": {
    sizes: ["500g", "1kg"],
    keywords: "kambu maavu pearl millet koozh கம்பு மாவு",
    process_en: "Whole pearl millet stone-ground fresh in small batches.",
    process_ta: "முழு கம்பு தானியம் சிறிய அளவுகளில் புதிதாக அரைக்கப்படுகிறது.",
    benefits_en: "Naturally cooling body food, rich in iron, magnesium, and stamina.",
    benefits_ta: "உடலுக்கு குளிர்ச்சி தரும்; இரும்புச்சத்து மற்றும் ஆற்றல் நிறைந்தது.",
    storage_en: "Use within 2–3 weeks for peak freshness and sweetness.",
    storage_ta: "புதிய சுவைக்கு 2–3 வாரங்களுக்குள் பயன்படுத்துவது சிறந்தது."
  },
  "Cumin Powder": {
    sizes: ["100g", "250g"],
    keywords: "seeragam jeera cumin சீரக தூள்",
    process_en: "Aromatic whole cumin seeds milled cool to preserve natural thymol aroma.",
    process_ta: "நறுமணமிக்க சீரகம் வெப்பமின்றி அரைக்கப்பட்டு இயற்கை மணம் காக்கப்படுகிறது.",
    benefits_en: "Supports healthy digestion, enhances rasam, buttermilk, and curries.",
    benefits_ta: "செரிமானத்தை மேம்படுத்தும்; ரசம், மோர் மற்றும் பொரியலுக்கு சிறந்தது.",
    storage_en: "Keep in a small airtight glass jar for 3–4 months.",
    storage_ta: "சிறிய கண்ணாடி ஜாரில் காற்று புகாமல் 3–4 மாதங்கள் வைக்கலாம்."
  },
  "Coconut Oil (100% Mara Chekku)": {
    sizes: ["500ml", "1L", "5L"],
    keywords: "thengai ennai coconut oil mara chekku தேங்காய் எண்ணெய் மரச்செக்கு",
    process_en: "Cold-pressed in a slow wooden Mara Chekku from sun-dried copra; zero refining.",
    process_ta: "சூரிய ஒளியில் உலர்த்திய கொப்பரை தேங்காயிலிருந்து மரச்செக்கில் குளிர் அழுத்தத்தில் பிழியப்பட்டது.",
    benefits_en: "Rich in lauric acid, unbleached, ideal for cooking, baby massage & hair care.",
    benefits_ta: "லாரிக் அமிலம் நிறைந்தது; சமையல் மற்றும் தலைமுடி பராமரிப்புக்கு 100% தூயது.",
    storage_en: "Store in a cool, dry place away from sunlight for 5–6 months.",
    storage_ta: "வெயில் படாத குளிர்ந்த இடத்தில் 5–6 மாதங்கள் வரை வைக்கலாம்."
  },
  "Sesame Oil (Mara Chekku)": {
    sizes: ["500ml", "1L", "5L"],
    keywords: "nallennai gingelly sesame ellu oil நல்லெண்ணெய் எள் மரச்செக்கு",
    process_en: "Traditional wooden chekku extraction with palm jaggery (panai vellam) for pure aroma.",
    process_ta: "பனை வெல்லம் சேர்த்து பாரம்பரிய மரச்செக்கில் எள்ளிலிருந்து பிழியப்பட்ட அசல் நல்லெண்ணெய்.",
    benefits_en: "High in sesamol antioxidants, healthy fats; great for idli podi, cooking & oil pulling.",
    benefits_ta: "இயற்கை ஆன்டிஆக்ஸிடன்ட்கள் மற்றும் ஆரோக்கிய கொழுப்புகள் நிறைந்தது.",
    storage_en: "Keeps fresh for 6 months in a dry bottle away from heat.",
    storage_ta: "சூடு படாத உலர்ந்த பாட்டிலில் 6 மாதங்கள் வரை கெடாமல் இருக்கும்."
  },
  "Groundnut Oil (Mara Chekku)": {
    sizes: ["1L", "5L"],
    keywords: "kadalai ennai peanut groundnut oil கடலை எண்ணெய் மரச்செக்கு",
    process_en: "Handpicked peanuts cold-pressed in wooden chekku and naturally settled (unrefined).",
    process_ta: "தரமான வேர்க்கடலை மரச்செக்கில் ஆட்டப்பட்டு இயற்கையாக தெளியவைக்கப்படுகிறது.",
    benefits_en: "Zero cholesterol, high smoke point, natural Vitamin E for everyday frying & cooking.",
    benefits_ta: "கொலஸ்ட்ரால் இல்லாதது, வைட்டமின் E நிறைந்தது; தினசரி சமையலுக்கு சிறந்தது.",
    storage_en: "Store sealed away from direct sunlight for 5–6 months.",
    storage_ta: "வெயில் படாமல் மூடி 5–6 மாதங்கள் வரை பயன்படுத்தலாம்."
  }
};

const BASKET_STORAGE_KEY = "smg-enquiry-basket";
let enquiryBasket = [];
let activeCategoryFilter = "all";
let activeSearchQuery = "";

function loadBasket() {
  try {
    const raw = localStorage.getItem(BASKET_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    enquiryBasket = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    enquiryBasket = [];
  }
}

function saveBasket() {
  try {
    localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(enquiryBasket));
  } catch (e) {}
}

function addToBasket(name, size, qty = 1) {
  if (!name) return;
  const cleanSize = size || "1kg";
  const amount = Math.max(1, Number(qty) || 1);
  const existing = enquiryBasket.find((item) => item.name === name && item.size === cleanSize);
  if (existing) {
    existing.qty += amount;
  } else {
    enquiryBasket.push({ name, size: cleanSize, qty: amount });
  }
  saveBasket();
  renderBasket();
}

function updateBasketItemQty(index, delta) {
  const item = enquiryBasket[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    enquiryBasket.splice(index, 1);
  }
  saveBasket();
  renderBasket();
}

function removeBasketItem(index) {
  enquiryBasket.splice(index, 1);
  saveBasket();
  renderBasket();
}

function clearBasket() {
  enquiryBasket = [];
  saveBasket();
  renderBasket();
}

function renderBasket() {
  const box = document.querySelector("#enquiryBasketBox");
  const listEl = document.querySelector("#enquiryBasketItems");
  const floatingBtn = document.querySelector("#floatingBasketBtn");
  const floatingLabel = document.querySelector("#floatingBasketLabel");

  const totalCount = enquiryBasket.reduce((sum, item) => sum + item.qty, 0);

  if (floatingBtn && floatingLabel) {
    floatingBtn.hidden = totalCount === 0;
    floatingLabel.textContent =
      currentLang === "ta"
        ? `பட்டியலில் ${totalCount} பொருட்கள்`
        : `${totalCount} ${totalCount === 1 ? "item" : "items"} in list`;
  }

  if (!box || !listEl) return;

  if (enquiryBasket.length === 0) {
    box.hidden = true;
    listEl.innerHTML = "";
    return;
  }

  box.hidden = false;
  listEl.innerHTML = "";

  enquiryBasket.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "basket-item-row";

    const info = document.createElement("div");
    info.className = "basket-item-info";
    const nameSpan = document.createElement("span");
    nameSpan.className = "basket-item-name";
    nameSpan.textContent = item.name;
    const sizeSpan = document.createElement("span");
    sizeSpan.className = "basket-item-size";
    sizeSpan.textContent = item.size;
    info.appendChild(nameSpan);
    info.appendChild(sizeSpan);

    const controls = document.createElement("div");
    controls.className = "basket-qty-controls";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "basket-qty-btn";
    minusBtn.setAttribute("aria-label", "Decrease quantity");
    minusBtn.textContent = "−";
    minusBtn.addEventListener("click", () => updateBasketItemQty(index, -1));

    const qtySpan = document.createElement("span");
    qtySpan.textContent = String(item.qty);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "basket-qty-btn";
    plusBtn.setAttribute("aria-label", "Increase quantity");
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => updateBasketItemQty(index, 1));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "basket-remove-btn";
    removeBtn.setAttribute("aria-label", "Remove item");
    removeBtn.innerHTML = "&times;";
    removeBtn.addEventListener("click", () => removeBasketItem(index));

    controls.appendChild(minusBtn);
    controls.appendChild(qtySpan);
    controls.appendChild(plusBtn);
    controls.appendChild(removeBtn);

    li.appendChild(info);
    li.appendChild(controls);
    listEl.appendChild(li);
  });
}

function hydrateProductCards() {
  document.querySelectorAll(".product-card").forEach((card) => {
    const content = card.querySelector(".product-card-content");
    const footer = card.querySelector(".product-card-footer");
    const enquireBtn = card.querySelector(".btn-enquire-card[data-product]");
    if (!content || !footer || !enquireBtn) return;

    const prodName = enquireBtn.dataset.product;
    const details = PRODUCT_DETAILS[prodName];
    const sizes = details ? details.sizes : ["500g", "1kg"];

    if (content.querySelector(".product-card-basket-row")) return;

    const row = document.createElement("div");
    row.className = "product-card-basket-row";

    const select = document.createElement("select");
    select.className = "pack-size-select";
    select.setAttribute("aria-label", `${prodName} pack size`);
    sizes.forEach((size) => {
      const opt = document.createElement("option");
      opt.value = size;
      opt.textContent = size;
      select.appendChild(opt);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-add-basket";
    addBtn.setAttribute("data-i18n", "btn_add_list");
    addBtn.textContent = translations[currentLang].btn_add_list || "+ Add to List";

    const stopBubble = (e) => e.stopPropagation();
    select.addEventListener("click", stopBubble);
    select.addEventListener("keydown", stopBubble);

    addBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      addToBasket(prodName, select.value, 1);
      addBtn.classList.add("added");
      addBtn.textContent = translations[currentLang].btn_added_list || "✓ Added";
      setTimeout(() => {
        addBtn.classList.remove("added");
        addBtn.textContent = translations[currentLang].btn_add_list || "+ Add to List";
      }, 1100);
    });

    row.appendChild(select);
    row.appendChild(addBtn);
    content.insertBefore(row, footer);
  });
}

function applyProductFilters() {
  const cards = document.querySelectorAll(".product-card");
  const emptyState = document.querySelector("#emptyProductsState");
  const q = activeSearchQuery.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const catMatch = activeCategoryFilter === "all" || card.dataset.category === activeCategoryFilter;
    let searchMatch = true;

    if (q) {
      const title = card.querySelector(".product-card-title")?.textContent || "";
      const desc = card.querySelector(".product-card-desc")?.textContent || "";
      const tamil = card.querySelector(".product-card-tamil-label, .oil-card-label")?.textContent || "";
      const prodName = card.querySelector(".btn-enquire-card[data-product]")?.dataset.product || "";
      const prodKey = card.querySelector(".product-card-title[data-i18n]")?.getAttribute("data-i18n") || "";
      const descKey = card.querySelector(".product-card-desc[data-i18n]")?.getAttribute("data-i18n") || "";
      const taName = translations.ta?.[prodKey] || "";
      const enName = translations.en?.[prodKey] || "";
      const taDesc = translations.ta?.[descKey] || "";
      const enDesc = translations.en?.[descKey] || "";
      const keywords = PRODUCT_DETAILS[prodName]?.keywords || "";

      const haystack = `${title} ${desc} ${tamil} ${prodName} ${taName} ${enName} ${taDesc} ${enDesc} ${keywords}`.toLowerCase();
      searchMatch = haystack.includes(q);
    }

    const match = catMatch && searchMatch;
    if (match) visibleCount += 1;

    card.style.transition = "opacity 0.2s ease, transform 0.2s ease";
    card.style.display = match ? "flex" : "none";
    card.style.opacity = match ? "1" : "0";
    card.style.transform = match ? "scale(1)" : "scale(0.98)";
  });

  if (emptyState) {
    emptyState.hidden = visibleCount > 0;
  }
}

function initCategoryFilter() {
  const pills = document.querySelectorAll("#categoryFilter .cat-pill");
  const searchInput = document.querySelector("#productSearch");
  const clearBtn = document.querySelector("#clearSearchBtn");
  const resetBtn = document.querySelector("#resetFiltersBtn");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeCategoryFilter = pill.dataset.category || "all";
      applyProductFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      activeSearchQuery = searchInput.value;
      if (clearBtn) clearBtn.hidden = !activeSearchQuery.trim();
      applyProductFilters();
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      activeSearchQuery = "";
      clearBtn.hidden = true;
      applyProductFilters();
      searchInput.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      activeCategoryFilter = "all";
      activeSearchQuery = "";
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      pills.forEach((p) => p.classList.toggle("active", p.dataset.category === "all"));
      applyProductFilters();
    });
  }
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
  const modalInsights = modal.querySelector("#modalProductInsights");
  const modalProcess = modal.querySelector("#modalProductProcess");
  const modalBenefits = modal.querySelector("#modalProductBenefits");
  const modalStorage = modal.querySelector("#modalProductStorage");
  const modalPackSelect = modal.querySelector("#modalPackSelect");
  const modalQtyMinus = modal.querySelector("#modalQtyMinus");
  const modalQtyPlus = modal.querySelector("#modalQtyPlus");
  const modalQtyValue = modal.querySelector("#modalQtyValue");
  const modalAddToBasketBtn = modal.querySelector("#modalAddToBasketBtn");
  const modalEnquireBtn = modal.querySelector("#modalEnquireBtn");
  const modalWhatsappBtn = modal.querySelector("#modalWhatsappBtn");

  let activeProductName = "";
  let modalQty = 1;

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
    const cardSizeSelect = card.querySelector(".pack-size-select");

    const titleText = title ? title.textContent.trim() : "";
    activeProductName = enquireBtn ? enquireBtn.dataset.product : titleText;
    const details = PRODUCT_DETAILS[activeProductName];

    modalQty = 1;
    if (modalQtyValue) modalQtyValue.textContent = "1";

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

    if (modalInsights && details) {
      const langSuffix = currentLang === "ta" ? "ta" : "en";
      if (modalProcess) modalProcess.textContent = details[`process_${langSuffix}`] || "";
      if (modalBenefits) modalBenefits.textContent = details[`benefits_${langSuffix}`] || "";
      if (modalStorage) modalStorage.textContent = details[`storage_${langSuffix}`] || "";
      modalInsights.hidden = false;
    } else if (modalInsights) {
      modalInsights.hidden = true;
    }

    if (modalPackSelect) {
      const sizes = details ? details.sizes : ["500g", "1kg"];
      modalPackSelect.innerHTML = "";
      sizes.forEach((sz) => {
        const opt = document.createElement("option");
        opt.value = sz;
        opt.textContent = sz;
        modalPackSelect.appendChild(opt);
      });
      if (cardSizeSelect && cardSizeSelect.value) {
        modalPackSelect.value = cardSizeSelect.value;
      }
    }

    updateModalWhatsappLink();

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  function updateModalWhatsappLink() {
    if (!modalWhatsappBtn) return;
    const selectedSize = modalPackSelect ? modalPackSelect.value : "";
    const prodLabel = activeProductName || (modalTitle ? modalTitle.textContent.trim() : "");
    const sizeText = selectedSize ? ` (${selectedSize})` : "";
    const msg = `Hello Sri Maha Ganapathi Mill, I would like to enquire about *${prodLabel}${sizeText} × ${modalQty}*.`;
    modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  if (modalPackSelect) {
    modalPackSelect.addEventListener("change", updateModalWhatsappLink);
  }

  document.querySelectorAll(".product-card").forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    card.addEventListener("click", (e) => {
      if (e.target.closest(".btn-enquire-card, .btn-add-basket, .pack-size-select")) return;
      openModalFromCard(card);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest(".btn-enquire-card, .btn-add-basket, .pack-size-select")) return;
        e.preventDefault();
        openModalFromCard(card);
      }
    });
  });

  if (modalQtyMinus && modalQtyValue) {
    modalQtyMinus.addEventListener("click", () => {
      modalQty = Math.max(1, modalQty - 1);
      modalQtyValue.textContent = String(modalQty);
      updateModalWhatsappLink();
    });
  }

  if (modalQtyPlus && modalQtyValue) {
    modalQtyPlus.addEventListener("click", () => {
      modalQty += 1;
      modalQtyValue.textContent = String(modalQty);
      updateModalWhatsappLink();
    });
  }

  if (modalAddToBasketBtn) {
    modalAddToBasketBtn.addEventListener("click", () => {
      const selectedSize = modalPackSelect ? modalPackSelect.value : "1kg";
      addToBasket(activeProductName, selectedSize, modalQty);
      modalAddToBasketBtn.classList.add("added");
      modalAddToBasketBtn.textContent = translations[currentLang].btn_added_list || "✓ Added";
      setTimeout(() => {
        modalAddToBasketBtn.classList.remove("added");
        modalAddToBasketBtn.textContent = translations[currentLang].btn_add_list || "+ Add to List";
      }, 1100);
    });
  }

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

/* =============================================================
   7. Live Store Open/Closed Badge (IST), FAQ, PWA & Backend Sync
   ============================================================= */
function updateStoreStatusBadge() {
  const badge = document.querySelector("#storeStatusBadge");
  const rows = document.querySelectorAll("#hoursTable tr[data-day]");

  const now = new Date();
  const istTime = new Date(now.getTime() + 330 * 60 * 1000);
  const day = istTime.getUTCDay();
  const mins = istTime.getUTCHours() * 60 + istTime.getUTCMinutes();

  rows.forEach((tr) => {
    tr.classList.toggle("is-today", Number(tr.dataset.day) === day);
  });

  if (!badge) return;

  let openMins = 7 * 60;
  let closeMins = 20 * 60 + 30;
  let closeLabelEn = "8:30 PM";
  let closeLabelTa = "இரவு 8:30";

  if (day === 6) {
    closeMins = 21 * 60;
    closeLabelEn = "9:00 PM";
    closeLabelTa = "இரவு 9:00";
  } else if (day === 0) {
    openMins = 8 * 60;
    closeMins = 13 * 60;
    closeLabelEn = "1:00 PM";
    closeLabelTa = "மதியம் 1:00";
  }

  const isOpen = mins >= openMins && mins < closeMins;
  badge.classList.toggle("is-open", isOpen);
  badge.classList.toggle("is-closed", !isOpen);

  if (isOpen) {
    badge.textContent =
      currentLang === "ta"
        ? `🟢 இப்போது திறந்துள்ளது · ${closeLabelTa} வரை`
        : `🟢 Open Now · Closes ${closeLabelEn}`;
  } else {
    const nextOpenEn = day === 6 && mins >= closeMins ? "8:00 AM Sun" : day === 0 && mins < openMins ? "8:00 AM" : "7:00 AM";
    const nextOpenTa = day === 6 && mins >= closeMins ? "ஞாயிறு 8:00 AM" : day === 0 && mins < openMins ? "காலை 8:00" : "காலை 7:00";
    badge.textContent =
      currentLang === "ta"
        ? `🔴 இப்போது மூடப்பட்டுள்ளது · திறப்பு ${nextOpenTa}`
        : `🔴 Closed · Opens ${nextOpenEn}`;
  }
}

function initFaqAccordion() {
  const buttons = document.querySelectorAll("#faqList .faq-question");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;

      buttons.forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        if (other.nextElementSibling) other.nextElementSibling.hidden = true;
      });

      if (!expanded && answer) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });
}

function getEnquiryApiUrl() {
  const { protocol, hostname, port } = window.location;
  if (protocol === "file:") return "http://localhost:8000/api/enquiries";
  if ((hostname === "localhost" || hostname === "127.0.0.1") && port !== "8000") {
    return "http://localhost:8000/api/enquiries";
  }
  return "/api/enquiries";
}

function initEnquiryActions() {
  const form = document.querySelector("#enquiryForm");
  const successBanner = document.querySelector("#formSuccess");
  const clearBasketBtn = document.querySelector("#clearBasketBtn");
  const floatingBasketBtn = document.querySelector("#floatingBasketBtn");

  if (clearBasketBtn) {
    clearBasketBtn.addEventListener("click", clearBasket);
  }

  if (floatingBasketBtn) {
    floatingBasketBtn.addEventListener("click", () => {
      const contactSection = document.querySelector("#contact");
      if (contactSection) {
        const top = contactSection.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top, behavior: "smooth" });
      }
      setTimeout(() => {
        document.querySelector("#name")?.focus();
      }, 450);
    });
  }

  document.querySelectorAll(".btn-enquire-card[data-product]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      scrollToEnquiryWithProduct(btn.dataset.product);
    });
  });

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name")?.value.trim();
    const phone = form.querySelector("#phone")?.value.trim();
    const selectedProduct = form.querySelector("#product")?.value || "";
    const message = form.querySelector("#message")?.value.trim() || "—";

    if (!name || !phone) {
      alert(
        currentLang === "ta"
          ? "தயவுசெய்து உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்."
          : "Please enter your name and phone number."
      );
      return;
    }

    const itemsSnapshot = enquiryBasket.map((item) => ({ ...item }));
    let itemsSection = "";

    if (itemsSnapshot.length > 0) {
      const lines = itemsSnapshot.map(
        (item, idx) => `  ${idx + 1}. ${item.name} (${item.size}) × ${item.qty}`
      );
      itemsSection = `🧺 *Enquiry List:*\n${lines.join("\n")}`;
      if (selectedProduct) {
        itemsSection += `\n📦 Also Interested: ${selectedProduct}`;
      }
    } else {
      itemsSection = `📦 Product: ${selectedProduct || "General Enquiry"}`;
    }

    const whatsappText = [
      "🌾 *New Product Enquiry — Sri Maha Ganapathi Mill*",
      "",
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      itemsSection,
      `💬 Message: ${message}`
    ].join("\n");

    try {
      fetch(getEnquiryApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          product: selectedProduct || (itemsSnapshot.length ? "Basket Order" : "General"),
          items: itemsSnapshot,
          message
        }),
        keepalive: true
      }).catch(() => {});
    } catch (err) {}

    const encoded = encodeURIComponent(whatsappText);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    const successWaLink = document.querySelector("#formSuccessWhatsapp");
    if (successWaLink) {
      successWaLink.href = waUrl;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");

    if (itemsSnapshot.length > 0) {
      clearBasket();
    }

    if (successBanner) {
      form.style.display = "none";
      successBanner.classList.add("active");

      setTimeout(() => {
        form.reset();
        successBanner.classList.remove("active");
        form.style.display = "";
      }, 8000);
    } else {
      form.reset();
    }
  });
}

function initInstallPrompt() {
  const installBtn = document.querySelector("#installAppBtn");
  if (!installBtn) return;

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    installBtn.hidden = true;
    return;
  }

  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
  });

  installBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        await deferredPrompt.userChoice;
      } catch (err) {}
      deferredPrompt = null;
      return;
    }

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    if (currentLang === "ta") {
      alert(
        isIOS
          ? "ஆப்பாக சேமிக்க: Safari-ல் கீழே உள்ள Share (⬆️) பட்டனை அழுத்தி 'Add to Home Screen' தேர்ந்தெடுக்கவும்."
          : "ஆப்பாக சேமிக்க: Browser மெனு (⋮) திறந்து 'Install App' அல்லது 'Add to Home Screen' என்பதைக் கிளிக் செய்யவும்."
      );
    } else {
      alert(
        isIOS
          ? "To install on iPhone/iPad: Tap the Share button (⬆️) in Safari and choose 'Add to Home Screen'."
          : "To install as an app: Open your browser menu (⋮) and tap 'Install App' or 'Add to Home Screen' (works on the live HTTPS website)."
      );
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtn.hidden = true;
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

/* =============================================================
   Initialize Everything
   ============================================================= */
document.addEventListener("DOMContentLoaded", () => {
  loadBasket();
  hydrateProductCards();
  initLanguage();
  initMobileNav();
  initSmoothScroll();
  initCategoryFilter();
  initProductModal();
  initFaqAccordion();
  updateStoreStatusBadge();
  setInterval(updateStoreStatusBadge, 60000);
  initEnquiryActions();
  initInstallPrompt();
  registerServiceWorker();
});
