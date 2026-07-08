// Centralized site content — mirrors the ACF default values from the WordPress theme.
// Edit here to update copy across the site.

import { getMarkdownArticles } from './posts';

const articles = getMarkdownArticles();

export const home = {
  hero: {
    image: '/images/BatteryBanner.jpg',
    badge: 'Clean Energy Innovation',
    line1: 'Alternative Fuel',
    line2: 'of the Future —',
    line3: 'Aluminum Power',
    subtitle:
      "AluminAiry's non-flammable, fully-recyclable, zero-emission aluminum-air generator utilizes post-consumer aluminum as an alternative fuel source to produce sustainable, uninterrupted energy.",
    btn1: 'Explore the Technology →',
    btn2: 'Invest With Us',
  },
  stats: [
    { num: '1.3 GWh', label: 'Energy Landfilled in Aluminum Cans Annually' },
    { num: '60%', label: 'Aluminum Cans That End Up in Landfills' },
    { num: '1,500 mi', label: 'Potential EV Range Per Charge' },
    { num: '$23B', label: 'Projected Aluminum-Air Market by 2030' },
    { num: '1.2 V', label: 'Voltage Per Cell' },
    { num: '0', label: 'Carbon Emissions During Operation' },
    { num: '100%', label: 'Aluminum Byproduct Recyclability' },
    { num: '3x', label: 'Higher Energy Density vs Lithium-Ion' },
  ],
  benefitsLabel: 'A Cleaner Solution in Aluminum',
  benefitsTitle: 'Benefits of Our Technology',
  benefitsDesc:
    'Delivering reliable, clean power without the limitations of traditional batteries, diesel generators, or grid dependence.',
  benefits: [
    {
      icon: '⚡',
      title: 'Grid Independent',
      desc: 'Generate electricity entirely off-grid. No utility dependence, no fuel pipelines — just aluminum and air.',
    },
    {
      icon: '♻️',
      title: 'Fuel from Recycled Aluminum',
      desc: 'Converts post-consumer aluminum cans and manufacturing scrap into high-performance fuel. Circular by design.',
    },
    {
      icon: '🌱',
      title: 'Zero-Emission Energy',
      desc: 'Water-based electrolyte. Non-flammable. No carbon emissions. The cleanest energy generation available at scale.',
    },
    {
      icon: '💪',
      title: 'Reliable & Uninterrupted',
      desc: 'Mechanical refueling means zero downtime. Unlike solar or wind, our power works in any weather, any time.',
    },
  ],
  processLabel: 'The Process',
  processTitle: 'How Aluminum-Air Works',
  steps: [
    { num: '01', title: 'Aluminum Collection', desc: 'Post-consumer cans and manufacturing scrap are collected and prepared as aluminum plate fuel.' },
    { num: '02', title: 'Electrochemical Reaction', desc: 'Aluminum reacts with ambient oxygen through a water-based electrolyte, releasing electrons as usable electricity.' },
    { num: '03', title: 'Power Generation', desc: 'Systems operate at 1–1.2V per cell, configurable to 12V, 24V, or 60V for any application.' },
    { num: '04', title: 'Byproduct Recovery', desc: 'Aluminum trihydroxide (ATH) byproduct is collected and sold to secondary markets for additional revenue.' },
  ],
  mission: {
    image: '/images/aluminairyProcess.png',
    label: 'Circular Economy',
    title: 'Turning Waste Into Energy',
    desc: 'We estimate approximately 1.3 GWh of energy is landfilled each year in aluminum cans alone. Our mission is to capture that energy and return it to communities, businesses, and critical infrastructure — closing the loop on waste entirely.',
    btn: 'Our Mission',
  },
  specsLabel: 'By The Numbers',
  specsTitle: 'Technology Specifications',
  specs: [
    { value: '1.2V', label: 'Per Cell Voltage' },
    { value: '60V', label: 'Max System Voltage' },
    { value: '1,500mi', label: 'EV Range Potential' },
    { value: '3x', label: 'Energy Density vs Li-Ion' },
    { value: '$23B', label: 'Market Size by 2030' },
  ],
  ctaTitle: 'Recycle Aluminum With Us & Power the Future',
  ctaDesc:
    'Join our circular economy. Every pound of aluminum you recycle generates clean, uninterrupted energy for homes and businesses.',
  ctaBtn: 'Start Recycling Today',
  contact: {
    image: '/images/contactusalumin.jpg',
    label: "Let's Connect",
    title: 'Help Us Build Clean Energy Infrastructure',
    desc: "Whether you're an investor, recycler, partner, or simply believe in a cleaner future — we'd love to hear from you.",
    btn: 'Contact Us Today',
  },
};

