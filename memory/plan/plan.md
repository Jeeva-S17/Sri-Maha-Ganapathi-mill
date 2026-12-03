# Sri Maha Ganapathi Mill — Website Project Plan

## 1. Project Overview
A polished, mobile-first official website for **Sri Maha Ganapathi Mill** (established in 1985 in Coimbatore, Tamil Nadu).
The platform showcases traditional stone-ground flours, authentic spices, and specialty grain blends, enabling local shoppers and commercial buyers to discover products and initiate structured enquiries via WhatsApp.

---

## 2. Core Architecture & Requirements
- **Bilingual Experience**: English and Tamil with an instant language toggle and persistent preference via `localStorage`.
- **Branding**: Official circular emblem featuring Lord Ganesha, wheat sheaves, and the motto *"Where Tradition Meets Quality"*.
- **Product Catalog**: Organized by categories (*Flour, Rice Products, Spices & Masala, Specials*) without prices, featuring package sizes and one-click enquiry action.
- **Store Details**: Physical location in Town Hall Area, Coimbatore; complete business hours; accepted payment options (UPI, GPay, PhonePe, Cash); and interactive map integration.
- **Enquiry Workflow**:
  1. Product card "Enquire Now" pre-fills enquiry form.
  2. Form submission generates formatted WhatsApp message to the mill owner with visitor contact details.
  3. Visual confirmation displayed to the visitor.
- **Backend API**: FastAPI REST endpoints for product catalog, categories, store details, and enquiry logging.

---

## 3. Implementation Milestones
- [x] **Milestone 1**: Semantic HTML5 structure with responsive sections and bilingual data attributes.
- [x] **Milestone 2**: Modular CSS with custom color palette (goldenrod, forest green, warm cream) and responsive grid layouts.
- [x] **Milestone 3**: Vanilla JavaScript implementation with 100% translation coverage (163 keys), category filtering, counter animations, and WhatsApp FAB.
- [x] **Milestone 4**: Official circular badge logo integration across Navbar, Favicon, Hero showcase, and Footer.
- [x] **Milestone 5**: Backend API (`server.py`) and automated test suite (`test_mill_api.py`).

