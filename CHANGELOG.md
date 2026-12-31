# Changelog

## v18.2.0 — 31 Dec 2026
**Role-smart onboarding, instant voice numbers, and full VasyERP React v2 support**
- **2-Minute Guided First-Login Setup & Inline Hinglish Video (`143s`):** On first login, Vasy displays a live countdown timer and 5-stage progress bar explaining what is being indexed locally while playing the embedded Hinglish Setup & Capabilities video right inside the bubble — plus a **🔄 Reset & Re-run Account Setup** button in Settings, Popup, and chat (`"rerun setup"`).
- **Knows your role on first login:** Vasy automatically scans the modules enabled on your VasyERP login (Cashier, Store Manager, Purchase Manager, Accountant or Owner) — tailoring quick-action chips, suggestions and examples to your exact permissions.
- **Deep Account Intelligence & Habit Loop (`accountIntel`):** Passively indexes your store's products, contacts (with Company ↔ Contact Person alias matching, e.g. `"PixelWorld"` → `"Karan Joshi"`), branches/franchises, and dashboard KPIs locally in Chrome; offers role-safe **1-tap next-step buttons** after tasks; tracks **manual clicks & minutes saved** (`"account summary"`); and personalizes input hints with your real catalog.
- **Human Common Sense & Mid-Task Patience:** Understands natural Indian conversational phrasing (*"bhai zara..."*, *"ek kaam karo..."*), mid-task corrections (*"actually make it cash"*, *"wait change amount to 7500"*, *"ruk jao"*), and trust/FAQ questions (*"is it free"*, *"is my data safe"*).
- **Stops before Access Denied:** Asking for a screen or report outside your role’s permissions answers immediately with what is available on your login instead of opening an Access Denied page.
- **On-demand role tips:** Ask *"give me tips for my role"* (or tap **💡 Role Tips**) anytime for tailored workflows — never pops up uninvited.
- **Smarter voice & spoken Indian numbers:** Scores multiple speech recognition alternatives against your store’s own product and contact names, biases recognition toward your catalog, and understands spoken amounts like *"collect paanch hazaar from Karan Joshi upi"* (`5000`) or *"das hazaar"* (`10000`).
- **Built for everyday office PCs:** Fast LRU command cache (`0.02 ms` warm, `3.0 ms` cold), automatic `.vasy-lite` GPU/animation saver on ≤4-core / ≤4 GB machines, and `66 ms` bubble open measured under 4× CPU throttling.
- **Updated end-to-end for VasyERP’s new React screens:**
  - **Products & Inventory (`/item`, `/item/new`):** Full form + Quick Product modal, exact GST slab matching, live `ON HAND` stock checks.
  - **Contacts (`/contact`, `/contact/new`):** Customer (`Retailer`/`Wholesaler`), Supplier and Transport modes, plus live balance lookups across both Customers and Suppliers tabs.
  - **Transfers & Requests (`/transfer/create`, `/transfer/request/create`):** 1-line stock transfers and transfer requests without accidental `Esc` cancellation or sticky-footer dropdown occlusion.
  - **Unified Transactions (`/transactions/new`):** Customer receipts and supplier payments across Cash and Bank/UPI with automatic Bank Account selection.
  - **Settings & Reports:** Added `/setting/transfer`, `/setting/barcodes`, `/changelog`, collapsed `#filterButton` expansion, and combined `daterangepicker` handling.