export const technology = {
  hero: {
    image: '/images/TechnologyPageBanner.jpg',
    label: 'Innovation & Engineering',
    title: 'Aluminum. Air.',
  },
  intro1:
    'AluminAiry\'s battery technology is based on aluminum-air batteries, which generate electricity through a reaction between aluminum and oxygen from the air. This approach offers one of the highest energy densities among all battery types — enabling electric vehicles to achieve ranges of up to 1,500 miles on a single charge — while remaining lightweight and simple in design.',
  intro2:
    'Instead of recharging electrically, these batteries are "refueled" by quickly swapping aluminum plates — as fast and convenient as filling a gas tank. With aluminum being abundant and fully recyclable, AluminAiry provides a sustainable, scalable, and cost-effective solution for clean energy storage and mobility.',
  specsLabel: 'Technical Performance',
  specsTitle: 'By The Numbers',
  specs: [
    { value: '1–1.2V', label: 'Per Cell Voltage' },
    { value: '12/24/60V', label: 'System Configurations' },
    { value: '1,500mi', label: 'EV Range Potential' },
    { value: 'H₂O', label: 'Electrolyte Base' },
    { value: 'ATH', label: 'Sellable Byproduct' },
  ],
  hiw: {
    image: '/images/aluminairyTech.png',
    label: 'How It Works',
    title: 'The Reaction',
    p1: 'Our systems operate at 1–1.2V per cell and can be connected in series to reach 12V, 24V, and 60V depending on the application.',
    p2: 'The primary energy generation relies on our mechanical refuel system to perform on-site aluminum plate swaps — zero downtime for customers.',
    p3: 'The aluminum byproduct (ATH) generated during operation can be sold to secondary markets for additional revenue.',
  },
  appsLabel: 'Dual-Use Applications',
  appsTitle: 'Powering Every Sector',
  apps: [
    { icon: '🏠', title: 'Residential Power', desc: 'Reliable, long-lasting home energy solutions that work through any grid outage or natural disaster.' },
    { icon: '🏥', title: 'Critical Infrastructure', desc: 'Hospitals, data centers, and emergency services deserve power that never fails. Ours delivers.' },
    { icon: '🛰️', title: 'Remote & Off-Grid', desc: 'Remote military bases, field operations, and off-grid communities — no infrastructure required.' },
    { icon: '🚗', title: 'Electric Vehicles', desc: 'Up to 1,500 miles per refuel. Dramatically outperforms lithium-ion EV range at a fraction of the weight.' },
  ],
  ctaTitle: "Recycle Aluminum & Build Tomorrow's Grid",
  ctaDesc: 'Your aluminum waste is our fuel. Partner with us to close the loop on energy.',
};

