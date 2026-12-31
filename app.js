/* Clearline Ops v2 — Sectioned Catalog & UI Interactions (Zero external dependencies) */
(function () {
  "use strict";

  var PAYHIP_STORE = "https://payhip.com/ClearlineOps";
  var GUMROAD_STORE = "https://clearlineopshq.gumroad.com";

  var PRODUCTS = [
    /* === HEALTH === */
    {
      id: "health",
      image: "images/health.svg",
      name: "Clearline Labs",
      edition: "BOTH",
      regionLabel: "US + AU",
      section: "Health",
      sections: ["health"],
      tier: "FREE_PRO",
      featured: true,
      price: "Free / US$10 Pro",
      meta: "V6.1 · 55 Markers Pro / 43 Free · Offline HTML + Excel",
      summary: "Convert and track 43 markers Free ($0) or upgrade to V6.1 Pro (US$10) for 55 markers, unlimited blood tests, on-device PDF/photo import, printable trend reports & Excel workbooks. Tracking only — not medical advice.",
      links: [
        { label: "Buy on Payhip", url: "https://payhip.com/b/1fiSH", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/szuqw", primary: false },
        { label: "Etsy", url: "https://www.etsy.com/listing/4644659781", primary: false },
        { label: "Open Health Hub", url: "health.html", primary: false }
      ]
    },
    {
      id: "t12",
      image: "images/t12.svg",
      name: "Menopause Symptom & HRT Tracker (Tracking Only)",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Health",
      sections: ["health"],
      tier: "PRO",
      price: "US$10",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Private symptom logs, appointment questions, and trend charts. Strictly tracking only — zero dosing or medical advice.",
      meta: "Offline HTML + 7-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/BHJg9", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/gcxsjt" }]
    },
    {
      id: "t11",
      image: "images/t11.webp",
      name: "Weight-Loss + Protein & Muscle Tracker (GLP-1 Compatible)",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Health",
      sections: ["health"],
      tier: "PRO",
      price: "US$10",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Neutral logging for weight trend, protein intake, side-effect notes, and printable summary of your logged results to take to your appointment. Tracking only — zero dosing or medical advice.",
      meta: "Free Helper + Pro HTML + 9-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/kMTEe", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/khltl" }]
    },

    /* === FINANCE & TAX === */
    {
      id: "p1",
      image: "images/p1.webp",
      name: "Multi-Property STR Schedule E + 1099-K Tax Pack",
      edition: "US",
      regionLabel: "US",
      section: "Finance & Tax",
      sections: ["finance", "property"],
      tier: "PRO",
      price: "US$29 Std / US$45 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "Reconciles platform 1099-K Box 1a payouts, host fees, refunds, and MACRS mid-month depreciation directly to IRS Schedule E lines.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Buy on Gumroad", url: "https://clearlineopshq.gumroad.com/l/amfoim", primary: true }]
    },
    {
      id: "p4",
      image: "images/p4.webp",
      name: "Australian Sole Trader BAS, GST & EOFY Tax Pack",
      edition: "AU",
      regionLabel: "AU",
      section: "Finance & Tax",
      sections: ["finance"],
      tier: "PRO",
      price: "AU$39 Std / AU$59 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "G1/1A/1B BAS prep set out to follow ATO BAS labels, 1/11th GST extraction, cash vs accrual toggle, cents-per-km/WFH deductions, and Pro PAYG & super planner.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Payhip", url: "https://payhip.com/b/Goup9" },
        { label: "Buy on Gumroad", url: "https://clearlineopshq.gumroad.com/l/vnaony", primary: true },
        { label: "Buy Standard on Gumroad", url: "https://clearlineopshq.gumroad.com/l/vnaony?variant=Standard" },
        { label: "Buy Pro on Gumroad", url: "https://clearlineopshq.gumroad.com/l/vnaony?variant=Pro" }
      ]
    },
    {
      id: "p6",
      image: "images/p6.webp",
      name: "AU Investment Property & Airbnb Tax Pack (Australian Edition)",
      edition: "AU",
      regionLabel: "AU",
      section: "Finance & Tax",
      sections: ["finance", "property"],
      tier: "PRO",
      price: "AU$39 Std / AU$59 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "Rental income, interest, Div 43 capital works, mixed-loan redraw, and myTax-aligned summary notes with updated 1 July 2027 negative-gearing reform framing.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Payhip", url: "https://payhip.com/b/aKxkf" },
        { label: "Buy on Gumroad", url: "https://clearlineopshq.gumroad.com/l/ftjzhf", primary: true },
        { label: "Buy Standard on Gumroad", url: "https://clearlineopshq.gumroad.com/l/ftjzhf?variant=Standard" },
        { label: "Buy Pro on Gumroad", url: "https://clearlineopshq.gumroad.com/l/ftjzhf?variant=Pro" },
        { label: "Etsy", url: "https://www.etsy.com/listing/4644063592/au-investment-property-airbnb-tax-pack" }
      ]
    },
    {
      id: "p8",
      image: "images/p8.webp",
      name: "US Schedule C + 1099-NEC / 1099-K Tax Pack",
      edition: "US",
      regionLabel: "US",
      section: "Finance & Tax",
      sections: ["finance"],
      tier: "PRO",
      price: "US$25 Std / US$39 Pro",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Line-by-line Schedule C prep, Line 2 returns/chargebacks, 2026 split mileage rates, home office, 1099-NEC/1099-K reconciliation, and quarterly tax estimates.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/x2AqK", primary: true }]
    },
    {
      id: "p9",
      image: "images/p9.webp",
      name: "UK MTD Income Tax Prep Pack",
      edition: "OTHER",
      regionLabel: "UK",
      section: "Finance & Tax",
      sections: ["finance", "property"],
      tier: "PRO",
      price: "US$29 Std / US$45 Pro",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Quarterly digital recordkeeping companion for SA105 landlords and SA103F sole traders preparing for UK Making Tax Digital. Prep only — does not submit to HMRC.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/FwBJY", primary: true }]
    },
    {
      id: "p10",
      image: "images/p10.webp",
      name: "AU Payday Super Tracker",
      edition: "AU",
      regionLabel: "AU",
      section: "Finance & Tax",
      sections: ["finance"],
      tier: "PRO",
      price: "US$19 Std / US$29 Pro",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Tracks qualifying earnings, SG due per pay run, fund receipts, and outstanding superannuation reconciliation across employees and pay runs.",
      meta: "Excel workbooks · 0 formula errors",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/Uv1HO", primary: true }]
    },
    {
      id: "us-nexus",
      image: "images/us-nexus.svg",
      name: "US Multi-State Sales Tax Nexus Tracker",
      edition: "US",
      regionLabel: "US",
      section: "Finance & Tax",
      sections: ["finance"],
      tier: "PRO",
      price: "US$35",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Monitors state-by-state economic nexus thresholds and transaction counts with clean Excel formulas.",
      meta: "Excel workbook · 160 formulas, 0 errors",
      links: []
    },
    {
      id: "t37",
      image: "images/t37.svg",
      name: "Etsy Seller Tax + Fees Profit Pack",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Finance & Tax",
      sections: ["finance", "business"],
      tier: "FREE_PRO",
      price: "US$19",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Reconciles Etsy gross sales, refunds, platform fees, and payout margin with monthly CSV paste and tax summary.",
      meta: "Free HTML Calculator Live + Pro Pack Coming soon",
      links: [
        { label: "Launch Free Calculator ($0)", url: "calculators/etsy-seller-calculator.html", primary: true },
        { label: "Pro Pack Waitlist", url: "mailto:support@clearlineops.app?subject=Waitlist%20-%20Etsy%20Seller%20Tax%20%2B%20Fees%20Profit%20Pack&body=Please%20let%20me%20know%20when%20Etsy%20Seller%20Tax%20%2B%20Fees%20Profit%20Pack%20launches.", primary: false }
      ]
    },
    {
      // HIDDEN (Clearline Row 16): restore only after Muse fixes and live checkout URL is confirmed
      id: "t23",
      hidden: true,
      image: "images/t23.svg",
      name: "Canada Sole-Trader GST/HST + Landlord Pack",
      edition: "OTHER",
      regionLabel: "CA",
      section: "Finance & Tax",
      sections: ["finance", "property"],
      tier: "FREE_PRO",
      price: "US$39",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "CRA Form T2125/T776 lines, provincial GST/HST + QST support, 50% meals Line 8523, exempt residential rent, $30k threshold meter, and CSV import.",
      meta: "Free HTML calc + Pro HTML + 7-tab / 11-tab Excel",
      links: []
    },
    {
      id: "d2",
      image: "images/d2.svg",
      name: "SaaS Subscription Creep & Renewal Audit Command Center",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Finance & Tax",
      sections: ["finance", "business"],
      tier: "PRO",
      price: "US$19",
      status: "Coming soon",
      featured: false,
      diamond: true,
      summary: "Spots idle seats, annualised software spend, action savings, and upcoming renewals inside 30/90 days with USD/AUD toggle.",
      meta: "Offline HTML + 7-tab Excel · Budgeting tool only",
      links: []
    },

    /* === TRADES === */
    {
      id: "p2",
      image: "images/p2.webp",
      name: "Trade Contractor Estimate, Job Costing & Invoice System",
      edition: "US",
      regionLabel: "US",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "US$29 Std / US$45 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "Single cost-code spine for HVAC, electrical, and plumbing contractors covering estimates, signed change orders, committed POs, margin fade, and progress billing (Pro).",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Buy on Gumroad", url: "https://clearlineopshq.gumroad.com/l/kdtxm", primary: true },
        { label: "Etsy", url: "https://www.etsy.com/au/listing/4643761546/trade-contractor-estimate-job-costing", primary: false }]
    },
    {
      id: "p5",
      image: "images/p5.webp",
      name: "Australian Tradie Quote, Job Costing & Progress Claim System",
      edition: "AU",
      regionLabel: "AU",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "AU$39 Std / AU$59 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "AUD + 10% GST quoting, burdened labour rates, signed variation controls, ABN tax invoices, and Pro progress claims with retention tracking.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Payhip", url: "https://payhip.com/b/pLaEH" },
        { label: "Buy on Gumroad", url: "https://clearlineopshq.gumroad.com/l/uxtcdk", primary: true },
        { label: "Buy Standard on Gumroad", url: "https://clearlineopshq.gumroad.com/l/uxtcdk?variant=Standard" },
        { label: "Buy Pro on Gumroad", url: "https://clearlineopshq.gumroad.com/l/uxtcdk?variant=Pro" }
      ]
    },
    {
      id: "p3",
      image: "images/p3.webp",
      name: "Owner-Operator Trucking IFTA + CPM & Load Profit System",
      edition: "US",
      regionLabel: "US",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "US$29 Std / US$45 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "Break-even cost per mile, load profitability, quarterly IFTA fuel-tax prep with KY/VA surcharges, IRS Schedule C summary, and up to 5-truck settlements (Pro).",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/6raDt", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/qzqlo" },
        { label: "Etsy Std", url: "https://www.etsy.com/au/listing/4643925065" },
        { label: "Etsy Pro", url: "https://www.etsy.com/au/listing/4643925737" }]
    },
    {
      id: "t10",
      image: "images/t10.webp",
      name: "Cleaning & Lawn Business Quote / Route / Profit Pack",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "US$29",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "sq ft / m² quoting, recurring route logs, service rate cards, printable quotes, and job profit dashboards.",
      meta: "Free Calc + Pro HTML + Excel Blank/Demo",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/aFrG8", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/lmptuq" }]
    },
    {
      id: "t31",
      image: "images/t31.svg",
      name: "AU Electrician Test-and-Tag Compliance Register",
      edition: "AU",
      regionLabel: "AU",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "US$24",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "AS/NZS 3760:2022 & RGBY tag guide, asset retest intervals, printable PDF register, and 7-tab Excel workbook.",
      meta: "Offline HTML + 7-tab Excel · Register only",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/iRoen", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/mwgkf" }]
    },
    {
      id: "t26",
      image: "images/t26.svg",
      name: "AU Solar + Battery Payback Premium Report",
      edition: "AU",
      regionLabel: "AU",
      section: "Trades",
      sections: ["trades", "property"],
      tier: "PRO",
      price: "US$19",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "3-quote side-by-side comparison, 8 AU state/network presets, 25-year cashflow & break-even charts, and printable report.",
      meta: "Offline HTML + 6-tab Excel · Planning estimate only",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/8e2IU", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/sktttt" }]
    },
    {
      id: "t32",
      image: "images/t32.webp",
      name: "HVAC Maintenance-Contract Tracker",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "US$29",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Recurring PM agreements, ARR/MRR dashboard, 8-point checklist, asset logs, and printable service reports.",
      meta: "Free Price Calc + Pro HTML + Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/gT1YK", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/mmocjx" }]
    },
    {
      id: "d4",
      image: "images/d4.svg",
      name: "AU Caravan Weight, GVM, GCM & Tow Ball Calculator Pack",
      edition: "AU",
      regionLabel: "AU",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "AU$19",
      status: "Coming soon",
      featured: false,
      diamond: true,
      summary: "Metric kg/L payload, GVM, GCM, axle load, and tow-ball mass planner. Verify weights at a certified weighbridge.",
      meta: "Offline HTML + 7-tab Excel · AUD / metric",
      links: []
    },
    {
      id: "t34",
      image: "images/t34.svg",
      name: "AU Courier / Owner-Driver Profit Pack",
      edition: "AU",
      regionLabel: "AU",
      section: "Trades",
      sections: ["trades"],
      tier: "PRO",
      price: "US$24",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Run profitability, fuel/maintenance cost tracking, and FY26–27 owner-driver tax record summaries.",
      meta: "Offline HTML + 8-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/ctKe8", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/axxwib" }]
    },
    {
      id: "t18",
      image: "images/t18.webp",
      name: "FIFO / DIDO Roster, Travel & Tax Record Pack (AU)",
      edition: "AU",
      regionLabel: "AU",
      section: "Trades",
      sections: ["trades", "finance"],
      tier: "PRO",
      price: "US$19",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "365-day FY26–27 swing calendar, payslip variance checker, ticket expiry log, and ATO work-expense records using fictional demo data only.",
      meta: "Free Roster Calc + Pro HTML + 7-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/REZYw", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/xcoqw" }]
    },

    /* === NDIS === */
    {
      id: "p7",
      image: "images/p7.webp",
      name: "AU NDIS Independent Support Worker Invoicing & Budget Tracker",
      edition: "AU",
      regionLabel: "AU",
      section: "NDIS",
      sections: ["ndis"],
      tier: "PRO",
      price: "AU$29 Std / AU$49 Pro",
      status: "Live",
      featured: true,
      diamond: false,
      summary: "Shift logging, GST-free invoice generator, participant budget tracking, 7-calendar-day cancellation handling, and travel claim records.",
      meta: "8-tab Standard / 9-tab Pro · Excel + Google Sheets",
      links: [{ label: "Payhip", url: "https://payhip.com/b/oqBVP" },
        { label: "Buy on Gumroad", url: "https://clearlineopshq.gumroad.com/l/uvzyuw", primary: true },
        { label: "Buy Standard on Gumroad", url: "https://clearlineopshq.gumroad.com/l/uvzyuw?variant=Standard" },
        { label: "Buy Pro on Gumroad", url: "https://clearlineopshq.gumroad.com/l/uvzyuw?variant=Pro" },
        { label: "Etsy", url: "https://www.etsy.com/listing/4644066246" }
      ]
    },
    {
      id: "ndis-notion",
      image: "images/ndis-notion.svg",
      name: "NDIS Support Worker Hub (Notion Template)",
      edition: "AU",
      regionLabel: "AU",
      section: "NDIS",
      sections: ["ndis"],
      tier: "PRO",
      price: "AU$49 Std / AU$69 Pro",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Structured Notion workspace for shifts, invoices, participant notes, and compliance reminders.",
      meta: "Notion databases & formulas · Admin tool only",
      links: []
    },
    {
      id: "ndis-audit",
      image: "images/ndis-audit.webp",
      name: "NDIS Registration & Audit Prep Pack",
      edition: "AU",
      regionLabel: "AU",
      section: "NDIS",
      sections: ["ndis"],
      tier: "PRO",
      price: "AU$49 Std / AU$79 Pro",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Self-audit checklist and policy register for providers preparing for registration or renewal. Operations & prep tool only — not legal or audit sign-off.",
      meta: "Standard + Pro Excel workbooks · 0 formula errors",
      links: []
    },
    {
      id: "t6",
      image: "images/t6.svg",
      name: "AU Allied Health Clinic KPI + NDIS Billing Pack",
      edition: "AU",
      regionLabel: "AU",
      section: "NDIS",
      sections: ["ndis", "health"],
      tier: "PRO",
      price: "US$49",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Clinician utilisation KPIs, NDIS/Private/Medicare billing, plan budget monitor, and printable weekly snapshot.",
      meta: "Offline HTML + 7-tab Excel · Operations only",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/ZCBt9", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/exglid" }]
    },

    /* === PROPERTY === */
    {
      id: "prop-dossiers",
      image: "images/prop-dossiers.svg",
      name: "AU Short-Stay Council Compliance Dossiers (QLD / NSW / VIC)",
      edition: "AU",
      regionLabel: "AU",
      section: "Property",
      sections: ["property"],
      tier: "PRO",
      price: "AU$29 Std / AU$49 Pro",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Council rule checklists and registration trackers for Australian short-stay hosts. Verify local planning rules directly with your council.",
      meta: "Standard + Pro Excel workbooks · 0 formula errors",
      links: []
    },
    {
      // HIDDEN (Clearline Row 16/18): deferred — kept in source so it can be restored
      id: "strata-agm",
      hidden: true,
      image: "images/strata-agm.svg",
      name: "Strata / HOA AGM Red-Flag Summariser",
      edition: "BOTH",
      regionLabel: "AU & US",
      section: "Property",
      sections: ["property"],
      tier: "PRO",
      price: "US$15",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Client-side helper scanning AGM packs across 8 risk categories to flag levies, defects, and special resolutions for your own review.",
      meta: "Offline HTML prototype · Not legal advice",
      links: []
    },
    {
      id: "t19",
      image: "images/t19.svg",
      name: "Airbnb Co-Host Client Reporting Pack",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Property",
      sections: ["property", "finance"],
      tier: "PRO",
      price: "US$29",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Automated owner statements, commission splits, cleaning pass-throughs, and client reporting checksums.",
      meta: "Offline HTML + 8-tab Excel + Quick-Start PDF",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/uXPoC", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/kdziat" }]
    },
    {
      id: "t22",
      image: "images/t22.svg",
      name: "NZ Landlord Tax Pack",
      edition: "OTHER",
      regionLabel: "NZ",
      section: "Property",
      sections: ["property", "finance"],
      tier: "PRO",
      price: "US$29",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Rental income, deductible expenses, and accountant-ready summary workbook for New Zealand landlords.",
      meta: "Offline HTML + 7-tab Excel + Quick-Start PDF",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/lcFyG", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/gjrig" }]
    },

    /* === FAMILY & ESTATE === */
    {
      id: "d1",
      image: "images/d1.svg",
      name: "Estate & Executor Settlement Organizer",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Family & Estate",
      sections: ["family"],
      tier: "PRO",
      price: "US$19",
      status: "Coming soon",
      featured: false,
      diamond: true,
      summary: "Document vault, death-certificate counter, estate time & expense log, Last-4-only privacy prompts, and printable Family Summary PDF.",
      meta: "Offline HTML + 8-tab Excel · Record-keeping only",
      links: []
    },
    {
      id: "d3",
      image: "images/d3.svg",
      name: "Aging-Parent Caregiver & Family Handover Binder",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Family & Estate",
      sections: ["family"],
      tier: "PRO",
      price: "US$15",
      status: "Coming soon",
      featured: false,
      diamond: true,
      summary: "Organises family care contacts, appointments, key documents, and a 1-page printable Emergency Grab Sheet with CSV/JSON backup.",
      meta: "Offline HTML + 8-tab Excel · USD/AUD toggle",
      links: []
    },
    {
      id: "d5",
      image: "images/d5.svg",
      name: "Divorce & Separation Asset/Debt Organiser",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Family & Estate",
      sections: ["family"],
      tier: "PRO",
      price: "US$19",
      status: "Coming soon",
      featured: false,
      diamond: true,
      summary: "AU/US toggle (Family Law Property Pool / Superannuation vs Marital Estate / 401(k)/IRA), Last-4 prompts, and printable Lawyer/Mediator Prep PDF.",
      meta: "Offline HTML + 8-tab Excel · Organising tool only",
      links: []
    },

    /* === BUSINESS & AI === */
    {
      id: "t56",
      image: "images/t56.svg",
      name: "AI Prompt + Workflow Packs by Profession",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "PRO",
      price: "US$19",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "66 structured prompts and 10 repeatable workflows across 6 professions with ROI and workflow tracker.",
      meta: "Offline HTML Vault + 6-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/drCGk", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/tixmye" }]
    },
    {
      id: "t9",
      image: "images/t9.webp",
      name: "Restaurant & Cafe Food-Cost + Labour % Dashboard",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "PRO",
      price: "US$29",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Dish costing, menu engineering, waste log, prime-cost tracking, and printable manager summary PDF.",
      meta: "Free Dish Calc + Pro HTML + 11-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/2Zfv3", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/pveun" }]
    },
    {
      id: "t39",
      image: "images/t39.webp",
      name: "eBay Reseller Inventory + Tax Pack",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "PRO",
      price: "US$19",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "COGS, inventory ageing, marketplace fee reconciliation, CSV import, and annual profit summaries.",
      meta: "Free Profit Calc + Pro HTML + 11-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/uS7Bj", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/wsnqua" }]
    },
    {
      id: "t55",
      image: "images/t55.webp",
      name: "Small-Business SOP Library (25 Interactive + 22 Templates)",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "PRO",
      price: "US$49",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "25 interactive SOPs, handbook engine, 22 editable Word/PDF templates, and hiring/onboarding/training tracker.",
      meta: "Free Gap Checker + Pro HTML + DOCX/PDF + Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/FOVd3", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/ovxjl" }]
    },
    {
      id: "t57",
      image: "images/t57.webp",
      name: "Wedding Vendor Workflow Pack",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "PRO",
      price: "US$29",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Enquiry pipeline, 6 vendor role views, venue contacts, and printable wedding-day run-sheet PDF.",
      meta: "Free Timeline Builder + Pro HTML + 11-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/XxJ6T", primary: true },
        { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/vypynd" }]
    },
    {
      id: "diary",
      image: "images/diary.svg",
      name: "Free Daily Work Diary & Day Logger",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "FREE",
      price: "Free",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "100% offline daily work log with structured interaction/event cards, 7-day sample, and Save & Email backup.",
      meta: "Standalone HTML · Instant use",
      links: [
        { label: "Launch Free Tool", url: "tools/daily-work-diary.html", primary: true }
      ]
    },
    {
      id: "receipt-sorter",
      image: "images/receipt-sorter.svg",
      name: "Gmail Receipt Sorter Script",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business", "finance"],
      tier: "PRO",
      price: "US$19",
      status: "Coming soon",
      featured: false,
      diamond: false,
      summary: "Google Apps Script automation helper to tag and organise receipt emails inside your own Google Workspace account.",
      meta: "Apps Script (.gs) · Runs in your account",
      links: []
    },
    {
      id: "t41",
      image: "images/t41.svg",
      name: "Maker Pricing Pack (3D Print / Laser / Craft)",
      edition: "BOTH",
      regionLabel: "US & AU",
      section: "Business & AI",
      sections: ["business"],
      tier: "PRO",
      price: "US$19",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Material, machine time, waste factor, marketplace fees, and true profit margin pricing engine for makers.",
      meta: "Offline HTML + 7-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/Bkye7", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/owzmz" }]
    },
    {
      id: "t17",
      image: "images/t17.svg",
      name: "AU Nurse & Aged-Care Shift Income + Deductions Tracker",
      edition: "AU",
      regionLabel: "AU",
      section: "Health",
      sections: ["health", "finance"],
      tier: "PRO",
      price: "US$19",
      status: "Live",
      featured: false,
      diamond: false,
      summary: "Tracks penalty rates, allowances, roster shifts, and FY26–27 work-related deduction records.",
      meta: "Offline HTML + 7-tab Excel",
      links: [{ label: "Buy on Payhip", url: "https://payhip.com/b/635F4", primary: true }, { label: "Gumroad", url: "https://clearlineopshq.gumroad.com/l/fanhht" }]
    }
  ];

  window.CLEARLINE_PRODUCTS = PRODUCTS;

  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById("themeToggle");
    var key = "clo_theme";

    function apply(theme) {
      root.setAttribute("data-theme", theme);
      if (btn) btn.textContent = theme === "dark" ? "☀ Light" : "☾ Dark";
    }

    var saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    if (saved === "dark" || saved === "light") {
      apply(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      apply("dark");
    } else {
      apply("light");
    }

    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
        try { localStorage.setItem(key, next); } catch (e) {}
      });
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCard(p) {
    var tierBadge = p.tier === "FREE"
      ? '<span class="badge badge-free">Free</span>'
      : (p.tier === "FREE_PRO" ? '<span class="badge badge-emerald">Free + Pro</span>' : '<span class="badge badge-emerald">Pro Pack</span>');
    var holdBadge = (p.status || "") === "Coming soon"
      ? '<span class="badge badge-amber">Coming soon</span>'
      : "";
    var actions = p.links.map(function (l) {
      var cls = l.primary ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
      return '<a class="' + cls + '" href="' + esc(l.url) + '" rel="noopener noreferrer">' + esc(l.label) + '</a>';
    }).join("");
    if ((p.status || "") === "Coming soon" && !actions) {
      var wlHref = "mailto:support@clearlineops.app?subject=" + encodeURIComponent("Waitlist - " + p.name) + "&body=" + encodeURIComponent("Please let me know when " + p.name + " launches.");
      actions = '<a class="btn btn-outline btn-sm" href="' + esc(wlHref) + '">Join Waitlist</a>';
    }

    var idx = typeof arguments[1] === "number" ? arguments[1] : 99;
    var loadAttr = idx < 6 ? 'loading="eager"' : 'loading="lazy"';
    var prioAttr = idx < 3 ? ' fetchpriority="high"' : '';
    var thumb = p.image
      ? '<div class="card-thumb-wrap"><img class="card-thumb" src="' + esc(p.image) + '" alt="' + esc(p.name) + ' preview" width="600" height="480" ' + loadAttr + prioAttr + ' decoding="async"></div>'
      : '';

    return (
      '<article class="card">' +
        thumb +
        '<div class="card-top">' +
          '<span class="badge badge-navy">' + esc(p.regionLabel) + '</span>' +
          '<div style="display:flex;gap:4px;flex-wrap:wrap;">' + holdBadge + tierBadge + '</div>' +
        '</div>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.summary) + '</p>' +
        '<div class="card-meta">' + esc(p.section) + ' &middot; ' + esc(p.meta) + '</div>' +
        '<div class="price">' + esc(p.price) + '</div>' +
        (((p.edition === 'BOTH' || (p.edition === 'AU' && p.price.indexOf('US$') === 0)) && p.tier !== 'FREE') ? '<div class="card-meta" style="font-size:0.74rem;margin-top:-2px;">Billed in USD · AU converted automatically at checkout</div>' : '') +
        '<div class="card-actions">' + actions + '</div>' +
      '</article>'
    );
  }

  function matchesEdition(p, ed) {
    if (ed === "ALL") return true;
    if (ed === "US") return p.edition === "US" || p.edition === "BOTH";
    if (ed === "AU") return p.edition === "AU" || p.edition === "BOTH";
    if (ed === "OTHER") return p.edition === "OTHER";
    return true;
  }

  function initHomeGrids() {
    var featGrid = document.getElementById("featuredGrid");
    if (!featGrid) return;
    var pills = document.querySelectorAll("[data-home-edition]");
    var activeEdition = "ALL";

    function draw() {
      var feats = PRODUCTS.filter(function (p) {
        return !p.hidden && p.featured && p.id !== "health" && matchesEdition(p, activeEdition);
      });
      featGrid.innerHTML = feats.map(function (p, i) { return renderCard(p, i); }).join("");
    }

    pills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        pills.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeEdition = btn.getAttribute("data-home-edition");
        draw();
      });
    });
    if (!featGrid.children.length) draw();
  }

  function initSectionGrid() {
    var grid = document.getElementById("sectionGrid");
    if (!grid) return;
    var secKey = grid.getAttribute("data-section-key");
    var countEl = document.getElementById("sectionCount");
    var pills = document.querySelectorAll("[data-sec-edition]");
    var activeEdition = "ALL";

    function draw() {
      var list = PRODUCTS.filter(function (p) {
        return !p.hidden && p.sections.indexOf(secKey) !== -1 && matchesEdition(p, activeEdition);
      });
      if (countEl) {
        countEl.textContent = "Showing " + list.length + " item" + (list.length === 1 ? "" : "s") + " in this section";
      }
      grid.innerHTML = list.length
        ? list.map(function (p, i) { return renderCard(p, i); }).join("")
        : '<div class="card"><p>No items match that edition filter here. Switch back to All to see every tool in this section.</p></div>';
    }

    pills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        pills.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeEdition = btn.getAttribute("data-sec-edition");
        draw();
      });
    });
    if (!grid.children.length) draw();
  }

  function initCatalog() {
    var grid = document.getElementById("catalogGrid");
    if (!grid) return;
    var countEl = document.getElementById("catalogCount");
    var searchEl = document.getElementById("catalogSearch");
    var secEl = document.getElementById("catalogSection");
    var tierEl = document.getElementById("catalogTier");
    var edPills = document.querySelectorAll("[data-edition]");
    var activeEdition = "ALL";

    var params = new URLSearchParams(window.location.search);
    var hasInitialFilter = false;
    if (params.get("section") && secEl) {
      secEl.value = params.get("section");
      if (secEl.value !== "ALL") hasInitialFilter = true;
    }
    if (params.get("edition")) {
      activeEdition = params.get("edition").toUpperCase();
      if (activeEdition !== "ALL") hasInitialFilter = true;
      edPills.forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-edition") === activeEdition);
      });
    }

    function draw() {
      var q = searchEl ? searchEl.value.trim().toLowerCase() : "";
      var sec = secEl ? secEl.value : "ALL";
      var tier = tierEl ? tierEl.value : "ALL";

      var visibleProducts = PRODUCTS.filter(function (p) { return !p.hidden; });
      var list = visibleProducts.filter(function (p) {
        if (!matchesEdition(p, activeEdition)) return false;
        if (sec !== "ALL" && p.sections.indexOf(sec) === -1) return false;
        if (tier === "FREE" && p.tier === "PRO") return false;
        if (tier === "PRO" && p.tier === "FREE") return false;
        if (q) {
          var hay = (p.name + " " + p.summary + " " + p.section + " " + p.regionLabel + " " + p.meta).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = "Showing " + list.length + " of " + visibleProducts.length + " templates, packs & tools";
      }
      grid.innerHTML = list.length
        ? list.map(function (p, i) { return renderCard(p, i); }).join("")
        : '<div class="card"><p>No templates match that filter. Try clearing your search or switching edition to All.</p></div>';
    }

    edPills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        edPills.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeEdition = btn.getAttribute("data-edition");
        draw();
      });
    });

    if (searchEl) searchEl.addEventListener("input", draw);
    if (secEl) secEl.addEventListener("change", draw);
    if (tierEl) tierEl.addEventListener("change", draw);
    if (hasInitialFilter || !grid.children.length) draw();
  }


  function initHeroPreview() {
    var root = document.getElementById("heroPreview");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-preview-tab]");
    var panels = root.querySelectorAll("[data-preview-panel]");

    function select(key) {
      tabs.forEach(function (t) {
        var active = t.getAttribute("data-preview-tab") === key;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
      panels.forEach(function (p) {
        var active = p.getAttribute("data-preview-panel") === key;
        p.classList.toggle("active", active);
        p.hidden = !active;
      });
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        select(tab.getAttribute("data-preview-tab"));
      });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          select(tabs[next].getAttribute("data-preview-tab"));
        }
      });
    });
  }

  function initYoutubeFacades() {
    document.querySelectorAll(".yt-facade[data-yt-id]").forEach(function (el) {
      var btn = el.querySelector(".yt-play-btn");
      function loadVideo() {
        if (el.classList.contains("is-loaded")) return;
        var id = el.getAttribute("data-yt-id");
        var title = el.getAttribute("data-yt-title") || "Clearline Ops Short";
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&modestbranding=1";
        iframe.title = title;
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        el.innerHTML = "";
        el.appendChild(iframe);
        el.classList.add("is-loaded");
      }
      el.addEventListener("click", loadVideo);
      if (btn) {
        btn.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            loadVideo();
          }
        });
      }
    });
  }

  function initAppsSync() {
    if (!document.querySelector("[data-app-version],[data-app-link]") || !window.fetch) return;
    fetch("/apps.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.apps)) return;
        data.apps.forEach(function (app) {
          if (!app.package) return;
          document.querySelectorAll('[data-app-version="' + app.package + '"]').forEach(function (el) {
            if (app.version) el.textContent = app.version;
          });
          document.querySelectorAll('[data-app-stage="' + app.package + '"]').forEach(function (el) {
            if (app.stage) el.textContent = app.stage;
          });
          document.querySelectorAll('[data-app-price="' + app.package + '"]').forEach(function (el) {
            if (app.price) el.textContent = app.price;
          });
          document.querySelectorAll('[data-app-link="' + app.package + '"]').forEach(function (el) {
            var url = app.activeUrl || app.testingUrl;
            if (url) el.setAttribute("href", url);
          });
        });
      })
      .catch(function () {});
  }

  function initLaunchVideoTabs() {
    var root = document.getElementById("launchVideoPlayer");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-cut-id]");
    var stage = document.getElementById("launchVideoFacade");
    var captionEl = document.getElementById("launchVideoCaption");
    var chipEl = document.getElementById("launchVideoChip");
    var subEl = document.getElementById("launchVideoSub");
    var ytLinkEl = document.getElementById("launchVideoYtLink");
    if (!stage || !tabs.length) return;

    function buildFacadeInner(chip, title, sub) {
      return (
        '<div class="yt-facade-inner">' +
          '<span class="yt-chip" id="launchVideoChip">' + esc(chip) + '</span>' +
          '<button class="yt-play-btn" type="button" aria-label="Play ' + esc(title) + ' launch video">' +
            '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' +
          '</button>' +
          '<span class="yt-caption" id="launchVideoCaption">' + esc(title) + '</span>' +
          '<span class="yt-sub" id="launchVideoSub">' + esc(sub) + '</span>' +
        '</div>'
      );
    }

    function selectCut(tab, autoplay) {
      var id = tab.getAttribute("data-cut-id");
      var title = tab.getAttribute("data-cut-title") || "Clearline 2027 Health App Suite";
      var chip = tab.getAttribute("data-cut-chip") || "2027 Suite Launch";
      var sub = tab.getAttribute("data-cut-sub") || "Click to play widescreen video (16:9)";
      var url = tab.getAttribute("data-cut-url") || ("https://youtu.be/" + id);

      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
        t.setAttribute("tabindex", active ? "0" : "-1");
      });

      stage.setAttribute("data-yt-id", id);
      stage.setAttribute("data-yt-title", title);
      stage.classList.remove("is-loaded");

      if (ytLinkEl) ytLinkEl.setAttribute("href", url);

      if (autoplay) {
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&modestbranding=1";
        iframe.title = title;
        iframe.loading = "lazy";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        stage.innerHTML = "";
        stage.appendChild(iframe);
        stage.classList.add("is-loaded");
      } else {
        stage.innerHTML = buildFacadeInner(chip, title, sub);
        captionEl = document.getElementById("launchVideoCaption");
        chipEl = document.getElementById("launchVideoChip");
        subEl = document.getElementById("launchVideoSub");
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        var wasLoaded = stage.classList.contains("is-loaded");
        selectCut(tab, wasLoaded);
      });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          selectCut(tabs[next], false);
        }
      });
    });
  }

  function initWaitlistJumpLinks() {
    var appSelect = document.getElementById("launchAppFocus");
    var emailInput = document.getElementById("launchEmail");
    document.querySelectorAll("[data-select-app]").forEach(function (link) {
      link.addEventListener("click", function () {
        var val = link.getAttribute("data-select-app");
        if (appSelect && val) {
          appSelect.value = val;
        }
        if (emailInput) {
          setTimeout(function () { emailInput.focus({ preventScroll: true }); }, 320);
        }
      });
    });
  }

  function initLeadForms() {
    document.querySelectorAll("form[data-cf-lead]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        if (!window.fetch || !window.FormData) return;
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        var origText = btn ? btn.textContent : "";
        var statusEl = form.querySelector(".launch-status");
        if (btn) {
          btn.disabled = true;
          btn.textContent = "Saving your spot...";
        }
        if (statusEl) {
          statusEl.className = "launch-status";
          statusEl.textContent = "";
        }
        var target = form.getAttribute("action") || "/api/lead";
        fetch(target, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString()
        })
          .then(function (res) {
            return res.json().catch(function () { return null; }).then(function (data) {
              return { ok: res.ok, status: res.status, data: data };
            });
          })
          .then(function (result) {
            if (!result.ok || !result.data || !result.data.ok) {
              throw new Error((result.data && result.data.error) || ("HTTP " + result.status));
            }
            if (statusEl) {
              statusEl.className = "launch-status is-ok";
              statusEl.textContent = result.data.message || "You're on the Clearline Apps launch list!";
            }
            form.reset();
            if (btn) {
              btn.disabled = false;
              btn.textContent = origText;
            }
          })
          .catch(function () {
            if (statusEl) {
              statusEl.className = "launch-status is-err";
              statusEl.innerHTML = 'Could not connect right now. Email <a href="mailto:support@clearlineops.app?subject=Clearline%20Apps%20Launch%20Waitlist">support@clearlineops.app</a> and we&rsquo;ll add you directly.';
            }
            if (btn) {
              btn.disabled = false;
              btn.textContent = origText;
            }
          });
      });
    });
  }

  function initFaq() {
    document.querySelectorAll(".faq-q").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.parentElement;
        var open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initHomeGrids();
    initSectionGrid();
    initCatalog();
    initFaq();
    initHeroPreview();
    initLaunchVideoTabs();
    initYoutubeFacades();
    initWaitlistJumpLinks();
    initLeadForms();
    initAppsSync();
  });
})();
