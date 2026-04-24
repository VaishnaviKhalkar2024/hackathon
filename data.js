/* =====================================================
   AquaQuest – Groundwater Conservation Game
   data.js — All game scenarios and leaderboard data
   ===================================================== */

const SCENARIOS = [
  {
    id: 1,
    type: "drought",
    icon: "☀️",
    title: "Severe Drought Hits the Village",
    desc: "It's the third consecutive year of below-normal rainfall. The village borewell is running critically low. Farmers are worried. What do you do first?",
    choices: [
      { icon: "🪣", text: "Build check dams & percolation tanks",     detail: "Capture any residual runoff to recharge the aquifer",     pts: 120, water: 15,  health: 5,   eco: 10,  outcome: "great", label: "Artificial Recharge" },
      { icon: "💧", text: "Install drip irrigation for farmers",       detail: "Reduce water consumption by up to 60%",                  pts: 100, water: 10,  health: 8,   eco: 8,   outcome: "good",  label: "Micro-Irrigation" },
      { icon: "⛏️", text: "Dig deeper borewells urgently",             detail: "Tap deeper aquifer layers for immediate supply",         pts: -30, water: -20, health: 5,   eco: -15, outcome: "bad",   label: "Over-Extraction" },
      { icon: "🌾", text: "Switch crops to drought-tolerant millets",  detail: "Bajra & jowar need 80% less water than paddy",          pts: 90,  water: 12,  health: 3,   eco: 7,   outcome: "good",  label: "Crop Diversification" },
    ],
    fact: "India loses 40 billion litres of groundwater annually to drought-driven over-extraction. Check dams in Maharashtra have restored water tables by up to 8 metres."
  },
  {
    id: 2,
    type: "surplus",
    icon: "🌧️",
    title: "Unusually Heavy Monsoon Season",
    desc: "Exceptional rainfall this year! Rivers are in flood, but aquifer levels are still low from previous drought years. How do you use this opportunity?",
    choices: [
      { icon: "🏗️", text: "Create rooftop rainwater harvesting systems", detail: "Collect and recharge groundwater through shafts",          pts: 130, water: 20,  health: 7,  eco: 10, outcome: "great",  label: "Rainwater Harvesting" },
      { icon: "🌊", text: "Let the floodwater drain to sea quickly",     detail: "Focus only on flood prevention",                         pts: -10, water: -5,  health: 2,  eco: -5, outcome: "missed", label: "Missed Opportunity" },
      { icon: "🌾", text: "Spread water across farm fields to recharge", detail: "Flood irrigation on fallow land to replenish aquifer",    pts: 100, water: 18,  health: 5,  eco: 8,  outcome: "good",   label: "Recharge Spreading" },
      { icon: "🔬", text: "Set up recharge shafts near the riverbank",   detail: "Direct subsurface recharge to deep aquifers",            pts: 120, water: 22,  health: 6,  eco: 9,  outcome: "great",  label: "Recharge Shafts" },
    ],
    fact: "Gujarat's 'Sujalam Sufalam' programme recharged over 1.2 billion litres in a single monsoon by channeling floodwater into a network of check dams and recharge ponds."
  },
  {
    id: 3,
    type: "contamination",
    icon: "⚗️",
    title: "Nitrate Contamination Detected!",
    desc: "Lab tests show dangerously high nitrate levels in the village well — linked to excessive fertiliser use in nearby farms. Children are falling sick. Urgent action needed!",
    choices: [
      { icon: "🧪", text: "Immediately switch to organic farming practices", detail: "Eliminate chemical inputs and protect the aquifer",    pts: 110, water: 5,  health: 20, eco: 15, outcome: "great", label: "Organic Farming" },
      { icon: "🚰", text: "Install a water treatment plant at the source",   detail: "Filter nitrates from drinking water supply",          pts: 90,  water: 2,  health: 18, eco: 5,  outcome: "good",  label: "Water Treatment" },
      { icon: "❌", text: "Continue farming as usual, boil drinking water",  detail: "Boiling doesn't remove nitrates — dangerous for children", pts: -50, water: 0,  health: -20, eco: -10, outcome: "bad", label: "Unsafe Approach" },
      { icon: "🌿", text: "Create buffer zones of native plants near wells", detail: "Natural buffer absorbs fertiliser runoff",            pts: 95,  water: 8,  health: 12, eco: 18, outcome: "good",  label: "Natural Buffer" },
    ],
    fact: "Nitrate contamination from fertilisers affects 24% of India's groundwater. Boiling does NOT remove nitrates. Children under 6 months are at risk of 'blue baby syndrome'."
  },
  {
    id: 4,
    type: "normal",
    icon: "🌤️",
    title: "New Housing Colony is Planned",
    desc: "The local government wants to build 500 new homes on the village outskirts. This will cover large areas with concrete. How should groundwater be protected in the plan?",
    choices: [
      { icon: "🌳", text: "Mandate 30% green cover and recharge pits",    detail: "Every building must have a rainwater harvesting pit",   pts: 130, water: 18,  health: 10, eco: 15,  outcome: "great", label: "Green Infrastructure" },
      { icon: "🏗️", text: "Build only concrete roads and parking lots",   detail: "Maximise impervious surfaces for cars",                 pts: -40, water: -25, health: -5, eco: -20, outcome: "bad",   label: "Pave Everything" },
      { icon: "🪨", text: "Use permeable paving on roads and footpaths",  detail: "Water seeps through gaps instead of running off",       pts: 110, water: 15,  health: 7,  eco: 12,  outcome: "good",  label: "Permeable Paving" },
      { icon: "📋", text: "Conduct a groundwater impact assessment first", detail: "Map existing aquifer before any construction begins",   pts: 105, water: 10,  health: 12, eco: 10,  outcome: "good",  label: "Impact Assessment" },
    ],
    fact: "Urban areas can have up to 90% surface runoff vs just 10% in forests. Green roofs, permeable paths, and recharge pits in cities can add millions of litres back to aquifers annually."
  },
  {
    id: 5,
    type: "drought",
    icon: "🌵",
    title: "Sugarcane Farmers Demand More Water",
    desc: "Local sugarcane cooperatives want to expand their crop — but sugarcane uses 2,500 litres per kg, far more than any other crop. The aquifer is already stressed. What's your call?",
    choices: [
      { icon: "🚫", text: "Ban new sugarcane cultivation in water-stressed zones",      detail: "Replace with oilseeds and pulses",                          pts: 120, water: 20,  health: 5,  eco: 10,  outcome: "great", label: "Crop Regulation" },
      { icon: "💰", text: "Offer subsidies for drip irrigation in existing farms",      detail: "Reduce water use without banning the crop",                  pts: 100, water: 15,  health: 8,  eco: 8,   outcome: "good",  label: "Incentivised Savings" },
      { icon: "✅", text: "Allow expansion — farmers need income",                      detail: "Economic growth prioritised over water conservation",        pts: -30, water: -25, health: -3, eco: -15, outcome: "bad",   label: "Allow Expansion" },
      { icon: "🌾", text: "Promote farm-to-market for millet crops instead",           detail: "Make low-water crops more profitable for farmers",           pts: 115, water: 18,  health: 6,  eco: 12,  outcome: "great", label: "Market Linkage" },
    ],
    fact: "Maharashtra's 'Jalyukta Shivar' campaign combined watershed development with crop shifts away from sugarcane, reviving 25,000 villages' water availability in 5 years."
  },
  {
    id: 6,
    type: "contamination",
    icon: "🏭",
    title: "Industrial Effluent Spill Near River",
    desc: "A textile factory upstream dumped untreated effluent into the river during heavy rain. The groundwater connected to the river may be contaminated. You're the panchayat head. Act fast!",
    choices: [
      { icon: "🚨", text: "Shut factory, alert authorities & test all wells", detail: "Immediate containment and water quality testing",         pts: 130, water: 5,   health: 25,  eco: 20,  outcome: "great", label: "Emergency Response" },
      { icon: "💸", text: "Accept factory's compensation, continue supply",   detail: "Money received but contamination continues",             pts: -60, water: -10, health: -25, eco: -20, outcome: "bad",   label: "Ignore Risk" },
      { icon: "🧑‍⚕️", text: "Issue boil-water advisory & source alternative", detail: "Protect health while investigation proceeds",             pts: 95,  water: 0,   health: 20,  eco: 5,   outcome: "good",  label: "Health Protection" },
      { icon: "🌿", text: "Plant bioremediation crops near contaminated zones", detail: "Vetiver grass and sunflowers absorb heavy metals",      pts: 85,  water: 8,   health: 15,  eco: 18,  outcome: "good",  label: "Bioremediation" },
    ],
    fact: "Bioremediation using hyperaccumulator plants can remove up to 70% of heavy metals from contaminated soil over 3 years. Vetiver grass is used across India for groundwater protection."
  },
  {
    id: 7,
    type: "normal",
    icon: "🏫",
    title: "Your School Wants to Help Save Water",
    desc: "The principal has asked students to design a water conservation project for the school campus. You lead the student team. What's your plan?",
    choices: [
      { icon: "🛁", text: "Install rainwater harvesting on school roof",   detail: "Collect and store monsoon rain for campus use + recharge", pts: 120, water: 20, health: 5, eco: 12, outcome: "great", label: "Rainwater Harvest" },
      { icon: "🚰", text: "Fix all leaking taps and pipes in school",      detail: "A dripping tap wastes 15 litres per day",                 pts: 90,  water: 10, health: 5, eco: 5,  outcome: "good",  label: "Fix Leaks" },
      { icon: "🎨", text: "Make a water awareness mural for the school wall", detail: "Inspire the community through art",                    pts: 50,  water: 2,  health: 2, eco: 2,  outcome: "ok",    label: "Awareness Art" },
      { icon: "🌱", text: "Plant a native tree garden with drip watering", detail: "Native trees need 80% less water and recharge the soil",  pts: 110, water: 15, health: 8, eco: 20, outcome: "great", label: "Native Garden" },
    ],
    fact: "A single large rainwater harvesting system in a school can recharge up to 3 lakh litres per monsoon season — enough drinking water for 500 families for a month."
  },
  {
    id: 8,
    type: "surplus",
    icon: "🌈",
    title: "Final Challenge: Design a Water-Smart Village",
    desc: "You've been appointed Water Manager for your village. Design a comprehensive groundwater management plan combining all the lessons you've learned. What's your integrated approach?",
    choices: [
      { icon: "🏗️", text: "Watershed + drip irrigation + crop shift + monitoring", detail: "Full integrated water resource management plan",              pts: 160, water: 30, health: 20, eco: 25, outcome: "great", label: "Integrated Plan ⭐" },
      { icon: "💧", text: "Focus only on drinking water supply schemes",           detail: "Solve immediate supply but ignore long-term recharge",         pts: 60,  water: 5,  health: 15, eco: 2,  outcome: "ok",    label: "Supply Focus" },
      { icon: "🌾", text: "Agriculture + recharge focus, ignore water quality",   detail: "Improve farming water use but miss contamination risks",       pts: 90,  water: 20, health: 5,  eco: 12, outcome: "good",  label: "Partial Plan" },
      { icon: "📡", text: "Digital monitoring + community water budget + all interventions", detail: "Smart village with real-time aquifer level tracking", pts: 150, water: 28, health: 22, eco: 22, outcome: "great", label: "Smart Water Village" },
    ],
    fact: "The most successful groundwater revival stories combine watershed development, demand management, community governance, and digital monitoring — no single intervention is enough alone."
  },
];

const LEADERBOARD = [
  { name: "Arjun Sharma",   pts: 980, loc: "Nashik",      cert: true },
  { name: "Priya Kulkarni", pts: 940, loc: "Pune",        cert: true },
  { name: "Rahul Patil",    pts: 870, loc: "Aurangabad",  cert: true },
  { name: "Sneha Desai",    pts: 820, loc: "Nagpur",      cert: true },
  { name: "Vikram Jadhav",  pts: 760, loc: "Solapur",     cert: true },
  { name: "Anita Gaikwad",  pts: 690, loc: "Kolhapur",    cert: true },
  { name: "Sameer Wagh",    pts: 610, loc: "Satara",      cert: true },
  { name: "Kavya Bhosle",   pts: 540, loc: "Jalgaon",     cert: false },
];