export const mission = {
  hero: {
    image: '/images/aluminairyRocks.png',
    label: 'Why We Exist',
    title: 'Mission',
  },
  stmtLabel: "The Problem We're Solving",
  stmtTitle: 'Turning Overlooked Waste Into Uninterrupted Energy',
  stmtP1:
    "Many industries generate aluminum scrap and byproducts that are often discarded or underutilized. AluminAiry's innovative technology transforms this overlooked aluminum waste into a powerful resource for clean, uninterrupted energy.",
  stmtP2:
    'By collecting and recycling aluminum from manufacturing, packaging, and post-consumer sources, we create high-performance aluminum-air systems that deliver reliable power for homes, businesses, and electric vehicles.',
  visionLabel: 'Vision',
  visionTitle: 'The Future To Come',
  cards: [
    { icon: '🥤', title: 'Aluminum Cans as Fuel', desc: 'We imagine a future where energy is generated from aluminum cans and waste products. Instead of discarding them, we convert these materials into a low-cost fuel source in our energy generation systems.' },
    { icon: '🗑️', title: '60% Less Landfill Waste', desc: "Today, 60% of aluminum cans ultimately end up in landfills. Our mission is to capture that material before it's wasted — turning a disposal problem into a distributed energy asset." },
    { icon: '⚡', title: '1.3 GWh of Lost Energy', desc: 'We estimate approximately 1.3 GWh of energy is landfilled each year in aluminum cans alone — energy that could power communities, businesses, and critical infrastructure.' },
  ],
  circ: {
    image: '/images/aluminairyProcess.png',
    label: 'Circular Economy',
    title: 'Our Circular Economy Vision',
    p1: 'Our goal is to create a circular economy with our technology at the center of it all. We convert consumer and post-consumer aluminum into energy via electrochemical extraction.',
    p2: 'The aluminum byproduct (ATH) generated during operation is recovered and sold to secondary markets, creating an additional revenue stream.',
    p3: 'This is energy independence built on a material that already exists in abundance — in landfills, recycling bins, and on factory floors around the world.',
  },
  procLabel: 'How We Do It',
  procTitle: 'The Circular Loop',
  steps: [
    { num: '01', title: 'Collect', desc: 'We gather aluminum cans, manufacturing scrap, and post-consumer waste from partners and recyclers.' },
    { num: '02', title: 'Convert', desc: 'Aluminum is prepared as plate fuel and loaded into our electrochemical energy generation systems.' },
    { num: '03', title: 'Generate', desc: 'Clean, uninterrupted electricity is produced on-site — no grid, no emissions, no noise.' },
    { num: '04', title: 'Recover', desc: 'Aluminum trihydroxide byproduct is collected and sold to secondary markets, completing the loop.' },
  ],
  statsLabel: 'The Impact',
  statsTitle: 'Energy by the Numbers',
  stats: [
    { value: '1.3 GWh', label: 'Landfilled Energy / Year' },
    { value: '60%', label: 'Aluminum That Ends in Landfills' },
    { value: '100%', label: 'Zero-Emission Operation' },
    { value: '$0', label: 'Critical Mineral Dependency' },
  ],
  ctaTitle: 'Ready to Join the Circular Economy?',
  ctaDesc:
    "Whether you recycle aluminum, invest in clean energy, or simply believe the future should be powered differently — there's a place for you in the AluminAiry ecosystem.",
  ctaBtn1: 'Work With Us',
  ctaBtn2: 'Recycle Aluminum',
};

export const investors = {
  hero: {
    image: '/images/Science.jpg',
    label: 'Investment Opportunity',
    title: 'The Future',
  },
  introLabel: 'Market Opportunity',
  introTitle: 'Helping Us Grow To Achieve Our Goals',
  introDesc:
    'Join AluminAiry as we lead the charge into the future of clean, scalable energy. The aluminum-air battery market is projected to reach $23 billion by 2030, transforming electric vehicles, grid storage, and renewable energy worldwide.',
  introBtn: 'Invest With Us →',
  statsLabel: 'Why Invest',
  statsTitle: "The Numbers Don't Lie",
  stats: [
    { value: '$23B', label: 'Market Size by 2030' },
    { value: '2x', label: 'Projected Market Growth' },
    { value: '1.3 GWh', label: 'Annual Energy Potential' },
    { value: '$0', label: 'Carbon Tax Liability' },
  ],
  logosLabel: 'Our Network',
  logosTitle: 'Investors, Partners & Supporters',
  logos: [
    { src: '/images/wilsonSonsini.png', alt: 'Wilson Sonsini' },
    { src: '/images/CAG.png', alt: 'CAG' },
    { src: '/images/industrialElectric.png', alt: 'Industrial Electric' },
    { src: '/images/vertxPartners.png', alt: 'Vertx Partners' },
    { src: '/images/haslam.png', alt: 'Haslam College' },
    { src: '/images/tickleCollege.png', alt: 'Tickle College of Engineering' },
    { src: '/images/utResearchFound.png', alt: 'UT Research Foundation' },
    { src: '/images/devcom.png', alt: 'DEVCOM ARL' },
    { src: '/images/TVA.png', alt: 'TVA' },
    { src: '/images/sparkAccelerator.png', alt: 'Spark Accelerator' },
  ],
  faqLabel: 'Investor FAQ',
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    {
      question: 'What is the size of the aluminum-air battery market?',
      answer:
        'The aluminum-air battery market is projected to reach $23 billion by 2030, driven by demand for high-energy-density storage, EV range improvement, and clean backup power across commercial and military sectors.',
    },
    {
      question: 'What competitive advantages does AluminAiry have?',
      answer:
        "AluminAiry's technology avoids dependencies on critical minerals (no lithium, cobalt, or nickel), uses an abundant and recyclable fuel source, generates a sellable byproduct, requires no grid connection, and produces zero emissions.",
    },
    {
      question: 'How can I invest or partner with AluminAiry?',
      answer:
        'Contact us via the form on our website or email bwashington@aluminairy.com. We welcome conversations with investors, strategic partners, research institutions, and recycling organizations.',
    },
  ],
};

