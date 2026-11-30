# 🌾 FarmShare Frontend

**FarmShare** is a modern, responsive agricultural equipment sharing and trading platform. It empowers farmers to rent and sell heavy machinery (tractors, combine harvesters, rotavators, seeders, drone sprayers) collaboratively, reducing idle machinery waste and agricultural capital expenses.

---

## 🚀 Key Features

### 1. 📈 Dynamic Rental Pricing Engine
- **Seasonal Demand Multipliers:** Automatically adjusts rates based on local agricultural cycles (Peak Harvest Rush `+30%`, Sowing Period `+15%`, Mid-Season Standard, and Monsoon Off-Season `-15%`).
- **Duration Tier Discounts:** Progressive discounts (3+ days: 10% off, 7+ days: 20% off, 15+ days: 28% off, 30+ days: 35% off).
- **Interactive Rate Curve (Chart.js):** Real-time visualization of effective daily rental costs across booking durations.
- **Transparent Cost Breakdown:** Itemized billing including base rent, certified operator option, machinery protection shield, doorstep field delivery, and refundable escrow deposit.
- **Equipment Owner Earnings Forecaster:** Calculates projected monthly and seasonal passive income for machinery owners.

### 2. 🔍 AI Image Condition Verification Studio
- **Automated Health Scanning:** Visual simulation of agricultural computer-vision inspection scanning tire/track tread depth, hydraulic cylinder pressure seals, engine block integrity, and chassis weld rust.
- **Interactive Visual Pins:** Radar hotspots marking inspected zones directly on the machinery photo with detailed findings.
- **FarmShare Digital Certificate:** Cryptographically-tagged condition report with condition grade (`Grade A+`, `Grade A`, etc.) and printable report modal.
- **Photo Upload & Presets:** Supports live user photo uploads or presets (Tractor, Combine Harvester, Rotavator).

### 3. 🎯 Smart Equipment Matchmaker & Recommender
- **Agronomic Profiling:** Analyzes farm size (acres), soil type (Heavy Black Clay, Fertile Loam, Alluvial, Sandy), crop cycle (Wheat, Paddy, Cotton, Sugarcane, Maize, Vegetables), and existing tractor HP.
- **Compatibility Scoring:** Proprietary matching algorithm calculating percentage compatibility (e.g. `98% Compatibility Match`).
- **Field Recommendations:** Explains exact agronomic reasoning (e.g., blade count for black clay, horsepower matching, field completion turnaround time).

### 4. 🚜 Rent & Sale Marketplace
- Real-time catalog with dual toggles for **Rent** and **Outright Sale**.
- Filters by equipment category, price, horsepower, distance radius, and verified-only badges.
- Instant booking drawer with escrow protection assurance and confetti confirmation.

### 5. 📝 Farmer Listing Portal
- Farmers can list their idle tractors and implements in under 2 minutes.
- Dynamic market rate suggestions to maximize booking occupancy.
- Automatic AI condition verification integration.

---

## 💻 How to Run Locally

Because FarmShare is built as a **zero-dependency modern web application**, you **do not need Node.js or `npm install`**!

### Option A: Using Python (Recommended)
You already have Python installed. Open PowerShell or Command Prompt in this folder and run:

```powershell
python -m http.server 8000
```

Now open your web browser (Chrome, Edge, Opera, etc.) and visit:
👉 **[http://localhost:8000](http://localhost:8000)**

---

### Option B: Direct Browser Open
You don't even need a server! Simply double-click `index.html` or right-click `index.html` → **Open with** → **Google Chrome** (or your preferred browser).

---

## 📁 Project Structure

```
farmshare frontend/
├── index.html            # Semantic application shell & responsive layout
├── styles.css            # Custom animations (laser scan, radar pins, badges)
├── app.js                # Core controller: tab routing, marketplace filter, booking drawer
├── data.js               # Seed database of tractors, harvesters, implements & demo scans
├── pricingEngine.js      # Dynamic rental pricing formulas & Chart.js graph renderer
├── conditionVerifier.js  # Computer-vision simulation, inspection report & certificates
├── matchmaker.js         # Soil, crop, and acreage compatibility recommendation engine
└── README.md             # Project documentation and quick start guide
```

