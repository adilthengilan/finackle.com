export type ServiceIconName =
  | 'book-open'
  | 'bar-chart'
  | 'briefcase'
  | 'percent'
  | 'shield-check'
  | 'credit-card'
  | 'trending-up'
  | 'layers';

export type ServiceCategoryGroup =
  | 'Core Finance & Operations'
  | 'Reporting & Strategic Advisory'
  | 'Tax & Compliance';

export interface ServiceOfferingItem {
  title: string;
  desc: string;
}

export interface ServiceSegmentItem {
  segment: string;
  desc: string;
}

export interface ServiceBenefitItem {
  title: string;
  desc: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  shortDesc: string;
  category: string;
  categoryGroup: ServiceCategoryGroup;
  iconName: ServiceIconName;
  seoTitle: string;
  seoDescription: string;
  heroHeading: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  overview: {
    whatItIs: string;
    whyBusinessesNeedIt: string;
    howFinackleProvidesIt: string;
    problemsSolved: string[];
  };
  offerings: ServiceOfferingItem[];
  targetSegments: ServiceSegmentItem[];
  processSteps: Array<{ title: string; desc: string }>;
  benefits: ServiceBenefitItem[];
  whyFinackle: Array<{ title: string; desc: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: 'accounting-bookkeeping',
    title: 'Accounting & Bookkeeping',
    shortDesc: 'Accurate records, bank reconciliations, payables, receivables and a dependable month-end close.',
    category: 'Core Operations',
    categoryGroup: 'Core Finance & Operations',
    iconName: 'book-open',
    seoTitle: 'Accounting & Bookkeeping Services in UAE | Outsourced Finance | Finackle',
    seoDescription:
      'Outsourced accounting and bookkeeping for growing UAE businesses. Bank & card reconciliations, AP/AR tracking, marketplace payouts, and a clean month-end close.',
    heroHeading: 'Accounting & Bookkeeping Built for Growing UAE Businesses',
    heroSubtitle: 'Reliable day-to-day ledgers, bank reconciliations, and a clean month-end close.',
    heroDescription:
      'Stop relying on fragmented side spreadsheets or delayed year-end catch-ups. Finackle reconciles your bank feeds, matches marketplace payouts, tracks receivables and payables, and closes your books accurately every month.',
    heroImage: '/images/hero_service_accounting_bookkeeping_1797785425476.jpg',
    heroImageAlt: 'Corporate accountant reviewing bank reconciliations and financial ledgers on a laptop in a Dubai office',
    overview: {
      whatItIs:
        'Our Accounting & Bookkeeping service manages the complete recording, classification, reconciliation, and monthly closing of your company financial transactions inside cloud accounting software.',
      whyBusinessesNeedIt:
        'When transactions pile up uncoded or bank balances remain unreconciled, business owners cannot trust their profit figures, miss supplier payments, or face stressful scrambles ahead of VAT and Corporate Tax deadlines.',
      howFinackleProvidesIt:
        'We establish a clear chart of accounts tailored to your industry, connect your bank and sales channels, perform disciplined weekly or monthly reconciliations, and enforce a documented month-end closing checklist.',
      problemsSolved: [
        'Unreconciled bank accounts, credit cards, and payment gateways',
        'Unclear accounts receivable balances and overdue customer invoices',
        'Mixed business and owner expenses distorting profitability',
        'Backlog catch-up stress ahead of VAT returns or annual tax filings',
      ],
    },
    offerings: [
      {
        title: 'Bank & Card Reconciliations',
        desc: 'Weekly or monthly matching of all UAE and multi-currency bank accounts, corporate cards, and petty cash.',
      },
      {
        title: 'Sales & Marketplace Payout Matching',
        desc: 'Accurate reconciliation of POS terminals, Shopify, Amazon, Talabat, Deliveroo, and Stripe settlement fees.',
      },
      {
        title: 'Accounts Payable & Receivable Control',
        desc: 'Structured tracking of supplier bills, due dates, customer invoicing, and aging schedules.',
      },
      {
        title: 'Tailored Chart of Accounts',
        desc: 'Clean account structure designed for your UAE business model, separating direct costs from overheads.',
      },
      {
        title: 'Audit-Ready Document Archiving',
        desc: 'Digital attachment of supplier tax invoices, contracts, and receipts directly to accounting entries.',
      },
      {
        title: 'Disciplined Month-End Close',
        desc: 'Consistent accruals, prepayments, depreciation, and balance sheet checks completed on schedule.',
      },
    ],
    targetSegments: [
      {
        segment: 'Growing UAE SMEs',
        desc: 'Companies outgrowing manual spreadsheets that need dependable monthly records without hiring full-time internal staff.',
      },
      {
        segment: 'E-Commerce & Retail Brands',
        desc: 'Multi-channel sellers managing high transaction volumes, gateway payouts, refunds, and inventory movements.',
      },
      {
        segment: 'F&B & Hospitality Operators',
        desc: 'Restaurants and cafes balancing daily POS sales, aggregator commissions, and frequent supplier deliveries.',
      },
      {
        segment: 'Free Zone & Mainland Startups',
        desc: 'Newly established UAE entities building clean, tax-compliant accounting foundations from day one.',
      },
    ],
    processSteps: [
      {
        title: '01. Records & Systems Review',
        desc: 'We inspect your existing books, bank feeds, chart of accounts, and any historical backlog.',
      },
      {
        title: '02. Cloud Feed Integration',
        desc: 'We connect banking, billing, and sales channels into a structured workflow inside Xero, Zoho Books, Wafeq, or Odoo.',
      },
      {
        title: '03. Ongoing Reconciliation Rhythm',
        desc: 'Transactions are categorized, invoices matched, and exceptions flagged proactively throughout the month.',
      },
      {
        title: '04. Month-End Close & Handover',
        desc: 'Balance sheet schedules are verified and your books are locked cleanly ready for management reporting and tax filings.',
      },
    ],
    benefits: [
      {
        title: 'Numbers You Can Trust',
        desc: 'Every figure in your ledger ties directly back to verified bank statements and valid tax invoices.',
      },
      {
        title: 'Zero Year-End Scramble',
        desc: 'Monthly discipline eliminates painful, expensive clean-up projects before tax filing or external audits.',
      },
      {
        title: 'Clearer Working Capital Control',
        desc: 'Know exactly which customers owe you money and which supplier commitments are coming due.',
      },
      {
        title: 'Compliance-Ready Documentation',
        desc: 'Properly archived tax invoices and separated personal/business items protect your VAT and Corporate Tax position.',
      },
    ],
    whyFinackle: [
      {
        title: 'Structured Finance Discipline',
        desc: 'We go beyond passive data entry to enforce balance sheet reconciliations and clean cut-off controls.',
      },
      {
        title: 'UAE Free Zone & Mainland Fluency',
        desc: 'Records are structured specifically around UAE FTA record-keeping rules, VAT rules, and Corporate Tax readiness.',
      },
      {
        title: 'Transparent Communication',
        desc: 'Clear onboarding scope, scheduled close dates, and prompt responses from a dedicated UAE finance team.',
      },
      {
        title: 'Platform Flexibility',
        desc: 'Experienced across leading cloud platforms including Xero, Zoho Books, Odoo, QuickBooks, and Wafeq.',
      },
    ],
    faqs: [
      {
        q: 'Which accounting software do you support for bookkeeping?',
        a: 'We work seamlessly with Xero, Zoho Books, Wafeq, Odoo, and QuickBooks. If you do not yet have cloud accounting software, we help select and configure the best platform for your business.',
      },
      {
        q: 'Our books are several months behind. Can Finackle clean them up?',
        a: 'Yes. Historical backlog clean-up is a common starting point. We review the missing periods upfront, agree on a clear scope and timeline, and bring your accounts fully up to date.',
      },
      {
        q: 'How do you handle bank access securely?',
        a: 'We utilize read-only bank feeds or view-only banking profiles wherever available, ensuring your team retains complete custody and payment authorization control.',
      },
      {
        q: 'How quickly do you close the books each month?',
        a: 'Once onboarding and bank feeds are live, our standard target is a clean month-end close within the first 5 to 7 working days of the following month.',
      },
    ],
  },
  {
    slug: 'financial-reporting',
    title: 'Financial Reporting',
    shortDesc: 'P&L, balance sheet, cash flow and KPIs with practical commentary you can act on.',
    category: 'Reporting & Insights',
    categoryGroup: 'Reporting & Strategic Advisory',
    iconName: 'bar-chart',
    seoTitle: 'Monthly Financial & Management Reporting UAE | Finackle',
    seoDescription:
      'Actionable monthly management reporting packs for UAE business owners: Profit & Loss, Balance Sheet, Cash Flow, margin analysis, and executive commentary.',
    heroHeading: 'Monthly Financial Reporting That Explains What Happened and Why',
    heroSubtitle: 'Move beyond raw statutory statements to clear management reporting built for owner decisions.',
    heroDescription:
      'Receiving generic spreadsheets weeks after month-end helps no one. Finackle delivers an executive monthly management pack combining P&L, Balance Sheet, Cash Flow, product margins, and clear written commentary.',
    heroImage: '/images/hero_accounting_reporting_1797779865288.jpg',
    heroImageAlt: 'Finance analyst examining a bound monthly management report and performance charts on a laptop',
    overview: {
      whatItIs:
        'Our Financial Reporting service transforms reconciled accounting data into a structured Monthly Management Pack designed specifically for founders, directors, and leadership teams.',
      whyBusinessesNeedIt:
        'Growing businesses often increase top-line sales while quietly losing margin or draining cash. Without regular management reporting, owners only spot cost creep or unprofitable segments months too late.',
      howFinackleProvidesIt:
        'Following our monthly close, we prepare profit & loss statements, balance sheet schedules, variance bridges, KPI scorecards, and concise commentary highlighting key drivers and recommended actions.',
      problemsSolved: [
        'Financial statements arriving too late to influence operational decisions',
        'Unclear gross margins across different product lines, branches, or channels',
        'Rising operating expenses hidden inside broad uncategorized ledger accounts',
        'Confusion over why reported accounting profit differs from actual bank cash',
      ],
    },
    offerings: [
      {
        title: 'Monthly P&L, Balance Sheet & Cash Flow',
        desc: 'Complete three-statement financial pack built on verified, reconciled closing balances.',
      },
      {
        title: 'Margin & Unit Economics Analysis',
        desc: 'Profitability broken down by service line, SKU, restaurant location, or sales channel.',
      },
      {
        title: 'Budget vs. Actual Variance Bridges',
        desc: 'Side-by-side comparison showing exactly which revenue lines or cost categories diverged from plan.',
      },
      {
        title: 'Department & Overhead Tracking',
        desc: 'Clear visibility into payroll ratios, marketing return, rent, software, and administrative drift.',
      },
      {
        title: 'Focused KPI Scorecard',
        desc: 'A concise executive dashboard tracking gross margin %, EBITDA, cash runway, AR days, and inventory turnover.',
      },
      {
        title: 'Executive Commentary & Walk-Through',
        desc: 'Plain-English notes summarizing risks, observations, and next steps, plus a monthly review call.',
      },
    ],
    targetSegments: [
      {
        segment: 'Multi-Branch F&B & Retail Groups',
        desc: 'Operators needing unit-by-unit food cost, labor ratio, and location margin comparisons each month.',
      },
      {
        segment: 'E-Commerce Brands',
        desc: 'Founders tracking net contribution after ad spend, marketplace commissions, shipping, and returns.',
      },
      {
        segment: 'Trading & Distribution Companies',
        desc: 'Businesses monitoring gross margin across supplier price changes, landed costs, and customer terms.',
      },
      {
        segment: 'Professional Service & Agency Leaders',
        desc: 'Partners reviewing team utilization, retainer profitability, and project margins.',
      },
    ],
    processSteps: [
      {
        title: '01. Define Key Business Drivers',
        desc: 'We align on the 6 to 10 metrics, cost centers, and margin views that actually drive your business.',
      },
      {
        title: '02. Close & Data Consolidation',
        desc: 'Books are reconciled cleanly and operational sales/inventory figures are verified.',
      },
      {
        title: '03. Variance Analysis & Pack Drafting',
        desc: 'We build the financial statements, margin bridges, and executive commentary explaining key movements.',
      },
      {
        title: '04. Monthly Management Review Call',
        desc: 'We walk through the pack together in a structured 30-minute call focused on upcoming actions.',
      },
    ],
    benefits: [
      {
        title: 'Early Risk Visibility',
        desc: 'Spot shrinking gross margins or creeping overhead expenses within days of month-end rather than at year-end.',
      },
      {
        title: 'Profitability Clarity by Segment',
        desc: 'Identify which customers, branches, or products genuinely drive net profit and which drain resources.',
      },
      {
        title: 'Faster Leadership Decisions',
        desc: 'Replace scattered spreadsheets with one trusted monthly pack everyone on the leadership team reads.',
      },
      {
        title: 'Bank & Stakeholder Readiness',
        desc: 'Consistent monthly management accounts establish immediate credibility with lenders, partners, and investors.',
      },
    ],
    whyFinackle: [
      {
        title: 'Decision-Focused Design',
        desc: 'We avoid cluttered 100-metric dashboards and focus cleanly on the figures and variances that require action.',
      },
      {
        title: 'Built on Reconciled Records',
        desc: 'Management reporting is only useful when underlying accounting entries are accurate and complete.',
      },
      {
        title: 'Industry-Tailored Views',
        desc: 'Reporting structures reflect the specific economics of F&B, e-commerce, trading, or service operations.',
      },
      {
        title: 'Consistent Monthly Cadence',
        desc: 'Delivered reliably every month with clear written narrative alongside the numbers.',
      },
    ],
    faqs: [
      {
        q: 'What reports are included in a standard Finackle monthly management pack?',
        a: 'A standard pack includes an Executive Summary with key observations, Profit & Loss statement (month and YTD), Balance Sheet, Cash Flow summary, Budget vs. Actual variance table, and tailored KPIs.',
      },
      {
        q: 'How is management reporting different from statutory accounting?',
        a: 'Statutory statements are produced primarily for annual compliance and tax filing. Management reports are produced monthly, formatted around operational segments, margins, and forward-looking decisions.',
      },
      {
        q: 'Can you report profitability separately by branch or product category?',
        a: 'Yes. During setup we configure tracking categories or cost centers in your accounting software so revenue and direct costs map cleanly to each branch, service line, or channel.',
      },
    ],
  },
  {
    slug: 'cfo-advisory',
    title: 'CFO Advisory',
    shortDesc: 'Budgets, forecasts, pricing and margin reviews, plus senior guidance on big decisions.',
    category: 'Strategic Advisory',
    categoryGroup: 'Reporting & Strategic Advisory',
    iconName: 'briefcase',
    seoTitle: 'Fractional CFO Advisory Services in UAE | Strategic Finance | Finackle',
    seoDescription:
      'Fractional CFO support for UAE SMEs and growing enterprises. Financial strategy, annual budgeting, scenario modeling, margin optimization, and investor readiness.',
    heroHeading: 'Senior Fractional CFO Advisory Without Full-Time Executive Overhead',
    heroSubtitle: 'Strategic financial direction, scenario modeling, and margin guidance as your business scales.',
    heroDescription:
      'At a certain stage of growth, accurate historical bookkeeping is no longer enough. Finackle provides experienced Fractional CFO support to help you price profitably, test expansion plans, strengthen financial controls, and make confident strategic decisions.',
    heroImage: '/images/hero_cfo_advisory_1797779867131.jpg',
    heroImageAlt: 'Senior Fractional CFO and business owner analyzing growth projections at a modern Dubai boardroom table',
    overview: {
      whatItIs:
        'CFO Advisory gives your business direct access to senior strategic finance leadership on a flexible, part-time basis—focusing forward on cash, margins, capital allocation, and growth sustainability.',
      whyBusinessesNeedIt:
        'Growing founders constantly face major financial decisions: Can we afford new hires? Should we open a second branch? Why is cash tight while revenue grows? Traditional bookkeeping looks backward; a CFO looks ahead.',
      howFinackleProvidesIt:
        'We partner directly with owners and leadership teams to build annual budgets, test operational scenarios, tighten internal financial controls, and bring structured financial discipline to major commercial moves.',
      problemsSolved: [
        'Making major hiring, lease, or expansion commitments without cash impact modeling',
        'High revenue growth paired with unpredictable cash tightness or stagnant net profit',
        'Lack of structured annual budgets, approval controls, or pricing governance',
        'Difficulty preparing credible forecasts and financial packs for banks or investors',
      ],
    },
    offerings: [
      {
        title: 'Annual Budgeting & Rolling Forecasts',
        desc: 'Structured 12-month operating budgets updated continuously with rolling performance forecasts.',
      },
      {
        title: 'Expansion & Hiring Scenario Modeling',
        desc: 'Model new locations, headcount plans, or capital spend against cash runway before committing.',
      },
      {
        title: 'Pricing & Margin Architecture',
        desc: 'Deep review of unit economics, discount structures, cost-to-serve, and supplier terms.',
      },
      {
        title: 'Executive Board & Investor Packs',
        desc: 'Structured financial projections, business plans, and performance decks for lenders or stakeholders.',
      },
      {
        title: 'Internal Financial Controls Design',
        desc: 'Establish clear approval thresholds, cash controls, and risk governance as headcount grows.',
      },
      {
        title: 'Monthly Strategic Partner Calls',
        desc: 'Dedicated CFO working sessions focused on trade-offs, priorities, and commercial execution.',
      },
    ],
    targetSegments: [
      {
        segment: 'Scaling SMEs & Founders',
        desc: 'Businesses generating growing revenue that need senior financial direction before hiring a full-time CFO.',
      },
      {
        segment: 'Companies Preparing for Expansion',
        desc: 'Teams launching new Emirates locations, product lines, or regional distribution channels.',
      },
      {
        segment: 'Capital-Raising or Financing Entities',
        desc: 'Companies seeking credit facilities, trade finance, or external equity requiring lender-grade models.',
      },
      {
        segment: 'Multi-Partner Businesses',
        desc: 'Founders seeking objective, transparent financial governance and clear reporting among shareholders.',
      },
    ],
    processSteps: [
      {
        title: '01. Commercial & Financial Diagnostic',
        desc: 'We review historical margins, cash conversion cycles, current commitments, and owner objectives.',
      },
      {
        title: '02. Financial Model & Budget Build',
        desc: 'We construct a tailored driver-based budget and cash forecast reflecting how your business actually operates.',
      },
      {
        title: '03. Controls & Reporting Upgrade',
        desc: 'We refine chart-of-accounts structure, management KPIs, and approval workflows across the team.',
      },
      {
        title: '04. Ongoing Advisory Cadence',
        desc: 'Bi-weekly or monthly strategic sessions reviewing variance, testing new decisions, and guiding execution.',
      },
    ],
    benefits: [
      {
        title: 'Forward-Looking Decision Confidence',
        desc: 'Evaluate major commercial moves with clear quantitative answers: yes, not yet, or yes under specific terms.',
      },
      {
        title: 'Flexible Executive Access',
        desc: 'Gain senior financial judgment tailored to your operational complexity without full-time executive payroll.',
      },
      {
        title: 'Stronger Profitability & Margin Discipline',
        desc: 'Shift focus from chasing top-line sales to growing healthy, cash-generative contribution margins.',
      },
      {
        title: 'Seamless Alignment With Accounting',
        desc: 'CFO insights connect directly to your monthly books, reporting pack, and UAE tax strategy.',
      },
    ],
    whyFinackle: [
      {
        title: 'End-to-End Integration',
        desc: 'Because our team understands both underlying accounting operations and executive modeling, strategy stays grounded in real data.',
      },
      {
        title: 'Practical UAE SME Perspective',
        desc: 'Advice built around the realities of UAE market terms, WPS payroll obligations, and regional cost structures.',
      },
      {
        title: 'Plain-Spoken Clarity',
        desc: 'No dense academic jargon—just clear numbers, concrete risks, and actionable recommendations.',
      },
      {
        title: 'Structured Commitment',
        desc: 'Clear engagement scope and regular executive touchpoints aligned to your business rhythm.',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between an accountant and a Fractional CFO?',
        a: 'An accountant focuses primarily on accurate historical transaction recording, reconciliations, and tax compliance. A Fractional CFO looks forward—guiding cash strategy, profitability, budgeting, and commercial decision-making.',
      },
      {
        q: 'Does a Fractional CFO replace our existing bookkeeper or accounting team?',
        a: 'No. Your CFO works alongside your accounting records (or integrates with Finackle’s bookkeeping and reporting team) to turn clean historical records into strategic plans.',
      },
      {
        q: 'Can smaller or mid-sized UAE businesses benefit from CFO support?',
        a: 'Yes. Growing SMEs often benefit the most because early margin optimization, working capital discipline, and cash planning prevent costly mistakes long before a full-time CFO hire makes sense.',
      },
    ],
  },
  {
    slug: 'vat-compliance',
    title: 'VAT Compliance',
    shortDesc: 'VAT registration support, return preparation and record reviews to keep you compliant.',
    category: 'Tax & Compliance',
    categoryGroup: 'Tax & Compliance',
    iconName: 'percent',
    seoTitle: 'UAE VAT Compliance & Filing Support Services | Finackle',
    seoDescription:
      'Reliable UAE VAT compliance, registration guidance, input VAT eligibility reviews, tax invoice verification, and FTA return preparation for businesses.',
    heroHeading: 'Accurate UAE VAT Compliance Without Last-Minute Filing Stress',
    heroSubtitle: 'Protect input VAT recovery, issue compliant tax invoices, and file accurate returns on time.',
    heroDescription:
      'In the UAE, small mistakes in VAT treatment or missing supplier documentation can trigger rejected input claims and unnecessary Federal Tax Authority (FTA) penalties. Finackle keeps your VAT records reconciled, verified, and filed ahead of every deadline.',
    heroImage: '/images/hero_service_vat_compliance_1797785426059.jpg',
    heroImageAlt: 'UAE tax compliance specialist reviewing VAT invoices, FTA schedules, and 5% VAT calculations at a sunny desk',
    overview: {
      whatItIs:
        'Our VAT Compliance service ensures your sales, purchases, credit notes, imports, and exports are recorded under correct UAE VAT rules and reconciled completely before returns are submitted.',
      whyBusinessesNeedIt:
        'Recovering input VAT without valid tax invoices, misclassifying mixed or entertainment expenses, or filing figures that fail to match your accounting ledger creates significant compliance exposure during FTA reviews.',
      howFinackleProvidesIt:
        'We integrate VAT discipline directly into monthly bookkeeping, verify supplier TRN details and invoice formatting, reconcile output and input schedules to your general ledger, and prepare clear return summaries ahead of due dates.',
      problemsSolved: [
        'Claiming input VAT without complete tax invoices or valid supplier TRNs',
        'Incorrect VAT recovery on restricted items like client entertainment or personal costs',
        'Unreconciled gaps between submitted VAT returns and annual financial statements',
        'Missed FTA submission or payment deadlines resulting in administrative penalties',
      ],
    },
    offerings: [
      {
        title: 'Mandatory & Voluntary VAT Registration',
        desc: 'Assessment of taxable supply thresholds and guided submission of UAE VAT registration applications.',
      },
      {
        title: 'Monthly & Quarterly Return Preparation',
        desc: 'Comprehensive compilation of output VAT, recoverable input VAT, reverse charge entries, and credit notes.',
      },
      {
        title: 'Input Tax Eligibility Reviews',
        desc: 'Transaction-level checks separating recoverable business purchases from blocked or non-recoverable costs.',
      },
      {
        title: 'Tax Invoice & TRN Compliance Audits',
        desc: 'Verification that customer and supplier tax invoices contain all mandatory UAE FTA fields.',
      },
      {
        title: 'General Ledger Reconciliation',
        desc: 'Full tie-out confirming that VAT return boxes align cleanly with your accounting books and bank records.',
      },
      {
        title: 'FTA Query & Record Readiness',
        desc: 'Organized digital archiving of sales invoices, import customs declarations, and export proof for 5+ years.',
      },
    ],
    targetSegments: [
      {
        segment: 'Mainland & Free Zone UAE Businesses',
        desc: 'VAT-registered entities filing monthly or quarterly returns who want clean reconciliations every cycle.',
      },
      {
        segment: 'Businesses Approaching the Threshold',
        desc: 'Growing companies evaluating mandatory or voluntary VAT registration obligations.',
      },
      {
        segment: 'Import, Export & Trading Firms',
        desc: 'Entities handling customs VAT declarations, reverse charge mechanisms, and zero-rated export evidence.',
      },
      {
        segment: 'E-Commerce & High-Volume Sellers',
        desc: 'Retail and marketplace businesses managing high invoice volumes and credit note adjustments.',
      },
    ],
    processSteps: [
      {
        title: '01. Sales & Supply Mapping',
        desc: 'We verify standard-rated (5%), zero-rated, exempt, and out-of-scope revenue classifications.',
      },
      {
        title: '02. Purchase & Documentation Audit',
        desc: 'We inspect supplier tax invoices, TRNs, and expense categories for input VAT recovery eligibility.',
      },
      {
        title: '03. Ledger Tie-Out & Draft Summary',
        desc: 'We reconcile VAT control accounts to the trial balance and share the draft return well ahead of due date.',
      },
      {
        title: '04. Filing & Cash Planning Notice',
        desc: 'We support timely portal submission and feed exact VAT payable or refund figures into your cash forecast.',
      },
    ],
    benefits: [
      {
        title: 'Reduced Compliance Exposure',
        desc: 'Proper tax invoices and verified input classifications lower risk during Federal Tax Authority reviews.',
      },
      {
        title: 'Maximized Eligible Recovery',
        desc: 'Catch missing supplier documents early so eligible input VAT is documented and recovered properly.',
      },
      {
        title: 'Predictable Cash Flow Planning',
        desc: 'Know your VAT payable position early rather than facing unexpected tax outflows on the 28th.',
      },
      {
        title: 'Clean Audit Trail',
        desc: 'Every return links back seamlessly to supporting schedules, invoices, and reconciled financial statements.',
      },
    ],
    whyFinackle: [
      {
        title: 'VAT Accuracy Starts in Bookkeeping',
        desc: 'Because we inspect records continuously rather than once a quarter, errors are fixed before they compound.',
      },
      {
        title: 'Thorough Review Checklists',
        desc: 'Every return goes through structured review across sales completeness, credit notes, and reverse charge items.',
      },
      {
        title: 'Clear Calendar Management',
        desc: 'Proactive compliance reminders ensure registrations, filings, and payments happen ahead of schedule.',
      },
      {
        title: 'Integrated Tax Perspective',
        desc: 'VAT records align directly with your Corporate Tax records and monthly management accounts.',
      },
    ],
    faqs: [
      {
        q: 'When are UAE VAT returns due to the FTA?',
        a: 'Depending on your FTA-assigned tax period (typically quarterly or monthly), VAT returns and payments are generally due by the 28th day following the end of the tax period.',
      },
      {
        q: 'Can we recover VAT on business entertainment or employee expenses?',
        a: 'Under UAE VAT law, input VAT on certain expenses—such as entertainment provided to customers or personal use items—is generally blocked from recovery. We review expense classifications line by line.',
      },
      {
        q: 'How long do UAE businesses need to keep VAT records?',
        a: 'Businesses must maintain VAT books, tax invoices, credit notes, and import/export documents for at least 5 years (and longer for real estate or capital assets).',
      },
    ],
  },
  {
    slug: 'corporate-tax',
    title: 'Corporate Tax',
    shortDesc: 'Registration, computations and filing support shaped around your UAE structure.',
    category: 'Tax & Compliance',
    categoryGroup: 'Tax & Compliance',
    iconName: 'shield-check',
    seoTitle: 'UAE Corporate Tax Services for SMEs | Registration & Filing | Finackle',
    seoDescription:
      'UAE Corporate Tax compliance, taxable income computation, deductible expense verification, Free Zone assessment, and return preparation for UAE businesses.',
    heroHeading: 'UAE Corporate Tax Compliance Grounded in Strong Accounting',
    heroSubtitle: 'Navigate 0% and 9% Corporate Tax rules with clean records, accurate computations, and full readiness.',
    heroDescription:
      'UAE Corporate Tax is not just an annual filing obligation—it is a test of your ongoing financial discipline. Finackle ensures your accounting records, expense documentation, and tax computations stand up confidently to UAE requirements.',
    heroImage: '/images/hero_uae_tax_compliance_1797779866411.jpg',
    heroImageAlt: 'Executive desk with bound UAE Corporate Tax review files and digital tax calculation schedules',
    overview: {
      whatItIs:
        'Our Corporate Tax service prepares your UAE entity for federal tax compliance—from registration and chart-of-accounts readiness through annual taxable income computation and filing support.',
      whyBusinessesNeedIt:
        'Many tax issues happen not because rules are unclear, but because companies lack proper supporting invoices, mix personal and company spending, or fail to track disallowable expenses until after year-end.',
      howFinackleProvidesIt:
        'We embed Corporate Tax discipline into your ongoing accounting, review mainland vs. free zone considerations, categorize deductible vs. restricted expenses cleanly, and prepare structured annual tax computations.',
      problemsSolved: [
        'Uncertainty around UAE mainland vs. Free Zone Corporate Tax applicability',
        'Missing supporting documentation that puts legitimate expense deductions at risk',
        'Personal or shareholder transactions mixed inside operating expense accounts',
        'Misaligned accounting profit vs. taxable income adjustments at financial year-end',
      ],
    },
    offerings: [
      {
        title: 'Corporate Tax Registration Support',
        desc: 'Ensure your mainland or Free Zone company registers within FTA timelines and avoids late penalties.',
      },
      {
        title: 'Accounting Record & Ledger Readiness',
        desc: 'Structure your chart of accounts and supporting document trails to substantiate tax positions.',
      },
      {
        title: 'Taxable Income Computation',
        desc: 'Bridge accounting net profit to taxable income, identifying non-deductible items and specific adjustments.',
      },
      {
        title: 'Deductible Expense & Separation Review',
        desc: 'Audit mixed-use costs, entertainment caps, related-party transactions, and owner drawings.',
      },
      {
        title: 'Free Zone & Exemption Evaluation',
        desc: 'Structured review of qualifying income conditions, small business relief eligibility, and substance requirements.',
      },
      {
        title: 'Annual Tax Return Preparation',
        desc: 'Complete tax return schedule compilation ready for timely FTA submission ahead of your 9-month deadline.',
      },
    ],
    targetSegments: [
      {
        segment: 'UAE Mainland Companies',
        desc: 'LLCs and civil companies subject to standard 0% (up to AED 375,000) and 9% (above AED 375,000) Corporate Tax tiers.',
      },
      {
        segment: 'UAE Free Zone Entities',
        desc: 'Free zone companies evaluating qualifying income conditions, separate accounting records, and filing obligations.',
      },
      {
        segment: 'SMEs Seeking Small Business Relief Review',
        desc: 'Eligible UAE resident businesses assessing turnover thresholds and proper documentation.',
      },
      {
        segment: 'Growing Multi-Entity Groups',
        desc: 'Founders managing related-party balances, management fees, or intercompany transactions.',
      },
    ],
    processSteps: [
      {
        title: '01. Entity & Tax Profile Assessment',
        desc: 'We review your trade license, mainland/free zone status, financial year-end, and registration status.',
      },
      {
        title: '02. Documentation & Controls Hygiene',
        desc: 'We separate personal vs. business entries and establish proper documentation for deductible expenses.',
      },
      {
        title: '03. Tax Computation & Adjustment Review',
        desc: 'At year-end close, we calculate taxable income, review entertainment/interest rules, and check applicable reliefs.',
      },
      {
        title: '04. Filing Package & Future Planning',
        desc: 'We prepare the return schedules for submission and factor tax obligations into next year’s cash plan.',
      },
    ],
    benefits: [
      {
        title: 'Accurate Tax Calculation',
        desc: 'Avoid overpaying tax due to missing expense records—or under-reporting due to misunderstood adjustments.',
      },
      {
        title: 'Clear Separation of Owner & Business',
        desc: 'Clean owner current accounts and documented remuneration policies protect compliance integrity.',
      },
      {
        title: 'Audit-Ready Financial Statements',
        desc: 'Organized ledgers and supporting schedules allow confident responses to any FTA review.',
      },
      {
        title: 'Integrated Monthly Discipline',
        desc: 'Tax readiness runs smoothly all year alongside your monthly management accounts rather than in a panic.',
      },
    ],
    whyFinackle: [
      {
        title: 'Beyond Tick-Box Filing',
        desc: 'We connect tax compliance directly to clean bookkeeping, reliable management accounts, and cash planning.',
      },
      {
        title: 'Practical UAE SME Guidance',
        desc: 'Clear explanations of how rules affect your specific structure without unnecessary complexity.',
      },
      {
        title: 'Consistent Documentation Standards',
        desc: 'Every deductible expense and adjustment is supported by organized digital records.',
      },
      {
        title: 'Proactive Calendar Oversight',
        desc: 'Track registration, accounting year-end, and return deadlines cleanly ahead of schedule.',
      },
    ],
    faqs: [
      {
        q: 'What are the standard UAE Corporate Tax rates?',
        a: 'Under UAE federal Corporate Tax law, the standard rate is 0% on taxable income up to AED 375,000, and 9% on taxable income exceeding AED 375,000.',
      },
      {
        q: 'Do UAE Free Zone companies still need to register and file Corporate Tax returns?',
        a: 'Yes. Even if a Free Zone company qualifies for a 0% rate on Qualifying Income, it is generally still required to register for Corporate Tax, maintain compliant financial records, and file an annual Corporate Tax return.',
      },
      {
        q: 'Why do regular monthly accounts matter for an annual Corporate Tax return?',
        a: 'Taxable income starts from accounting profit. Waiting until year-end often means lost supplier invoices, uncategorized expenses, and forgotten transactions—creating avoidable tax friction.',
      },
    ],
  },
  {
    slug: 'payroll-wps',
    title: 'Payroll & WPS',
    shortDesc: 'Payroll processing, payslips, WPS support and end-of-service calculations.',
    category: 'Core Operations',
    categoryGroup: 'Core Finance & Operations',
    iconName: 'credit-card',
    seoTitle: 'UAE Payroll Processing & WPS Compliance Services | Finackle',
    seoDescription:
      'Accurate monthly payroll processing, Wage Protection System (WPS) SIF file preparation, employee payslips, and UAE end-of-service gratuity calculations.',
    heroHeading: 'Accurate UAE Payroll & WPS Compliance Every Single Month',
    heroSubtitle: 'Timely salary calculations, compliant WPS files, clean payslips, and gratuity tracking.',
    heroDescription:
      'Payroll errors hurt team trust and create regulatory exposure under UAE Ministry of Human Resources and Emiratisation (MOHRE) rules. Finackle handles monthly salary calculations, allowances, deductions, WPS file preparation, and end-of-service provisions.',
    heroImage: '/images/hero_service_payroll_wps_1797785425214.jpg',
    heroImageAlt: 'Finance operations specialist processing monthly employee payroll schedules and UAE WPS compliance files',
    overview: {
      whatItIs:
        'Our Payroll & WPS service manages the complete monthly payroll cycle for UAE companies—from verifying attendance, commissions, and leave balances to generating compliant WPS transfer files and employee payslips.',
      whyBusinessesNeedIt:
        'Manual payroll spreadsheets frequently introduce errors in overtime, unpaid leave, expense reimbursements, or end-of-service gratuity calculations—risking MOHRE WPS blocks or disgruntled employees.',
      howFinackleProvidesIt:
        'We establish a standardized monthly payroll calendar, verify inputs with management, generate clear salary sheets and WPS (SIF) files, issue structured payslips, and record clean payroll journals into your accounting software.',
      problemsSolved: [
        'Manual spreadsheet calculation errors in allowances, overtime, and leave deductions',
        'WPS (SIF) file formatting rejections or missed salary transfer windows',
        'Unrecorded end-of-service gratuity liabilities distorting the company balance sheet',
        'Confidential salary details mishandled in informal email threads',
      ],
    },
    offerings: [
      {
        title: 'Monthly Salary Sheet Preparation',
        desc: 'Accurate calculation of basic salary, housing/transport allowances, commissions, overtime, and deductions.',
      },
      {
        title: 'UAE WPS (SIF) File Creation',
        desc: 'Formatting and validation of Wage Protection System transfer files ready for bank or exchange upload.',
      },
      {
        title: 'Professional Employee Payslips',
        desc: 'Clear, itemized monthly payslips breaking down earnings, allowances, and net salary transfers.',
      },
      {
        title: 'Leave & Gratuity Liability Tracking',
        desc: 'Ongoing calculation of accrued annual leave and UAE Labor Law end-of-service gratuity benefits.',
      },
      {
        title: 'Final Settlement Calculations',
        desc: 'Structured offboarding computations covering notice, unused leave encashment, and statutory gratuity.',
      },
      {
        title: 'Clean Accounting Journal Posting',
        desc: 'Payroll costs, allowances, and provisions mapped accurately into your monthly P&L and balance sheet.',
      },
    ],
    targetSegments: [
      {
        segment: 'MOHRE-Registered Mainland Employers',
        desc: 'Companies subject to mandatory monthly UAE Wage Protection System (WPS) salary compliance.',
      },
      {
        segment: 'Free Zone Companies With Growing Teams',
        desc: 'Employers wanting consistent payslips, leave accruals, and clean final settlements.',
      },
      {
        segment: 'Hospitality, Retail & Service Businesses',
        desc: 'Teams managing shift allowances, tips/commissions, overtime adjustments, and regular onboarding.',
      },
      {
        segment: 'Founders Seeking Confidentiality',
        desc: 'Owners who want executive and staff payroll handled discreetly outside internal junior staff.',
      },
    ],
    processSteps: [
      {
        title: '01. Employee Master Setup',
        desc: 'We verify employment contracts, MOHRE/labor card IDs, salary splits, bank IBANs, and join dates.',
      },
      {
        title: '02. Monthly Cutoff & Input Review',
        desc: 'We collect monthly changes—new hires, commissions, overtime, or unpaid leave—ahead of cutoff.',
      },
      {
        title: '03. Draft Payroll & Owner Sign-Off',
        desc: 'You receive a clean salary register summarizing totals and changes for quick approval.',
      },
      {
        title: '04. WPS File, Payslips & Journals',
        desc: 'We deliver the WPS SIF file for payment execution, distribute payslips, and post payroll journals.',
      },
    ],
    benefits: [
      {
        title: 'Consistent On-Time Salaries',
        desc: 'Structured cutoff dates prevent last-minute delays and keep your team paid accurately every month.',
      },
      {
        title: 'Smooth MOHRE & WPS Standing',
        desc: 'Proper SIF files and compliant salary ratios reduce the risk of administrative blocks.',
      },
      {
        title: 'True Visibility on People Costs',
        desc: 'Monthly accruals for leave and gratuity ensure your financial statements reflect real employment liabilities.',
      },
      {
        title: 'Protected Confidentiality',
        desc: 'Sensitive compensation records stay restricted to your leadership and assigned Finackle specialists.',
      },
    ],
    whyFinackle: [
      {
        title: 'Connected Directly to Your Accounts',
        desc: 'Payroll does not sit in an isolated silo—every journal, accrual, and cash requirement flows into your books.',
      },
      {
        title: 'UAE Labor Law Familiarity',
        desc: 'Calculations align cleanly with current UAE employment standards for gratuity and leave.',
      },
      {
        title: 'Strict Approval Workflow',
        desc: 'Every payroll run requires clear management sign-off before files are finalized.',
      },
      {
        title: 'Reliable Monthly Rhythm',
        desc: 'Dedicated team coverage ensures payroll never stalls due to staff holidays or turnover.',
      },
    ],
    faqs: [
      {
        q: 'Is WPS mandatory for all companies in the UAE?',
        a: 'WPS is mandatory for companies registered with MOHRE on the UAE mainland and in certain free zones such as JAFZA and DMCC. Even where not mandatory, structured payroll schedules and payslips are essential HR and accounting best practices.',
      },
      {
        q: 'How is UAE end-of-service gratuity calculated?',
        a: 'End-of-service gratuity is calculated based on the employee’s last basic salary and years of continuous service under UAE Labor Law rules (21 days basic salary per year for the first 5 years, and 30 days per year thereafter, subject to statutory caps).',
      },
      {
        q: 'Do you make the bank transfers directly?',
        a: 'You retain 100% control over bank funds. We prepare the validated WPS SIF file and salary schedule, and your authorized signatory approves and releases the payment inside your bank portal.',
      },
    ],
  },
  {
    slug: 'cash-flow-budgeting',
    title: 'Cash Flow & Budgeting',
    shortDesc: 'Rolling 13-week cash flow forecasts and annual budgets that show liquidity ahead of time.',
    category: 'Reporting & Insights',
    categoryGroup: 'Reporting & Strategic Advisory',
    iconName: 'trending-up',
    seoTitle: '13-Week Cash Flow Forecasting & Budgeting UAE | Finackle',
    seoDescription:
      'Stay in control of business liquidity with rolling 13-week cash flow forecasts, working capital management, and practical budgeting for UAE SMEs.',
    heroHeading: '13-Week Cash Flow Forecasting & Working Capital Control',
    heroSubtitle: 'Profit measures performance. Cash flow visibility secures survival and confident growth.',
    heroDescription:
      'Profitable UAE businesses can still experience painful cash crunches when customer collections lag behind supplier bills, inventory purchases, payroll, and VAT payments. Finackle builds rolling 13-week cash flow forecasts so you spot cash pressure weeks before it arrives.',
    heroImage: '/images/hero_service_cash_flow_1797785425259.jpg',
    heroImageAlt: 'Financial advisor and business founder reviewing a 13-week cash flow forecast and liquidity chart',
    overview: {
      whatItIs:
        'Our Cash Flow & Budgeting service pairs short-term weekly cash forecasting (13-week rolling window) with annual operating budgets to align your sales, collections, inventory, and spending.',
      whyBusinessesNeedIt:
        'Checking today’s bank balance only shows what already happened. Expanding businesses need to know whether cash will cover next month’s payroll, rent checks, VAT payable, and stock replenishment.',
      howFinackleProvidesIt:
        'We reconcile your starting cash position, map customer collection timing based on actual payment behavior, schedule every fixed and variable outflow, and update your rolling 13-week forecast regularly.',
      problemsSolved: [
        'Surprise liquidity gaps despite showing strong monthly revenue or net profit',
        'Over-investing cash into slow-moving inventory without working capital planning',
        'Long customer receivable collection delays starving day-to-day operations',
        'Making hiring or expansion decisions based purely on today’s bank balance',
      ],
    },
    offerings: [
      {
        title: '13-Week Rolling Cash Flow Forecast',
        desc: 'Weekly projection of opening cash, expected customer receipts, scheduled outflows, and closing bank runway.',
      },
      {
        title: 'Receivables & Collections Monitoring',
        desc: 'Detailed aging analysis tracking customer payment behavior and tightening collection follow-ups.',
      },
      {
        title: 'Payables & Commitment Scheduling',
        desc: 'Clear timing map for payroll, rent cheques, supplier invoices, loan repayments, VAT, and Corporate Tax.',
      },
      {
        title: 'Inventory & Working Capital Analysis',
        desc: 'Measure how quickly stock converts into cash and establish healthy purchasing limits.',
      },
      {
        title: 'Annual Operating Budget Build',
        desc: 'Department-level revenue and expense plan built around realistic commercial capacity.',
      },
      {
        title: 'Cash Buffer & Runway Targets',
        desc: 'Define minimum cash floor thresholds and early warning triggers for financing needs.',
      },
    ],
    targetSegments: [
      {
        segment: 'Rapidly Growing SMEs',
        desc: 'Companies where expansion requires upfront inventory, staff, and marketing ahead of customer collections.',
      },
      {
        segment: 'B2B Services & Trading Firms',
        desc: 'Businesses extending 30- to 90-day credit terms while paying staff and suppliers sooner.',
      },
      {
        segment: 'E-Commerce & Retail Businesses',
        desc: 'Brands balancing upfront supplier deposits, seasonal peaks, ad spend, and marketplace settlement delays.',
      },
      {
        segment: 'Restaurants & Multi-Site Groups',
        desc: 'Operators coordinating daily cash receipts alongside weekly supplier cycles, rent cheques, and payroll.',
      },
    ],
    processSteps: [
      {
        title: '01. Actual Cash Baseline',
        desc: 'We verify live bank balances, restricted funds, undeposited cheques, and immediate commitments.',
      },
      {
        title: '02. Inflow & Outflow Mapping',
        desc: 'We analyze historical customer payment timing alongside fixed and variable cost schedules.',
      },
      {
        title: '03. 13-Week Forecast Launch',
        desc: 'We deliver a practical weekly forecast highlighting cash dips, surplus weeks, and runway metrics.',
      },
      {
        title: '04. Weekly Update & Variance Check',
        desc: 'Forecasts are updated against actual bank movements so accuracy sharpens continuously over time.',
      },
    ],
    benefits: [
      {
        title: 'Prevent Cash Surprises',
        desc: 'See potential cash tightness 6 to 12 weeks ahead while there is still time to adjust timing or collections.',
      },
      {
        title: 'Smarter Growth Timing',
        desc: 'Time new hires, equipment purchases, or stock orders around actual cash availability rather than guesswork.',
      },
      {
        title: 'Shorter Cash Conversion Cycle',
        desc: 'Spot slow-paying clients and excessive inventory tie-up early to unlock trapped working capital.',
      },
      {
        title: 'Peace of Mind for Founders',
        desc: 'Stop checking the bank balance anxiously every morning and manage from a forward-looking plan.',
      },
    ],
    whyFinackle: [
      {
        title: 'Built From Live Ledger Data',
        desc: 'Unlike static once-a-year spreadsheets, our forecasts connect directly to actual receivables, payables, and bank records.',
      },
      {
        title: 'Practical UAE Timing Awareness',
        desc: 'Accounts for regional realities including post-dated cheques, VAT quarterly dates, and WPS payroll cycles.',
      },
      {
        title: 'Actionable Recommendations',
        desc: 'Every forecast highlights specific levers—collections to chase, payments to stage, or buffers to build.',
      },
      {
        title: 'Integrated With CFO Advisory',
        desc: 'Pairs naturally with annual budgeting and long-term strategic decision modeling.',
      },
    ],
    faqs: [
      {
        q: 'Why does a 13-week forecast work better than just having an annual budget?',
        a: 'An annual budget focuses on planned monthly income and expenses across the year. A 13-week forecast tracks the exact weekly timing of actual cash entering and leaving your bank accounts—close enough to be highly accurate yet far enough ahead to prevent crises.',
      },
      {
        q: 'How often should a cash flow forecast be updated?',
        a: 'For growing UAE SMEs, we recommend updating the 13-week cash forecast weekly so customer collection delays or urgent supplier bills are reflected immediately.',
      },
      {
        q: 'Can we start even if our business currently tracks cash in Excel?',
        a: 'Yes. Many businesses begin in Excel, and we help structure the model cleanly while integrating it with your cloud accounting platform for reliable actuals.',
      },
    ],
  },
  {
    slug: 'finance-systems-controls',
    title: 'Finance Systems & Controls',
    shortDesc: 'Cloud accounting setup, automation, approval workflows and a documented close.',
    category: 'Core Operations',
    categoryGroup: 'Core Finance & Operations',
    iconName: 'layers',
    seoTitle: 'Cloud Accounting Systems, Automation & Financial Controls UAE | Finackle',
    seoDescription:
      'Implement cloud accounting software (Xero, Zoho Books, Odoo, Wafeq), approval workflows, internal cash controls, and e-invoicing readiness in the UAE.',
    heroHeading: 'Modern Cloud Finance Systems, Workflows & Internal Controls',
    heroSubtitle: 'Eliminate manual data entry, strengthen approval controls, and prepare for UAE e-invoicing.',
    heroDescription:
      'Informal spreadsheet workflows break down quickly as headcount and transaction volume grow. Finackle designs and implements clean cloud accounting stacks, automated bank and receipt feeds, invoice approval matrices, and structured financial controls.',
    heroImage: '/images/hero_finance_systems_einvoicing_1797779868752.jpg',
    heroImageAlt: 'Integrated digital finance workstation showing cloud accounting software and automated electronic invoicing workflows',
    overview: {
      whatItIs:
        'Our Finance Systems & Controls service modernizes your finance technology stack, standardizes invoice and payment approvals, and prepares your master data and workflows for UAE digital transformation and e-invoicing.',
      whyBusinessesNeedIt:
        'Relying on manual Excel invoices, duplicate entry between POS/e-commerce and accounting, or unapproved company spending exposes growing businesses to errors, fraud risk, and delayed reporting.',
      howFinackleProvidesIt:
        'We audit your current tools and bottlenecks, configure clean integrations across cloud accounting platforms, establish clear user permissions and approval thresholds, and document repeatable month-end SOPs.',
      problemsSolved: [
        'Duplicate manual data entry between invoicing, inventory, POS, and accounting software',
        'Duplicate supplier invoices, missing invoice numbers, or unapproved expenditures',
        'Disconnected spreadsheets creating version conflicts across staff members',
        'Accounting systems unprepared for structured UAE e-invoicing requirements',
      ],
    },
    offerings: [
      {
        title: 'Cloud Accounting Setup & Migration',
        desc: 'Selection, clean data migration, and configuration of Xero, Zoho Books, Wafeq, or Odoo.',
      },
      {
        title: 'E-Commerce, POS & Gateway Integrations',
        desc: 'Automated synchronization connecting Shopify, Stripe, Amazon, and hospitality POS systems cleanly.',
      },
      {
        title: 'Approval Matrices & Segregation of Duties',
        desc: 'Clear rules defining who creates invoices, who approves supplier bills, and who authorizes payments.',
      },
      {
        title: 'Digital Receipt & Expense Capture',
        desc: 'Streamlined tools for staff expense submissions, tax invoice capture, and automated OCR archiving.',
      },
      {
        title: 'Master Data Hygiene & E-Invoicing Readiness',
        desc: 'Clean customer and supplier records (TRNs, addresses, payment terms) aligned for structured e-invoicing.',
      },
      {
        title: 'Documented Month-End Close SOPs',
        desc: 'Written finance procedures and close checklists so accuracy never depends on a single individual.',
      },
    ],
    targetSegments: [
      {
        segment: 'Companies Migrating Off Excel or Legacy Tools',
        desc: 'Businesses ready to move from manual spreadsheets or outdated desktop software to cloud systems.',
      },
      {
        segment: 'Multi-Person Teams Needing Stronger Controls',
        desc: 'Growing companies where founders can no longer personally review every bill and need structured approvals.',
      },
      {
        segment: 'Omnichannel Retail & E-Commerce Operators',
        desc: 'Brands connecting multiple storefronts, payment gateways, and inventory feeds into one ledger.',
      },
      {
        segment: 'Businesses Preparing for UAE E-Invoicing',
        desc: 'Forward-looking SMEs cleaning customer/supplier master data and automating billing pipelines early.',
      },
    ],
    processSteps: [
      {
        title: '01. Tech Stack & Workflow Audit',
        desc: 'We map how sales, purchases, expenses, and approvals currently move through your business.',
      },
      {
        title: '02. Architecture & Controls Design',
        desc: 'We design a streamlined system layout with role-based permissions and clean integration rules.',
      },
      {
        title: '03. Build, Migration & Master Data Clean-Up',
        desc: 'We configure software, migrate clean opening balances, and verify customer/supplier tax records.',
      },
      {
        title: '04. SOP Documentation & Team Training',
        desc: 'We document workflows and train your finance and operational staff on consistent daily habits.',
      },
    ],
    benefits: [
      {
        title: 'Hours Saved Every Week',
        desc: 'Automated bank feeds, invoice matching, and receipt capture cut repetitive manual typing dramatically.',
      },
      {
        title: 'Stronger Financial Governance',
        desc: 'Prevent unauthorized spend, duplicate payments, and missing tax invoices before money leaves the bank.',
      },
      {
        title: 'Future-Ready Digital Infrastructure',
        desc: 'Structured systems and clean master data ensure a smooth transition as UAE e-invoicing phases roll out.',
      },
      {
        title: 'Consistent Reporting Accuracy',
        desc: 'Clean upstream data flows effortlessly into monthly management reporting and tax filings.',
      },
    ],
    whyFinackle: [
      {
        title: 'Finance-First Systems Thinking',
        desc: 'Software is only as strong as the accounting controls behind it—we design both together.',
      },
      {
        title: 'Platform-Agnostic Advice',
        desc: 'We recommend tools like Xero, Zoho Books, Wafeq, or Odoo based purely on what fits your operations best.',
      },
      {
        title: 'Pragmatic Implementation',
        desc: 'Focused on practical workflows your team will actually follow every day, not bloated enterprise complexity.',
      },
      {
        title: 'Long-Term Operational Support',
        desc: 'We stay alongside you post-implementation to run monthly closes, reporting, and ongoing compliance.',
      },
    ],
    faqs: [
      {
        q: 'How long does a cloud accounting implementation or migration typically take?',
        a: 'Most clean setups and migrations take between 2 to 4 weeks depending on the number of bank accounts, integrations, and volume of historical records.',
      },
      {
        q: 'Will Excel invoices still be enough when UAE e-invoicing rolls out?',
        a: 'No. Businesses with annual revenue of AED 50 million or more had to appoint an Accredited Service Provider by 30 October 2026 and must implement by 1 January 2027. Those below AED 50 million must appoint one by 31 March 2027 and implement by 1 July 2027. Official guidance: https://mof.gov.ae/einvoicing',
      },
      {
        q: 'Can you integrate our e-commerce store or restaurant POS directly into accounting?',
        a: 'Yes. We configure clean settlement and summary integrations for major e-commerce platforms, payment gateways, and hospitality POS systems so revenue, fees, and VAT reconcile accurately.',
      },
    ],
  },
];