export const materials = {
  hero: {
    image: '/images/EnergyMaterialsPageBanner.jpg',
    label: 'Serving the Ecosystem',
    title: 'Energy',
  },
  intro1:
    'AluminAiry produces advanced catalysts, gas diffusion electrodes, and membranes tailored for electrochemical energy systems. Our materials are optimized for performance, scalability, and rapid integration into R&D and pilot-scale applications.',
  intro2:
    'Accelerate your energy technology with high-quality, cost-effective materials. We deliver customizable catalysts and electrodes with faster turnaround times and lower costs than traditional suppliers.',
  capabilities: {
    image: '/images/AluminAiryEnergyMaterialsSheet.png',
    label: 'AluminAiry Energy Materials',
    title: 'High Performance, Low Cost Energy Materials',
    desc: 'We produce gas diffusion layers and catalyst coated membranes for fuel cells, metal-air batteries, and flow batteries. Our energy materials are up to 20% cheaper and we deliver them up to 25% faster than large scale manufacturers.',
  },
};

export const solutions = {
  hero: {
    image: '/images/industrialElectric.png',
    label: 'Solutions by Application',
    title: 'Clean Backup Power',
    subtitle:
      'Reliable, non-flammable, grid-independent power for the operations that cannot afford to go dark. Aluminum-air energy built for real-world resilience.',
  },
  introLabel: 'Who This Is For',
  introTitle: 'Energy Resilience Without the Trade-Offs',
  introDesc:
    'Operations and facilities leaders face the same tension: they need dependable backup and standby power, but the default options carry hidden costs — volatile diesel prices, fire risk, emissions permits, and maintenance drag. Aluminum-air is a different answer: a non-flammable, zero-emission, grid-independent power source fueled by abundant, recyclable aluminum.',
  useCases: [
    {
      icon: '🖥️',
      title: 'Data Centers & Critical IT',
      desc: 'Uptime is everything. Aluminum-air delivers dependable standby power without flammable fuel storage on-site, simplifying fire code compliance while protecting against costly downtime.',
      keywords: 'data center backup power, uptime, standby power',
    },
    {
      icon: '🏥',
      title: 'Hospitals & Healthcare',
      desc: 'Life-safety loads demand power that never fails and never burns. A non-flammable, zero-emission backup source reduces both risk and permitting friction in occupied buildings.',
      keywords: 'hospital backup power, life-safety, emergency power',
    },
    {
      icon: '🏭',
      title: 'Manufacturing & Industrial',
      desc: 'A single hour of unplanned downtime can cost a production line dearly. Grid-independent aluminum-air power keeps critical processes running through outages and grid instability.',
      keywords: 'industrial backup power, manufacturing resilience',
    },
    {
      icon: '📡',
      title: 'Telecom & Remote Sites',
      desc: 'Remote towers and off-grid installations rack up huge diesel logistics costs. Aluminum fuel is safer and simpler to transport, store, and handle than diesel in remote resupply.',
      keywords: 'telecom backup power, off-grid power, remote site energy',
    },
    {
      icon: '🏢',
      title: 'Commercial Facilities',
      desc: 'Rising electricity costs and grid volatility make on-site resilience a strategic asset. Clean backup power also strengthens ESG and resilience scoring for stakeholders.',
      keywords: 'commercial backup power, energy independence',
    },
    {
      icon: '🛰️',
      title: 'Government & Defense',
      desc: 'Field operations and critical installations need energy that works in harsh conditions with a long shelf life — without the emissions and fire risk of combustion fuels.',
      keywords: 'defense backup power, field power, off-grid military',
    },
  ],
  tcoLabel: 'The Cost of Inaction',
  tcoTitle: 'Why Total Cost of Ownership Beats Sticker Price',
  tcoDesc:
    'Diesel generators are cheap to buy and expensive to own. The lifetime bill is driven by the lines that never appear on the purchase order.',
  tcoPoints: [
    {
      title: 'Volatile Fuel vs Stable Fuel',
      desc: 'Diesel prices swing with global commodity markets — and spike during the emergencies when you need power most. Aluminum fuel, sourced through recycling, offers a structurally more stable cost basis.',
    },
    {
      title: 'Combustion Maintenance vs Fewer Moving Parts',
      desc: 'No combustion means no oil changes, filters, or exhaust after-treatment. Refueling is a mechanical plate swap, not a fuel-storage-and-delivery operation.',
    },
    {
      title: 'Fire Liability vs Non-Flammable',
      desc: 'Flammable fuel drives siting restrictions, fire-suppression requirements, and insurance premiums. A water-based, non-flammable electrolyte removes that entire risk category.',
    },
    {
      title: 'Emissions Exposure vs Zero-Emission',
      desc: 'Diesel brings air-quality permits, emissions reporting, and growing carbon-price liability. Zero-emission operation simplifies compliance and hedges future regulatory cost.',
    },
  ],
  ctaTitle: 'See What the Numbers Look Like for Your Operation',
  ctaDesc:
    'Every site is different. Talk to our team about a total-cost-of-ownership analysis based on your load profile, run hours, and current backup power source.',
  ctaBtn: 'Request a TCO Analysis',
};

