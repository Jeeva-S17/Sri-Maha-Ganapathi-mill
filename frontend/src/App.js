import React, { useState } from 'react';
import './App.css';
import { TRANSLATIONS } from './constants/translations';
import { PRODUCTS } from './constants/products';

function App() {
  const [lang, setLang] = useState('en');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    product: '',
    message: ''
  });

  const t = TRANSLATIONS[lang];

  const handleEnquireClick = (productName) => {
    setSelectedProduct(productName);
    setFormData(prev => ({ ...prev, product: productName }));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(lang === 'ta' ? 'பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்' : 'Please enter your name and phone number');
      return;
    }

    const text = [
      '🌾 *New Product Enquiry — Sri Maha Ganapathi Mill*',
      '',
      `👤 Name: ${formData.name}`,
      `📞 Phone: ${formData.phone}`,
      `📦 Product: ${formData.product || 'General Enquiry'}`,
      `💬 Message: ${formData.message || '—'}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/919750493150?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', phone: '', product: '', message: '' });
    }, 5000);
  };

  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-[#241814] font-body selection:bg-[#b35438]/20">
      
      {/* ===== 1. NAVBAR ===== */}
      <nav className="fixed top-0 left-0 right-0 h-[76px] bg-[#fcfaf7]/95 backdrop-blur-md border-b border-[#e7dfd4] z-50">
        <div className="max-w-[1220px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <img 
              src="/images/logo-badge.jpg" 
              alt="Sri Maha Ganapathi Logo" 
              className="w-11 h-11 rounded-lg object-cover border border-[#e7dfd4] shadow-sm"
            />
            <div>
              <h1 className="font-serif font-bold text-lg sm:text-xl text-[#241814] leading-tight">
                Sri Maha Ganapathi
              </h1>
              <span className="block text-xs text-[#675a52] font-tamil">
                {t.nav_brand_sub}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium">
            <li><a href="#hero" className="hover:text-[#b35438] transition-colors">{t.nav_home}</a></li>
            <li><a href="#products" className="hover:text-[#b35438] transition-colors">{t.nav_products}</a></li>
            <li><a href="#story" className="hover:text-[#b35438] transition-colors">{t.nav_story}</a></li>
            <li><a href="#contact" className="hover:text-[#b35438] transition-colors">{t.nav_enquire}</a></li>
          </ul>

          <div className="flex items-center gap-3">
            {/* Language Pill Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
              className="px-4 py-1.5 rounded-full border border-[#cfc4b5] bg-white text-sm font-medium hover:border-[#b35438] hover:text-[#b35438] transition-all shadow-sm"
            >
              {lang === 'en' ? 'தமிழ்' : 'English'}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#241814] focus:outline-none"
              aria-label="Toggle Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#fcfaf7] border-b border-[#e7dfd4] px-6 py-4 shadow-lg flex flex-col gap-3 font-medium">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#b35438]">{t.nav_home}</a>
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#b35438]">{t.nav_products}</a>
            <a href="#story" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#b35438]">{t.nav_story}</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#b35438]">{t.nav_enquire}</a>
          </div>
        )}
      </nav>

      {/* ===== 2. HERO IMAGE BANNER ===== */}
      <section id="hero" className="pt-24 sm:pt-28 pb-6 px-4 sm:px-6 max-w-[1220px] mx-auto">
        <div className="relative w-full h-[260px] sm:h-[380px] md:h-[480px] rounded-2xl overflow-hidden shadow-md">
          <img 
            src="/images/fresh-flours.jpg" 
            alt="Traditional stone ground milling" 
            className="w-full h-full object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#241814]/75 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full border border-white/20">
            01 FLOUR · GRAINS · ESSENTIALS
          </div>
        </div>
      </section>

      {/* ===== 3. SAND EDITORIAL FEATURE BAND ===== */}
      <section className="bg-[#eae2d5] border-y border-[#e7dfd4] py-12 sm:py-16 my-8 sm:my-14">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <span className="block text-xs font-bold tracking-widest uppercase text-[#b35438] mb-2">
              {t.hero_eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#241814] leading-[1.15]">
              {t.hero_heading}
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[#675a52] text-base sm:text-lg leading-relaxed mb-6">
              {t.hero_subtext}
            </p>
            <div className="flex gap-6 pt-4 border-t border-[#675a52]/20 text-[#241814]">
              <div>
                <div className="font-serif text-2xl font-bold">40+</div>
                <div className="text-xs uppercase tracking-wider text-[#675a52]">{t.stat_years}</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold">12+</div>
                <div className="text-xs uppercase tracking-wider text-[#675a52]">{t.stat_products}</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold">100%</div>
                <div className="text-xs uppercase tracking-wider text-[#675a52]">{t.stat_pure}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. PRODUCTS CATALOG ===== */}
      <section id="products" className="max-w-[1220px] mx-auto px-4 sm:px-6 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="block text-xs font-bold tracking-widest uppercase text-[#b35438] mb-1">
              {t.products_eyebrow}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#241814]">
              {t.products_title}
            </h2>
          </div>
          <a href="#contact" className="text-sm font-semibold text-[#b35438] hover:underline">
            {t.products_view_details}
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {[
            { id: 'all', label: t.cat_all },
            { id: 'flour', label: t.cat_flour },
            { id: 'rice', label: t.cat_rice },
            { id: 'spice', label: t.cat_spice },
            { id: 'special', label: t.cat_special }
          ].map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === c.id
                  ? 'bg-[#b35438] text-white shadow-sm'
                  : 'bg-white border border-[#e7dfd4] text-[#241814] hover:border-[#b35438]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(p => (
            <article 
              key={p.id}
              className="bg-white rounded-xl border border-[#e7dfd4] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative h-48 bg-[#f3ede4] overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.name_en} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                  loading="lazy" 
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#b35438] text-xs font-semibold px-2.5 py-1 rounded-full border border-[#b35438]/20">
                  {lang === 'ta' ? p.tag_ta : p.tag_en}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-serif text-lg font-bold text-[#241814] mb-2">
                  {lang === 'ta' ? p.name_ta : p.name_en}
                </h3>
                <p className="text-xs sm:text-sm text-[#675a52] leading-relaxed mb-4 flex-grow">
                  {lang === 'ta' ? p.desc_ta : p.desc_en}
                </p>
                <div className="pt-3 border-t border-[#e7dfd4] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#8e8076] font-medium">
                    {lang === 'ta' ? p.avail_ta : p.avail_en}
                  </span>
                  <button
                    onClick={() => handleEnquireClick(p.name_en)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[#b35438] text-[#b35438] hover:bg-[#b35438] hover:text-white transition-all whitespace-nowrap"
                  >
                    {t.btn_enquire}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===== 5. OUR STORY ===== */}
      <section id="story" className="bg-white border-y border-[#e7dfd4] py-16 sm:py-20">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="block text-xs font-bold tracking-widest uppercase text-[#b35438] mb-2">
              {t.about_badge}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#241814] mb-5 leading-tight">
              {t.about_title}
            </h2>
            <p className="text-[#675a52] text-sm sm:text-base leading-relaxed mb-4">
              {t.about_p1}
            </p>
            <p className="text-[#675a52] text-sm sm:text-base leading-relaxed">
              {t.about_p2}
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img 
              src="/images/cold-pressed-oils.jpg" 
              alt="Artisanal grain processing" 
              className="w-full h-[320px] sm:h-[400px] object-cover" 
              loading="lazy" 
            />
          </div>
        </div>
      </section>

      {/* ===== 6. STORE INFO & ENQUIRY FORM ===== */}
      <section id="contact" className="max-w-[1220px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="mb-10">
          <span className="block text-xs font-bold tracking-widest uppercase text-[#b35438] mb-1">
            {t.contact_badge}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#241814]">
            {t.contact_title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Store Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-xl border border-[#e7dfd4] shadow-sm">
              <h3 className="font-serif font-bold text-lg mb-2 flex items-center gap-2">
                <span>📍</span> {t.store_address_title}
              </h3>
              <p className="text-sm text-[#675a52] leading-relaxed mb-4">
                {t.store_address}
              </p>
              <a 
                href="https://maps.app.goo.gl/18yQecDKu6Kk4S4h8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-[#b35438] text-[#b35438] hover:bg-[#b35438] hover:text-white transition-all"
              >
                <span>📍 Open in Google Maps &rarr;</span>
              </a>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[#e7dfd4] shadow-sm">
              <h3 className="font-serif font-bold text-lg mb-3 flex items-center gap-2">
                <span>🕒</span> {t.store_hours_title}
              </h3>
              <div className="text-xs sm:text-sm text-[#675a52] space-y-2">
                <div className="flex justify-between border-b border-[#e7dfd4] pb-1.5">
                  <span>Mon – Fri</span>
                  <span className="font-medium text-[#241814]">7:00 AM – 8:30 PM</span>
                </div>
                <div className="flex justify-between border-b border-[#e7dfd4] pb-1.5">
                  <span>Saturday</span>
                  <span className="font-medium text-[#241814]">7:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-[#241814]">8:00 AM – 1:00 PM</span>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a 
                href="tel:+919750493150" 
                className="bg-white p-3.5 rounded-lg border border-[#e7dfd4] hover:border-[#b35438] transition-all flex items-center gap-2.5"
              >
                <span className="text-lg">📞</span>
                <div>
                  <div className="text-[10px] text-[#675a52] uppercase font-bold">Call Us</div>
                  <div className="text-xs font-semibold text-[#241814]">+91 97504 93150</div>
                </div>
              </a>

              <a 
                href="https://wa.me/919750493150" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white p-3.5 rounded-lg border border-[#e7dfd4] hover:border-[#25d366] transition-all flex items-center gap-2.5"
              >
                <span className="text-lg text-[#25d366]">💬</span>
                <div>
                  <div className="text-[10px] text-[#675a52] uppercase font-bold">WhatsApp</div>
                  <div className="text-xs font-semibold text-[#241814]">Message Us</div>
                </div>
              </a>

              <a 
                href="mailto:srimahaganapathimill@gmail.com" 
                className="col-span-2 bg-white p-3.5 rounded-lg border border-[#e7dfd4] hover:border-[#b35438] transition-all flex items-center gap-2.5"
              >
                <span className="text-lg">✉️</span>
                <div>
                  <div className="text-[10px] text-[#675a52] uppercase font-bold">{lang === 'ta' ? 'மின்னஞ்சல்' : 'Email Us'}</div>
                  <div className="text-xs font-semibold text-[#241814]">srimahaganapathimill@gmail.com</div>
                </div>
              </a>

              {/* Get Direction Button */}
              <a 
                href="https://maps.app.goo.gl/18yQecDKu6Kk4S4h8" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="col-span-2 p-3.5 rounded-lg flex items-center gap-3 transition-all"
                style={{ background: 'linear-gradient(135deg, #1a73e8 0%, #0d47a1 100%)', color: '#fff', border: '1px solid #1a73e8', boxShadow: '0 4px 14px rgba(26,115,232,0.35)' }}
              >
                <span className="text-2xl">📍</span>
                <div>
                  <div className="text-[10px] uppercase font-bold opacity-80">Location · Google Maps</div>
                  <div className="text-sm font-bold">Get Direction →</div>
                </div>
              </a>
            </div>
          </div>

          {/* Structured Enquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#e7dfd4] shadow-md">
            <h3 className="font-serif text-2xl font-bold text-[#241814] mb-2">
              {t.form_title}
            </h3>
            <p className="text-xs sm:text-sm text-[#675a52] mb-6">
              {t.form_desc}
            </p>

            {formSubmitted ? (
              <div className="py-12 text-center">
                <div className="text-4xl mb-3">✅</div>
                <h4 className="font-serif text-xl font-bold text-[#b35438] mb-2">{t.form_success_title}</h4>
                <p className="text-sm text-[#675a52]">{t.form_success_desc}</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#241814] mb-1">
                      {t.form_name_label}
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.form_name_ph}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#e7dfd4] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#b35438]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#241814] mb-1">
                      {t.form_phone_label}
                    </label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.form_phone_ph}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#e7dfd4] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#b35438]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241814] mb-1">
                    {t.form_product_label}
                  </label>
                  <select 
                    value={formData.product || selectedProduct}
                    onChange={(e) => {
                      setSelectedProduct(e.target.value);
                      setFormData({ ...formData, product: e.target.value });
                    }}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#e7dfd4] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#b35438]"
                  >
                    <option value="">{t.form_product_ph}</option>
                    {PRODUCTS.map(p => (
                      <option key={p.id} value={p.name_en}>{p.name_en}</option>
                    ))}
                    <option value="Custom Grinding">Custom Grinding / Bulk Order</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241814] mb-1">
                    {t.form_msg_label}
                  </label>
                  <textarea 
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.form_msg_ph}
                    className="w-full px-3.5 py-2 rounded-lg border border-[#e7dfd4] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#b35438]"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 px-6 rounded-full bg-[#b35438] hover:bg-[#8e3f28] text-white font-semibold text-sm transition-all shadow-sm"
                >
                  {t.form_submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ===== 7. FOOTER ===== */}
      <footer className="bg-[#1a120e] text-[#f7f3ed] py-14 border-t border-[#241814]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <img src="/images/logo-badge.jpg" alt="Logo" className="w-10 h-10 rounded-lg object-cover" />
                <span className="font-serif font-bold text-lg text-white">Sri Maha Ganapathi</span>
              </div>
              <p className="text-xs text-[#b5a99f] leading-relaxed">
                Coimbatore's trusted traditional stone-ground flour mill since 1985. Delivering unadulterated freshness and time-tested quality for your daily cooking.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">{t.nav_home}</h4>
              <ul className="text-xs text-[#b5a99f] space-y-2">
                <li><a href="#hero" className="hover:text-white">Home</a></li>
                <li><a href="#products" className="hover:text-white">Products</a></li>
                <li><a href="#story" className="hover:text-white">Our story</a></li>
                <li><a href="#contact" className="hover:text-white">Enquire</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Contact</h4>
              <p className="text-xs text-[#b5a99f] leading-relaxed mb-2">
                Thurapathi Kovil Mannarkudi Road, Hospital Street, Muthupettai, Tamil Nadu 614704
              </p>
              <p className="text-xs text-[#b5a99f] font-semibold">
                Phone / WhatsApp: +91 97504 93150
              </p>
              <p className="text-xs text-[#b5a99f] font-semibold mt-1">
                Email: <a href="mailto:srimahaganapathimill@gmail.com" className="hover:text-white underline">srimahaganapathimill@gmail.com</a>
              </p>
            </div>
          </div>
          <div className="pt-6 text-center text-xs text-[#8c8077]">
            &copy; 1985–2026 Sri Maha Ganapathi Mill. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Action Button */}
      <a 
        href="https://wa.me/919750493150?text=Hello%20Sri%20Maha%20Ganapathi%20Mill,%20I%20would%20like%20to%20enquire%20about%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform z-50"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 448 512">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
      </a>

    </div>
  );
}

export default App;
