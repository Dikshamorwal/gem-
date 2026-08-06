# ABC IT Solutions - Indian IT Equipment Supplier & GeM Registered Vendor Portfolio

A modern, premium, fully responsive corporate portfolio website built specifically for **Indian IT Hardware Suppliers, Government Bidders, and GeM (Government e-Marketplace) Registered Vendors**.

---

## 🌟 Key Features

1. **Single Configuration Architecture (`config.js`)**:
   - **Zero HTML Editing Required!** Edit company name, GeM Seller ID, MSME Udyam number, GSTIN, products list, brands, services, testimonials, FAQs, and contact info in a single centralized JavaScript file: [`assets/js/config.js`](file:///home/diksha/Desktop/gem/assets/js/config.js).
2. **GeM & Government Compliance Credentials Bar**:
   - Displays GeM Seller ID badge, MSME Udyam registration, GSTIN, ISO 9001:2015, ISO 27001, Startup India recognition, and OEM Manufacturer Authorization Forms (MAF).
3. **Live Hardware Catalog Search & Filter**:
   - Search bar and category pills (Laptops, Desktops, Servers, Printers, Networking, CCTV, Biometrics, UPS, Projectors) with live instant UI filtering.
4. **Dynamic Company Profile & Product Catalog Downloads**:
   - Built-in PDF/printable document generator that compiles company specs or catalog lists directly from `config.js` with printable layout.
5. **Interactive Quotation & Tender Bidding Modal**:
   - Pre-fills product selection when clicking "GeM Quote Inquiry" on any product card or service.
6. **Dark Mode Toggle**:
   - Smooth theme switcher with automatic preference detection and `localStorage` persistence.
7. **Floating WhatsApp Inquiry Button**:
   - WhatsApp CTA with pre-filled message generator for instant buyer engagement.
8. **SEO & Structured Data (JSON-LD)**:
   - Includes Open Graph tags, Twitter cards, schema.org `GovernmentService` structured data, `sitemap.xml`, and `robots.txt`.

---

## 📁 Project Structure

```
/home/diksha/Desktop/gem/
├── index.html                  # Main application HTML file
├── sitemap.xml                 # Search engine sitemap
├── robots.txt                  # Search engine crawler permissions
├── README.md                   # Setup & customization guide
└── assets/
    ├── css/
    │   └── styles.css          # Custom animations, glassmorphism & print rules
    └── js/
        ├── config.js           # 🔑 Central Data & Content Configuration File
        ├── downloads.js        # Company Profile & Catalogue PDF generator
        └── app.js              # Core UI renderer, dark mode, filter & search
```

---

## ⚙️ How to Update Company Information Later (Admin Guide)

To replace placeholder company info with real business details, open [`assets/js/config.js`](file:///home/diksha/Desktop/gem/assets/js/config.js) in any text editor:

### 1. Update Company & GeM Credentials
```javascript
company: {
  name: "Your Company Name",
  legalName: "Your Private Limited Company Name",
  tagline: "Your Company Slogan",
  
  // Registration IDs
  gemSellerId: "YOUR-GEM-SELLER-ID",
  msmeUdyam: "UDYAM-XX-00-0000000",
  gstin: "27AABC1234F1Z5",
  panNumber: "AABC1234F",
  
  // Contact Info
  phonePrimary: "+91 98765 43210",
  whatsappNumber: "919876543210",
  emailPrimary: "procurement@yourcompany.co.in",
  
  // Address
  address: {
    building: "Your Office Building",
    street: "Street / Area Name",
    city: "City",
    state: "State",
    pincode: "400000"
  }
}
```

### 2. Adding / Modifying Products
Edit the `products` array inside `config.js`:
```javascript
{
  id: "prod-13",
  name: "New Product Title",
  category: "computing", // Options: computing, enterprise, printing, networking, security, power, display
  brands: ["HP", "Dell"],
  shortDesc: "Brief description of hardware...",
  features: [
    "Feature 1 specification",
    "Feature 2 specification"
  ],
  gemCategory: "GeM Standard Category Name",
  image: "laptop.svg",
  inStock: true
}
```

---

## 🚀 How to Run Locally

Because this project uses modular JavaScript and SVG icons, you can run it directly:

### Option A: Open directly in browser
Double-click `index.html` or drag it into any web browser (Chrome, Edge, Firefox, Safari).

### Option B: Local HTTP Server (Recommended)
Using Python:
```bash
python3 -m http.server 8000
```
Then visit: `http://localhost:8000`

Using Node `npx`:
```bash
npx serve .
```

---

## 🌐 Deployment Instructions

### GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings > Pages**.
3. Select `main` branch and `/ (root)` folder. Click **Save**.

### Netlify / Vercel / cPanel
- Upload all project files directly to your web server public HTML directory (`public_html`).
- No build steps or server setup needed!

---

© 2026 ABC IT Solutions. Designed for Indian IT Hardware Suppliers & GeM Vendors.
