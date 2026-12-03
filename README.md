# Sri Maha Ganapathi Mill — Official Website

Official website for **Sri Maha Ganapathi Mill**, Coimbatore's trusted traditional stone-ground flour mill since 1985.

---

## 🌟 Key Features
- **Bilingual Experience**: Smooth toggle between English and Tamil with 100% text coverage and persistent preferences.
- **Product Catalog**: 12 products across 4 categories (*Flour, Rice Products, Spices & Masala, Specials*) with package sizes and tags.
- **One-Click Enquiry**: Selecting "Enquire Now" pre-populates the enquiry form and routes directly to WhatsApp with visitor details.
- **Store Details**: Address in Town Hall Area, Coimbatore; weekly operating hours; accepted payments; and Google Maps integration.
- **Authentic Branding**: Official circular emblem with Lord Ganesha, grain sheaves, and the motto *"Where Tradition Meets Quality"*.
- **Mobile-First Responsive Layout**: Optimized for phones, tablets, and desktop displays.

---

## 🚀 Running the Project

### Static Website:
Open `index.html` directly in any web browser, or serve it locally:
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### Backend API:
Install dependencies and launch the FastAPI server:
```bash
pip install -r backend/requirements.txt
python -m backend.server
```
Visit API documentation: `http://localhost:8000/docs`

---

## 🧪 Running Tests
```bash
python -m unittest backend/tests/test_mill_api.py
```
Or with pytest:
```bash
pytest backend
```

