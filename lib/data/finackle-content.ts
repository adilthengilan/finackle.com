export interface FaqItem {
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How is this different from a bookkeeper?',
    answer:
      'A bookkeeper records transactions. We design and run your entire finance function: the structure, internal controls, management reporting, and compliance calendar so your numbers stay reliable and strategic as you grow.',
    defaultOpen: true,
  },
  {
    question: 'Do you work with free zone and mainland companies?',
    answer:
      'We support mainland and free zone companies across the UAE, including Dubai, Abu Dhabi, Ajman and Sharjah.',
  },
  {
    question: 'What is a Fractional CFO and when does a business need one?',
    answer:
      'A Fractional CFO provides high-level financial strategy, cash flow planning, and decision support on a flexible, part-time basis. You get executive-level guidance without the full-time executive cost. Businesses typically engage one when revenue is growing but cash feels tight, when expanding operations, or when preparing for external financing.',
  },
  {
    question: 'How does UAE Corporate Tax impact my business?',
    answer:
      'UAE Corporate Tax applies a 0% rate on taxable income up to AED 375,000 and 9% on taxable income above AED 375,000. Maintaining pristine accounting records, proper expense categorization, and clear separation between business and personal transactions is essential to accurately calculate and support your tax position.',
    link: {
      label: 'Official FTA Tax Portal',
      href: 'https://tax.gov.ae',
    },
  },
  {
    question: 'Are we required to prepare for UAE E-Invoicing?',
    answer:
      'Businesses with annual revenue of AED 50 million or more had to appoint an Accredited Service Provider by 30 October 2026 and must implement by 1 January 2027. Those below AED 50 million must appoint one by 31 March 2027 and implement by 1 July 2027.',
    link: {
      label: 'UAE Ministry of Finance E-Invoicing',
      href: 'https://mof.gov.ae/einvoicing',
    },
  },
  {
    question: 'What does the Free Finance Health Check include?',
    answer:
      'Two parts, both free. The 10-question Health Check gives you a personalised Finance Health Report straight away: your score, key risks, top priorities and a 90-day plan. If you like, we then go through it with you in a 30-minute Finance Health Review call and send a written summary. There is no obligation to continue.',
  },
  {
    question: 'Our books are behind. Can you still help?',
    answer:
      'Yes. Clean-up and backlog catch-up is often where we start. We scope out the reconciliation work transparently and agree on a timeline before any work begins.',
  },
  {
    question: 'Which accounting software do you use?',
    answer:
      'We work with leading cloud accounting platforms such as Xero, Zoho Books, Odoo, and Wafeq. We adapt to what you currently use or recommend the best fit for your size and industry.',
  },
  {
    question: 'How do you keep our financial data secure?',
    answer:
      'Access is strictly limited to your assigned senior finance team, we use view-only bank access protocols wherever possible, and your financial data is fully confidential and never shared.',
  },
  {
    question: 'How frequently are management reports and cash forecasts updated?',
    answer:
      'For growing SMEs, we recommend monthly management reporting packs and weekly 13-week rolling cash flow forecasts to ensure complete visibility and proactive decision-making.',
  },
];

export interface OwnerQuestionItem {
  num: string;
  q: string;
  title: string;
  desc: string;
  repTitle: string;
  repSub: string;
}

export const OWNER_QUESTIONS_DATA: OwnerQuestionItem[] = [
  {
    num: '01',
    q: 'Which products or services are actually profitable?',
    title: 'Profit by product, service or channel',
    desc: 'We allocate direct costs, fees and discounts to each line so you see true contribution margin, not just revenue.',
    repTitle: 'Margin by product report',
    repSub: 'Included in your monthly pack',
  },
  {
    num: '02',
    q: 'Where is margin moving, and why?',
    title: 'Month-on-month margin bridge',
    desc: 'We show exactly which costs moved margin each month, from supplier prices to delivery commissions.',
    repTitle: 'Margin bridge with commentary',
    repSub: 'Included in your monthly pack',
  },
  {
    num: '03',
    q: 'How much runway do we have?',
    title: 'Cash position and 13-week forecast',
    desc: 'Your forecast combines receivables, payables and commitments, so you see pressure weeks before it arrives.',
    repTitle: '13-week cash forecast',
    repSub: 'Included in your monthly pack',
  },
  {
    num: '04',
    q: 'Can we hire, expand or change our costs?',
    title: 'Scenario planning',
    desc: 'We model the decision against your real cash and margins and give you a clear yes, not yet, or yes if.',
    repTitle: 'Scenario model and recommendation',
    repSub: 'Included in your monthly pack',
  },
  {
    num: '05',
    q: 'Are we on top of VAT and Corporate Tax?',
    title: 'Compliance calendar',
    desc: 'We map every obligation and prepare returns ahead of each deadline, with records kept audit-ready.',
    repTitle: 'Compliance status page',
    repSub: 'Included in your monthly pack',
  },
];