export const contact = {
  heroLabel: 'Reach Out',
  heroTitle: 'Contact',
  label: 'Get In Touch',
  title: "Let's Build Together",
  desc: "Whether you're looking to invest, partner, recycle aluminum, or simply learn more about clean energy from aluminum-air technology — we want to hear from you.",
  email: 'bwashington@aluminairy.com',
};

const announcements = [
  {
    slug: 'aluminairy-wins-cif-award',
    title: 'AluminAiry Wins Clean Innovation Fund Award',
    date: '2025-11-12',
    image: '/images/CIFAward.jpg',
    category: 'News',
    author: 'AluminAiry',
    readTime: '2 min read',
    keywords: ['clean innovation fund', 'aluminum-air battery', 'clean energy award'],
    excerpt:
      'AluminAiry was recognized for breakthrough work in aluminum-air energy generation, securing new funding to scale our circular energy platform.',
    body: [
      { type: 'p', text: 'AluminAiry has been awarded the Clean Innovation Fund prize for our breakthrough work in aluminum-air energy generation. The award recognizes startups advancing the circular energy economy and provides new funding to scale our platform.' },
      { type: 'p', text: 'The recognition validates years of research into converting post-consumer aluminum into reliable, zero-emission power. With this support, we are accelerating pilot deployments across residential and critical-infrastructure applications.' },
    ],
  },
  {
    slug: 'teknovation-feature',
    title: 'AluminAiry Featured at Teknovation Showcase',
    date: '2025-09-28',
    image: '/images/TeknovationImage.png',
    category: 'News',
    author: 'AluminAiry',
    readTime: '2 min read',
    keywords: ['teknovation', 'aluminum-air generator', 'clean energy showcase'],
    excerpt:
      'Our team presented the aluminum-air generator to regional investors and partners, highlighting the path to grid-independent clean power.',
    body: [
      { type: 'p', text: 'Our team presented the AluminAiry aluminum-air generator at the Teknovation showcase, demonstrating how recycled aluminum can deliver grid-independent clean power.' },
      { type: 'p', text: 'Attendees explored the mechanical refueling system and learned how our technology produces uninterrupted energy without emissions, lithium, or grid dependence.' },
    ],
  },
  {
    slug: 'spark-accelerator',
    title: 'AluminAiry Joins the Spark Accelerator Cohort',
    date: '2025-08-05',
    image: '/images/sparkAccelerator.png',
    category: 'News',
    author: 'AluminAiry',
    readTime: '2 min read',
    keywords: ['spark accelerator', 'clean energy startup', 'aluminum-air'],
    excerpt:
      'Joining the Spark Accelerator gives AluminAiry access to mentorship, lab space, and a network of clean-energy partners.',
    body: [
      { type: 'p', text: 'AluminAiry has joined the Spark Accelerator cohort, gaining access to mentorship, lab space, and a network of clean-energy partners.' },
      { type: 'p', text: 'The program supports our mission to turn overlooked aluminum waste into uninterrupted clean energy, helping us refine our technology and expand our circular-economy partnerships.' },
    ],
  },
];

// All posts (articles + announcements), newest first.
export const posts = [...articles, ...announcements].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);
