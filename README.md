# Vasy AI Agent — Built for Vasy

**Speak or type one line. Vasy AI Agent does the clicking.**

**Vasy AI Agent v18.2** is a free, 100% local Chrome extension built for **Vasy** *(pronounced "Vay-zee" — Va from Validation + Sy from System, meaning "Go Ahead"; formerly VasyERP)*. Tell it what you need in plain **English or Hinglish** — by text or voice — and it works your live Vasy screens for you: UPI & cash receipts, stock transfers, purchase orders, sales invoices, contacts, products, live stock checks, party balances, settings, and dashboard insights.

**₹0 Free Forever · Zero API Keys · Zero Cloud AI · 100% Private Inside Chrome.**

[![Watch the Commercial — 18 Clicks vs 1 Spoken Line](media/images/Poster-16x9-reveal.jpg)](media/video/Vasy-AI-Agent-Ad-16x9.mp4)

▶ **[Watch Commercial (16:9 HD)](media/video/Vasy-AI-Agent-Ad-16x9.mp4)** · **[2½-Min Setup & Capabilities Guide](../../releases/latest)** · **[Vertical Cut for Reels / WhatsApp (9:16)](media/video/Vasy-AI-Agent-Ad-9x16.mp4)** · **[⬇ Download v18.2.0 (.zip)](release/Vasy-AI-Agent-v18.2.0.zip)**

Every screen in the films is the real v18.2 agent working live on a Vasy store across Cashier, Store Manager, and Owner logins.

---

## Why 18 Clicks When 1 Sentence Finishes the Job?

| You speak or type | What Vasy AI Agent does | Effort saved |
|---|---|---|
| `collect paanch hazaar from Karan Joshi upi` | Opens `/transactions/new`, switches to Receipt + Bank, picks customer, bank account & UPI mode, and records ₹5,000 | **~18 clicks · ~75s saved** |
| `NovaPhone X1 128GB kitna bacha hai` | Searches `/item` and replies with live on-hand stock, selling price & 1-tap next steps | **~7 clicks · ~30s saved** |
| `how much does Apex Tech Distributors owe` | Checks Customers & Suppliers tabs on `/contact` and returns exact balance + 1-tap Pay/Collect chip | **~8 clicks · ~35s saved** |
| `stock transfer 2 ZapCharge 65W to Surat Branch` | Opens `/transfer/create`, resolves branch & product nicknames, fills qty, and posts | **~16 clicks · ~70s saved** |
| `aaj ka sale kitna hua` / `how healthy is my business` | Reads live today's sales & Business Health Index (BHI) straight off your dashboard | **~8 clicks · ~30s saved** |
| `create purchase order for Apex Tech 5 PulseBuds at 1400` | Opens a new PO, selects supplier, adds line item + rate, and prepares for your OK | **~19 clicks · ~80s saved** |
| `add customer Rahul Sharma 9825012345` | Fills `/contact/new` (Retailer) and saves the customer | **~14 clicks · ~55s saved** |
| `enable allow partial receipt` / `open transfer settings` | Jumps straight to the exact Vasy setting switch across 100+ catalogued controls | **~9 clicks · ~40s saved** |

---

## What's New in v18.2 — Built for Real Stores & Real Teams

- **2-Minute Guided First-Login Setup & Inline Video (`143s`):** When a staff member logs into Vasy for the first time, a live countdown timer and 5-stage progress bar index their allowed menus, products, contacts, and voice vocabulary locally in Chrome while playing an embedded Hinglish capabilities guide right inside the bubble. Re-run anytime via **⚙️ Settings → 🔄 Reset & Re-run Account Setup** or type **`rerun setup`**.
- **Auto Role Personalization & Pre-Navigation Access Guard:** Automatically detects **Cashier**, **Store Manager**, **Purchase Manager**, **Accountant**, or **Owner** permissions — showing only relevant quick-action chips and politely stopping unauthorized requests *before* an Access Denied page ever opens.
- **Deep Account Intelligence & Clicks-Saved Counter (`accountIntel`):** Learns your store's catalog, branches, and **Company ↔ Contact Person aliases** (so *"collect 5000 from PixelWorld upi"* automatically resolves to *"Karan Joshi"*), suggests role-safe **1-tap follow-up buttons**, and tracks your cumulative clicks & minutes saved (type **`account summary`** anytime).
- **Human Common Sense, Patience & Spoken Hinglish Numbers:** Understands natural shopkeeper speech (*"bhai zara..."*, *"ek kaam karo..."*), spoken Indian numbers (*"paanch hazaar"* → `5000`, *"dedh lakh"* → `150000`), and mid-task corrections (*"actually make it cash"*, *"wait change amount to 7500"*, *"ruk jao"*).
- **50 ms Fast on Everyday Billing PCs:** Sub-millisecond LRU parse cache (`0.04 ms` warm), automatic `.vasy-lite` GPU saver on 4 GB / 4-core counter PCs, and **50 ms** bubble open speed verified under 4× CPU throttling.

---

## Private & Safe by Design

- **100% Local in Your Browser:** Zero external AI servers, zero API keys, zero accounts to create. Your accounting and customer data stays strictly between your Chrome browser and your own Vasy server.
- **Your OK Before Money or Stock Moves:** High-impact actions display a clear summary and wait for your explicit confirmation, and Vasy AI Agent **never** types or stores passwords.

---

## Install in 60 Seconds

1. Download [`release/Vasy-AI-Agent-v18.2.0.zip`](release/Vasy-AI-Agent-v18.2.0.zip) and extract it to a folder on your PC (verify against [`CHECKSUMS.sha256`](CHECKSUMS.sha256) anytime).
2. In Google Chrome, open `chrome://extensions` and switch **Developer mode** **ON** (top-right).
3. Click **Load unpacked** and select the extracted `extension` folder (or the unzipped folder directly).
4. Open your **Vasy** tab (`vasy.ai` / `vasyerp.com`) — press **Alt+V** to open chat, **Alt+M** to speak, or **Alt+Shift+V** for the side-by-side console!

---

## Repository Layout

```
.
├── README.md            product overview & quickstart
├── index.html           official product website (GitHub Pages)
├── CHANGELOG.md         version history (v18.2.0)
├── CHECKSUMS.sha256     SHA-256 verification hashes for all release binaries & films
├── LICENSE              all rights reserved — read before using
├── PUBLISHING.md        1-click VS Code & GitHub Release publishing guide
├── extension/           unpacked Chrome MV3 extension source (v18.2.0)
├── release/             ready-to-install Vasy-AI-Agent-v18.2.0.zip
├── media/
│   ├── video/           16:9 Commercial, 9:16 Vertical Cut & Setup Explainer
│   └── images/          1080p & 9:16 posters and thumbnails
└── marketing/
    ├── AD-COPY.md                               platform titles, captions, links & hashtags
    └── CUSTOMER_AD_SCRIPT_AND_INSTALL_GUIDE.md  commercial script, WhatsApp broadcast & FAQ guide
```

## License

**All rights reserved. This is not open-source software.** You may view the code and install the official build for your own use. No copying, modification, or redistribution without written permission. See [LICENSE](LICENSE).

Developed by **Moksheet Shah** · [LinkedIn](https://www.linkedin.com/in/moksheet-shah-14a30a21a/)

<sub>Vasy (formerly VasyERP) is a trademark of its owner. On-device AI and translation use Chrome's built-in local models where supported.</sub>
