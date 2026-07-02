// Long-form, SEO-optimized articles for the AluminAiry news/insights section.
// Each article uses a typed `body` block array so the renderer can output proper
// semantic HTML (h2/h3, lists, blockquotes) — important for search ranking.
//
// Technical claims are grounded in peer-reviewed work from the University of
// Tennessee / Oak Ridge National Laboratory team (Griffith et al., "Drastically
// Improving Aluminum-Air Battery Power Output via Aluminum Film Tuning,"
// ECS Advances, 2026, 5, 010504, DOI: 10.1149/2754-2734/ae53fb, CC BY 4.0).
// Market figures are presented as ranges with the spread across public analyst
// reports, since estimates vary substantially by source.

export const articles = [
  // 1 — TECHNOLOGY / RESEARCH
  {
    slug: 'aluminum-air-battery-record-power-density-explained',
    title: 'How Aluminum-Air Batteries Reached Record Power Density: The Science of Film Tuning',
    date: '2026-04-02',
    image: '/images/aluminairyTech.png',
    category: 'Technology',
    author: 'AluminAiry Research',
    readTime: '9 min read',
    keywords: [
      'aluminum-air battery',
      'power density',
      'aluminum air fuel cell',
      'battery technology',
      'clean energy storage',
      'aluminum anode',
    ],
    excerpt:
      'A 2026 peer-reviewed study pushed aluminum-air battery power density to a record 710 mW/cm² by managing the aluminum product layer. Here is what changed, and why it matters for clean energy.',
    body: [
      { type: 'p', text: 'Aluminum-air batteries have long been celebrated for one headline number: an enormous theoretical energy density of roughly 8,100 Wh per kilogram of aluminum, rivaling gasoline and dwarfing lithium-ion. Yet for decades the chemistry carried a quiet asterisk. It could store a lot of energy, but it struggled to deliver that energy quickly. High power output, the ability to push large currents on demand, remained the technology\'s stubborn bottleneck.' },
      { type: 'p', text: 'A 2026 peer-reviewed study from researchers at the University of Tennessee, Knoxville and Oak Ridge National Laboratory changed that calculus. By systematically tuning how the aluminum surface behaves during discharge, the team demonstrated a peak power density of 710 mW/cm² — to their knowledge the highest ever reported for an aluminum-air battery when measured against the surface area of the aluminum anode itself. This article breaks down how they did it and why the result matters for anyone building real-world clean-energy systems.' },
      { type: 'h2', text: 'The Real Bottleneck: A Passivation Film You Can\'t See' },
      { type: 'p', text: 'When an aluminum-air battery discharges, aluminum at the anode reacts with hydroxide ions to release electrons — the useful current. But that same reaction produces aluminum hydroxide, an insoluble solid that aggregates into a porous layer right at the metal surface. Researchers call this a secondary passivation layer. It sits on top of the fresh aluminum and physically impedes the electrolyte from reaching active sites.' },
      { type: 'p', text: 'At low current, this film barely matters. At high current — exactly where you need power — it becomes the dominant source of loss. The study is direct on this point: at high rates of discharge, cell performance is largely dictated by ohmic losses at the anode associated with the aluminum product layer. In plain terms, the battery chokes on its own byproduct.' },
      { type: 'h2', text: 'The Fix: Turn the Film Over Faster' },
      { type: 'p', text: 'The insoluble hydroxide film is not permanent. It can be converted into a soluble aluminate ion and washed away, continuously exposing fresh metal. The rate of this dissolution turns out to be the single most important lever for high-power performance. The researchers approached it from three complementary directions.' },
      { type: 'h3', text: '1. Higher alkalinity (electrolyte concentration)' },
      { type: 'p', text: 'Increasing potassium hydroxide (KOH) concentration accelerates the breakdown of the passivation film. The team found that 6 M and 8 M KOH performed similarly, so they selected 6 M as the optimum — achieving the benefit while using less material.' },
      { type: 'h3', text: '2. Higher temperature' },
      { type: 'p', text: 'Warming the electrolyte to 70 °C sharply improved both reaction kinetics and transport. Impedance at high temperature dropped by more than an order of magnitude compared with room temperature. Above 70 °C, corrosion began to dominate — so 70 °C emerged as the practical sweet spot.' },
      { type: 'h3', text: '3. A tin-depositing corrosion inhibitor' },
      { type: 'p', text: 'Adding sodium stannate (Na₂SnO₃) to the electrolyte deposits a thin layer of tin onto the aluminum. Tin suppresses the wasteful hydrogen-evolution side reaction and, importantly, interrupts the buildup of the resistive hydroxide film. The team identified a "critical tin deposition" threshold and settled on 0.1 M as the representative concentration.' },
      { type: 'h3', text: '4. Faster electrolyte flow' },
      { type: 'p', text: 'Finally, circulating the electrolyte faster (30 mL/min in their full cell) uses shear to sweep reaction products off the surface. This mattered most at the highest discharge rates and over longer discharge periods, where product buildup would otherwise strangle performance.' },
      { type: 'h2', text: 'The Result: A New Benchmark' },
      { type: 'p', text: 'Stacked together, these changes took a baseline cell running at just 64 mW/cm² to a peak of 710 mW/cm² in polarization testing, with 680 mW/cm² sustained in extended discharge. For comparison, the study notes the previous best reported on a comparable aluminum-area basis was 381 mW/cm². Crucially, the team also preserved strong energy density — around 2,500 Wh/kg of aluminum at a 500 mA/cm² discharge rate — so the power gains did not come at the expense of the chemistry\'s core advantage.' },
      { type: 'quote', text: 'This investigation emphasizes the greater relevance of film impedance compared with reaction selectivity when operating at high aluminum overpotentials — the surface layer, not the chemistry itself, is the frontier.' },
      { type: 'h2', text: 'Why This Matters Beyond the Lab' },
      { type: 'p', text: 'Power density decides which applications a battery can actually serve. A high-energy, low-power system is fine for a trickle load, but backup generators, electric aircraft, and grid-support hardware all demand bursts of current. By showing that careful management of the aluminum product layer unlocks record power without sacrificing energy density, this work moves aluminum-air from an interesting lab curiosity toward a genuinely deployable power source.' },
      { type: 'p', text: 'At AluminAiry, this film-management principle is central to how we design real systems: control the surface, control the power. It is the difference between a chemistry that looks good on paper and one that keeps the lights on.' },
      { type: 'callout', text: 'Curious how this translates into a product for your home, facility, or fleet? Explore our technology or get in touch to discuss a pilot.' },
    ],
    references: [
      'Griffith, C. R. et al. "Drastically Improving Aluminum-Air Battery Power Output via Aluminum Film Tuning." ECS Advances, 2026, 5, 010504. DOI: 10.1149/2754-2734/ae53fb (CC BY 4.0).',
    ],
  },

  // 2 — TECHNOLOGY vs LITHIUM
  {
    slug: 'aluminum-air-vs-lithium-ion-batteries-comparison',
    title: 'Aluminum-Air vs Lithium-Ion Batteries: A Practical Comparison for 2026',
    date: '2026-03-18',
    image: '/images/aluminairyConcept.png',
    category: 'Technology',
    author: 'AluminAiry Research',
    readTime: '8 min read',
    keywords: [
      'aluminum-air vs lithium-ion',
      'aluminum air battery',
      'lithium-ion alternative',
      'energy density comparison',
      'clean energy storage',
      'battery safety',
    ],
    excerpt:
      'How does aluminum-air actually stack up against lithium-ion? A grounded comparison of energy density, safety, cost, sourcing, and the trade-offs that decide which chemistry fits which job.',
    body: [
      { type: 'p', text: 'Lithium-ion is the default answer to almost every energy-storage question in 2026 — and for good reason. It is mature, rechargeable, and mass-produced. But "default" is not the same as "best for every job." Aluminum-air is a fundamentally different chemistry with a different set of strengths, and understanding the trade-offs helps you match the right technology to the right application.' },
      { type: 'h2', text: 'Energy Density: Aluminum-Air\'s Standout Advantage' },
      { type: 'p', text: 'On paper, aluminum-air is in a class of its own. Its theoretical energy density is roughly 8,100 Wh per kilogram of aluminum — because it pulls its oxidizer (oxygen) straight from ambient air rather than carrying it inside the cell. Lithium-ion, by contrast, must carry all of its active materials on board, which caps practical energy density far lower.' },
      { type: 'p', text: 'Real cells never hit theoretical numbers, but the gap is meaningful. Recent peer-reviewed work demonstrated around 2,500 Wh/kg on an aluminum basis in a working cell. That headroom is exactly why aluminum-air is so attractive for weight-sensitive, long-duration applications.' },
      { type: 'h2', text: 'Safety: Water-Based vs Flammable' },
      { type: 'p', text: 'This is where the two chemistries diverge sharply. Aluminum-air systems typically use a water-based alkaline electrolyte — non-flammable by nature. Lithium-ion uses flammable organic electrolytes and is susceptible to thermal runaway, the chain reaction behind battery fires. For applications in homes, hospitals, aircraft, and confined spaces, a non-flammable chemistry is not a minor footnote; it is a core design advantage.' },
      { type: 'h2', text: 'Sourcing and Sustainability' },
      { type: 'p', text: 'Aluminum is the most abundant metal in the Earth\'s crust — about 8% by mass — and flows through a mature, global recycling supply chain. Lithium-ion depends on lithium, cobalt, and nickel, which face concentrated supply, geopolitical constraints, and significant extraction impacts. An aluminum-air system can even run on post-consumer aluminum, turning waste into fuel.' },
      { type: 'h2', text: 'The Honest Trade-Offs' },
      { type: 'p', text: 'Aluminum-air is not a drop-in lithium replacement, and pretending otherwise does the technology a disservice. Two real limitations stand out:' },
      { type: 'list', items: [
        'Recharging: An aqueous aluminum-air cell is a primary battery — it is "refueled" by physically swapping aluminum plates rather than plugged in to recharge. That is a feature for some uses (instant refuel, no charging downtime) and a constraint for others.',
        'Power output: Historically, aluminum-air delivered energy slowly. That was the central weakness — though 2026 research pushing peak power density to a record 710 mW/cm² shows the gap is closing fast.',
      ] },
      { type: 'h2', text: 'Which One Wins? It Depends on the Job' },
      { type: 'p', text: 'Lithium-ion remains the right pick for daily-cycled, rechargeable applications like phones, laptops, and most EVs today. Aluminum-air excels where energy density, safety, long shelf life, and grid independence matter most: backup and emergency power, off-grid and remote sites, defense, and emerging electric-aviation use cases.' },
      { type: 'quote', text: 'The most useful way to think about it: lithium-ion is a rechargeable reservoir; aluminum-air is a clean, swappable fuel. Different tools, different jobs.' },
      { type: 'p', text: 'At AluminAiry, we build around aluminum-air\'s genuine strengths rather than forcing it to imitate lithium. The result is a clean, non-flammable, grid-independent power source designed for the jobs lithium was never ideal for.' },
      { type: 'callout', text: 'Want to know whether aluminum-air fits your use case? See our technology page or reach out for a straight answer.' },
    ],
    references: [
      'Griffith, C. R. et al. ECS Advances, 2026, 5, 010504. DOI: 10.1149/2754-2734/ae53fb (CC BY 4.0).',
    ],
  },

  // 3 — MARKET
  {
    slug: 'aluminum-air-battery-market-outlook-2030',
    title: 'The Aluminum-Air Battery Market: Growth Outlook Through 2030 and Beyond',
    date: '2026-02-25',
    image: '/images/Science.jpg',
    category: 'Market',
    author: 'AluminAiry',
    readTime: '7 min read',
    keywords: [
      'aluminum-air battery market',
      'battery market size',
      'clean energy market',
      'energy storage market',
      'metal-air battery',
      'market forecast 2030',
    ],
    excerpt:
      'Analyst estimates for the aluminum-air battery market vary widely, but the direction is consistent: up. Here is a clear-eyed look at the numbers, the drivers, and where the real opportunity sits.',
    body: [
      { type: 'p', text: 'The aluminum-air battery market is at an inflection point. Depending on which analyst you read, the market is either a large, slow-growing incumbent category or a small, fast-emerging one — and both framings are partly right. This piece cuts through the noise to explain what the numbers actually say and what is driving them.' },
      { type: 'h2', text: 'What the Forecasts Say (and Why They Disagree)' },
      { type: 'p', text: 'Published market estimates diverge because analysts draw the category boundary differently — some fold in adjacent metal-air and primary-battery segments, others count only pure aluminum-air deployments.' },
      { type: 'list', items: [
        'Broader-definition reports value the market in the range of roughly $10–12 billion around 2023–2024, projected toward $13–18 billion by 2030 at single-digit CAGRs (about 4–6%).',
        'Narrower, emerging-segment reports place the 2024 market closer to $1.2–2 billion, but project much faster growth — CAGRs around 14–18% into the early 2030s.',
      ] },
      { type: 'p', text: 'The through-line across every source is the same: growth, driven by electric mobility, grid storage, and defense demand. The disagreement is about size and speed, not direction.' },
      { type: 'h2', text: 'The Demand Drivers' },
      { type: 'h3', text: 'Electric vehicles and aviation' },
      { type: 'p', text: 'EV adoption is the most-cited growth driver across analyst reports. Aluminum-air\'s exceptional energy density makes it especially interesting for range-extension and for electric aircraft, where every kilogram of battery weight is scrutinized.' },
      { type: 'h3', text: 'Grid and stationary storage' },
      { type: 'p', text: 'As solar and wind scale, the grid needs storage that is safe, long-duration, and free of critical-mineral supply risk. Non-flammable, aluminum-based systems are a natural fit for this fast-growing segment.' },
      { type: 'h3', text: 'Defense and critical infrastructure' },
      { type: 'p', text: 'The military segment has historically led aluminum-air demand thanks to the chemistry\'s long shelf life, high energy density, and ability to operate in harsh conditions — valuable for communications gear, unmanned systems, and emergency power.' },
      { type: 'h2', text: 'The Technology Tailwind' },
      { type: 'p', text: 'Markets follow capability. The historical knock on aluminum-air was weak power output — but 2026 peer-reviewed research demonstrating a record 710 mW/cm² peak power density directly attacks that limitation. As power performance improves, the range of commercially viable applications widens, which is precisely the kind of shift that turns conservative forecasts into optimistic ones.' },
      { type: 'h2', text: 'Where the Opportunity Sits' },
      { type: 'p', text: 'The largest near-term openings are in applications that value aluminum-air\'s intrinsic advantages rather than competing head-on with rechargeable lithium: backup and emergency power, off-grid and remote deployments, defense, and a circular-economy angle that turns recycled aluminum into fuel. That last point is central to AluminAiry\'s model — and it converts a waste-management cost into an energy asset.' },
      { type: 'quote', text: 'The market question is not whether aluminum-air grows, but which applications adopt it first. The answer follows the technology\'s strengths: safety, sourcing, and energy density.' },
      { type: 'callout', text: 'Interested in the investment case behind these numbers? Visit our investors page or contact our team.' },
    ],
    references: [
      'Market ranges compiled from public analyst reports (Next Move Strategy Consulting, Stratistics MRC, Zion Market Research, Market Research Future, Verified Market Reports), 2023–2026. Figures vary by category definition.',
      'Power-density figure: Griffith, C. R. et al. ECS Advances, 2026, 5, 010504.',
    ],
  },

  // 4 — SAVINGS / ROI
  {
    slug: 'aluminum-air-backup-power-roi-savings',
    title: 'The ROI of Aluminum-Air Backup Power: How Recycled Aluminum Becomes Savings',
    date: '2026-02-10',
    image: '/images/BackupPower.jpg',
    category: 'Savings & ROI',
    author: 'AluminAiry',
    readTime: '8 min read',
    keywords: [
      'backup power ROI',
      'aluminum-air battery cost',
      'clean energy savings',
      'off-grid power cost',
      'diesel generator alternative',
      'energy independence',
    ],
    excerpt:
      'Backup power is usually a sunk cost. Aluminum-air reframes it as an investment: a non-flammable, low-maintenance system fueled by abundant, recyclable aluminum. Here is how the ROI math works.',
    body: [
      { type: 'p', text: 'Most backup-power decisions are made under duress — after an outage, a storm, or a compliance deadline — and evaluated purely as a cost to be minimized. Aluminum-air invites a different framing. Because its fuel is abundant, recyclable aluminum rather than diesel or scarce critical minerals, the total cost of ownership picture looks structurally different. Let us walk through where the savings actually come from.' },
      { type: 'callout', text: 'Note: This article explains the general economics of the technology. It is educational, not a financial guarantee — real ROI depends on your load profile, local energy prices, and configuration.' },
      { type: 'h2', text: '1. Fuel Cost: Abundant and Recyclable' },
      { type: 'p', text: 'Diesel generators are cheap to buy and expensive to feed, with fuel costs that swing with volatile commodity markets. Aluminum-air runs on a fuel that is the most abundant metal in the Earth\'s crust — about 8% of it by mass — and flows through a mature recycling supply chain. Systems can even be fueled with post-consumer aluminum, which means the same material a facility might pay to dispose of can instead be converted into power.' },
      { type: 'h2', text: '2. Maintenance and Downtime' },
      { type: 'p', text: 'Combustion generators carry ongoing maintenance burdens: oil changes, filters, exhaust systems, and periodic test runs. Aluminum-air has no combustion and far fewer moving parts. Refueling is mechanical — swapping aluminum plates — which means effectively zero charging downtime, unlike rechargeable systems that are unavailable while they recharge.' },
      { type: 'h2', text: '3. Safety and Insurance Exposure' },
      { type: 'p', text: 'Lithium-ion\'s flammable electrolyte introduces thermal-runaway fire risk, which carries real costs: siting restrictions, fire-suppression requirements, and insurance premiums. Aluminum-air\'s water-based, non-flammable electrolyte sidesteps that entire risk category — a genuine, if often overlooked, line item in total cost of ownership, especially for hospitals, data centers, and residential installations.' },
      { type: 'h2', text: '4. Performance That Now Covers More Loads' },
      { type: 'p', text: 'ROI only materializes if the system can actually carry your load. This is where recent progress matters: 2026 peer-reviewed research pushed aluminum-air peak power density to a record 710 mW/cm², with strong sustained output in extended discharge. Higher power means a given system can serve more demanding loads, improving the value you get per unit of installed hardware.' },
      { type: 'h2', text: 'A Simple Way to Think About Total Cost of Ownership' },
      { type: 'p', text: 'When comparing options, look past the sticker price and add up the full lifetime picture:' },
      { type: 'list', items: [
        'Upfront hardware cost',
        'Lifetime fuel cost (and its volatility) — where recycled aluminum can dramatically lower the ongoing spend',
        'Maintenance, testing, and downtime',
        'Safety, siting, and insurance costs',
        'End-of-life and disposal — where aluminum\'s recyclability and sellable byproducts create residual value',
      ] },
      { type: 'p', text: 'Diesel often wins on line one and loses on the rest. Lithium-ion carries safety and sourcing costs. Aluminum-air is designed to win on the long-run lines — the ones that quietly dominate total cost over a system\'s life.' },
      { type: 'h2', text: 'The Circular-Economy Bonus' },
      { type: 'p', text: 'There is one more lever unique to this chemistry. The aluminum byproduct generated during operation (aluminum trihydroxide, or ATH) can be recovered and sold to secondary markets. In a well-designed system, the "waste" becomes a second revenue stream — the essence of a circular energy economy.' },
      { type: 'quote', text: 'The best backup power isn\'t just a cost you hope never to use. It\'s an asset that pays back through cheaper fuel, lower risk, and recoverable materials.' },
      { type: 'callout', text: 'Want a realistic ROI estimate for your site or fleet? Contact us to talk through your load profile and configuration.' },
    ],
    references: [
      'Technical performance figures: Griffith, C. R. et al. ECS Advances, 2026, 5, 010504. DOI: 10.1149/2754-2734/ae53fb (CC BY 4.0).',
    ],
  },

  // 5 — CIRCULAR ECONOMY / SUSTAINABILITY
  {
    slug: 'recycling-aluminum-cans-into-clean-energy',
    title: 'From Recycling Bin to Power Source: How Aluminum Cans Become Clean Energy',
    date: '2026-01-28',
    image: '/images/aluminairyRecycling.jpg',
    category: 'Sustainability',
    author: 'AluminAiry',
    readTime: '6 min read',
    keywords: [
      'recycle aluminum cans',
      'aluminum recycling energy',
      'circular economy',
      'clean energy from waste',
      'sustainable energy',
      'aluminum-air battery fuel',
    ],
    excerpt:
      'Most aluminum cans still end up in landfills, taking their embedded energy with them. Aluminum-air technology offers a second life: turning that overlooked waste into uninterrupted clean power.',
    body: [
      { type: 'p', text: 'Aluminum is one of the most recyclable materials on Earth, yet a large share of aluminum cans still end up buried in landfills. Every one of those cans carries embedded energy — energy that is simply lost when the can is thrown away. Aluminum-air technology offers a compelling alternative: use that aluminum as fuel for clean, uninterrupted power.' },
      { type: 'h2', text: 'The Hidden Energy in a Landfill' },
      { type: 'p', text: 'Aluminum is the most abundant metal in the Earth\'s crust, but refining it from raw ore is energy-intensive. That is exactly why recycling is so valuable — it recaptures most of that invested energy. When aluminum is landfilled instead, that value is discarded. AluminAiry\'s premise is simple: intercept that aluminum before it is wasted and convert it directly into electricity.' },
      { type: 'h2', text: 'How the Conversion Works' },
      { type: 'p', text: 'The process is elegantly direct. Inside an aluminum-air system, aluminum reacts with oxygen from ambient air through a water-based electrolyte. That reaction releases electrons — usable electricity — with no combustion and no carbon emissions during operation.' },
      { type: 'list', items: [
        'Collect: Post-consumer cans and manufacturing scrap are gathered and prepared as aluminum plate fuel.',
        'Convert: The aluminum reacts electrochemically with oxygen from the air, generating current.',
        'Generate: Clean electricity is produced on-site — no grid connection required.',
        'Recover: The aluminum byproduct (ATH) is collected and sold to secondary markets, closing the loop.',
      ] },
      { type: 'h2', text: 'Why This Is a True Circular Economy' },
      { type: 'p', text: 'A circular economy keeps materials in productive use instead of sending them to a landfill. Aluminum-air fits this model almost perfectly: the fuel comes from recycled material, the operation produces no operational carbon emissions, and even the byproduct has downstream value. Nothing is designed to be thrown away.' },
      { type: 'h2', text: 'Better Fuel, Better Power' },
      { type: 'p', text: 'Recycled aluminum is not a compromise fuel — it is a high-performance one. Peer-reviewed research in 2026 demonstrated record power density for the chemistry (710 mW/cm² peak), showing that aluminum sourced through recycling can drive serious, practical power output. Sustainability and performance are not at odds here; they reinforce each other.' },
      { type: 'quote', text: 'A can that would have sat in a landfill for centuries can instead help power a home, a hospital, or a remote community. That is the circular energy economy in one sentence.' },
      { type: 'h2', text: 'Be Part of the Loop' },
      { type: 'p', text: 'The vision only scales with participation — from individuals, recyclers, manufacturers, and municipalities who see aluminum waste as the energy asset it truly is. Every pound of aluminum recycled into this loop is clean power that would otherwise have been lost.' },
      { type: 'callout', text: 'Ready to turn aluminum into energy with us? Learn how to recycle with AluminAiry or get in touch.' },
    ],
    references: [
      'Power-density figure: Griffith, C. R. et al. ECS Advances, 2026, 5, 010504. DOI: 10.1149/2754-2734/ae53fb (CC BY 4.0).',
    ],
  },
];
