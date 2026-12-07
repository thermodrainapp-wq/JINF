/* =============================================================================
 * Thermodrain — site content
 * -----------------------------------------------------------------------------
 * Every string shown on the site lives here, so copy can be changed without
 * touching components.
 *
 * TODO (owner): values marked PLACEHOLDER are template defaults. Replace them
 * with verified company data before publishing — contact details, registered
 * address, certification numbers and any load-class claims should come from
 * your own test reports and registrations.
 * ========================================================================== */

export const site = {
  name: "Thermodrain",
  tagline: "Composite drainage and access covers",
  description:
    "Thermodrain engineers FRP/SMC composite manhole covers, gratings and channel drains — corrosion-proof, non-conductive and with no scrap value to steal.",
  // PLACEHOLDER contact block
  contact: {
    email: "sales@thermodrain.example",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX",
    address: ["Unit 00, Industrial Estate", "City, State 000000", "India"],
    hours: "Mon–Sat, 9:30–18:30 IST",
    gst: "PLACEHOLDER — GSTIN",
  },
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Instagram", href: "#" },
  ],
} as const;

export const nav = [
  { label: "Products", to: "/products" },
  { label: "Applications", to: "/applications" },
  { label: "Why composite", to: "/why-composite" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
] as const;

/* -------------------------------------------------------------------------- */
/* Hero + headline figures                                                     */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "FRP / SMC composite infrastructure",
  title: "Access covers that outlast the pavement around them.",
  body:
    "Cast iron rusts, conducts and walks off site. Thermodrain covers and gratings are moulded from glass-reinforced polymer — the same material family as the panels on a wind turbine — so they stay put, stay flush and stay safe.",
  primary: { label: "Browse products", to: "/products" },
  secondary: { label: "Request a quote", to: "/contact" },
};

/** Material / engineering properties — not company performance claims. */
export const heroStats = [
  { value: "A15–F900", label: "Load classes available", note: "EN 124 class range" },
  { value: "~65%", label: "Lighter than cast iron", note: "typical, like-for-like size" },
  { value: "0", label: "Scrap value", note: "no resale market, no theft" },
  { value: "Non-conductive", label: "Electrically safe", note: "safe over live cable ducts" },
];

/* -------------------------------------------------------------------------- */
/* Differentiators                                                             */
/* -------------------------------------------------------------------------- */

export const pillars = [
  {
    icon: "shield",
    title: "Corrosion-proof by composition",
    body:
      "Glass fibre in a thermoset resin matrix does not oxidise. Sewer gas, salt spray, de-icing salt and effluent leave the cover chemically unchanged, so the frame never seizes and the cover never welds itself shut with rust.",
  },
  {
    icon: "bolt",
    title: "Electrically and thermally insulating",
    body:
      "No conductive path to ground. That matters directly above power and traction ducts, where a conductive lid is a live-contact risk for anyone opening the chamber.",
  },
  {
    icon: "lock",
    title: "Nothing worth stealing",
    body:
      "Composite has no scrap value, which removes the economic reason covers disappear overnight and leave an open shaft in a carriageway. Optional bolt-down and concealed locking for high-risk sites.",
  },
  {
    icon: "feather",
    title: "One-person handling",
    body:
      "A lighter lid changes the economics of maintenance: less lifting gear, fewer back injuries, faster inspection rounds, and no two-person rule for routine access.",
  },
  {
    icon: "grip",
    title: "Slip resistance moulded in",
    body:
      "The tread pattern is part of the tool, not a coating, so it cannot wear off to a polished sheet the way a painted or worn iron surface does.",
  },
  {
    icon: "ruler",
    title: "Made to the opening you have",
    body:
      "Circular, square, rectangular and custom clear openings, with recessed infill variants that take the surrounding paver, tile or asphalt so the cover reads as part of the floor.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Product catalogue                                                           */
/* -------------------------------------------------------------------------- */

export type Product = {
  slug: string;
  name: string;
  category: "Covers" | "Gratings" | "Channels" | "Enclosures";
  art: "circle" | "square" | "grating" | "channel" | "box" | "trench" | "gully" | "recessed";
  tagline: string;
  summary: string;
  features: string[];
  specs: { label: string; value: string }[];
  applications: string[];
};

export const products: Product[] = [
  {
    slug: "circular-manhole-cover",
    name: "Circular manhole cover & frame",
    category: "Covers",
    art: "circle",
    tagline: "The workhorse round lid, A15 to D400.",
    summary:
      "A moulded circular cover seated in a matched composite frame. The round form carries load evenly and cannot fall into its own opening, which makes it the default for sewer and water chambers in trafficked ground.",
    features: [
      "Matched cover-and-frame set, moulded from the same compound",
      "Captive or bolt-down options; concealed lifting keys",
      "Gasket seat available for odour and surcharge control",
      "Moulded-in anti-slip tread, not a surface coating",
      "Legend, utility name and logo moulded into the face",
    ],
    specs: [
      { label: "Material", value: "SMC / FRP thermoset composite" },
      { label: "Load class", value: "A15, B125, C250, D400" },
      { label: "Clear opening", value: "450–900 mm standard; custom on request" },
      { label: "Frame depth", value: "60–100 mm depending on class" },
      { label: "Locking", value: "Captive hinge, bolt-down or keyed" },
      { label: "Colour", value: "Black standard; safety colours to order" },
    ],
    applications: ["Sewerage", "Potable water", "Urban roads", "Campuses"],
  },
  {
    slug: "square-manhole-cover",
    name: "Square & rectangular cover",
    category: "Covers",
    art: "square",
    tagline: "Rectilinear openings, flush in paved finishes.",
    summary:
      "Square and rectangular covers suit chambers built from block or brick and sit cleanly into paved and tiled finishes, where a round lid interrupts the bond pattern.",
    features: [
      "Single-leaf and multi-leaf layouts for wide openings",
      "Removable centre beam on multi-leaf sets",
      "Edge detail designed to shed grit rather than trap it",
      "Optional lifting handles recessed into the face",
    ],
    specs: [
      { label: "Material", value: "SMC / FRP thermoset composite" },
      { label: "Load class", value: "A15, B125, C250, D400" },
      { label: "Clear opening", value: "300×300 to 1200×1200 mm; custom sizes" },
      { label: "Configuration", value: "Single, double or triple leaf" },
      { label: "Locking", value: "Bolt-down standard on C250 and above" },
    ],
    applications: ["Buildings", "Plant rooms", "Footways", "Landscaping"],
  },
  {
    slug: "recessed-infill-cover",
    name: "Recessed infill cover",
    category: "Covers",
    art: "recessed",
    tagline: "Disappears into the floor finish.",
    summary:
      "A tray-form cover filled on site with the surrounding paver, tile, terrazzo or asphalt, so the access point reads as part of the finish instead of a dark circle in the middle of it.",
    features: [
      "Recess depth specified to the finish thickness",
      "Drainage perforations to stop water pooling in the tray",
      "Concealed lifting points flush with the finish",
      "Suits heritage, plaza and hotel forecourt settings",
    ],
    specs: [
      { label: "Material", value: "FRP composite tray with composite frame" },
      { label: "Load class", value: "A15, B125, C250" },
      { label: "Recess depth", value: "20–75 mm to suit finish" },
      { label: "Infill", value: "Paver, stone, tile, screed or asphalt" },
    ],
    applications: ["Plazas", "Heritage streets", "Hotels", "Retail"],
  },
  {
    slug: "trench-grating",
    name: "Moulded trench grating",
    category: "Gratings",
    art: "grating",
    tagline: "Open area where you need flow, strength where you need load.",
    summary:
      "Moulded grating panels for linear trenches and pit tops. The lattice is formed in one piece, so there are no welds to crack and no coating to chip at the bar intersections.",
    features: [
      "Square or rectangular mesh; 25–50 mm bar pitch",
      "Gritted top surface for wet-area slip resistance",
      "Cuts cleanly on site with a diamond blade",
      "Panel clips and frames supplied as a system",
    ],
    specs: [
      { label: "Material", value: "FRP moulded grating" },
      { label: "Load class", value: "A15, B125, C250" },
      { label: "Panel size", value: "Cut to length from 1220×3660 mm sheet" },
      { label: "Open area", value: "~60–70% depending on mesh" },
      { label: "Resin", value: "Isophthalic or vinyl ester for chemical duty" },
    ],
    applications: ["Washdown bays", "Process floors", "Pool surrounds", "Kitchens"],
  },
  {
    slug: "gully-grating",
    name: "Gully & catch-basin grating",
    category: "Gratings",
    art: "gully",
    tagline: "Kerb-side intake that keeps its shape.",
    summary:
      "Road and yard gully gratings with an intake pattern sized for debris rather than leaves alone, seated in a frame that tolerates the sideways knock of a kerb strike.",
    features: [
      "Hinged and captive options so the grate stays with the gully",
      "Bar direction selectable for cycle-safe intake",
      "Silt bucket compatible frame profiles",
    ],
    specs: [
      { label: "Material", value: "SMC / FRP thermoset composite" },
      { label: "Load class", value: "C250, D400" },
      { label: "Sizes", value: "300×300, 450×450, 600×600 mm and custom" },
      { label: "Hinge", value: "Captive stainless pin" },
    ],
    applications: ["Urban roads", "Service yards", "Car parks", "Highways"],
  },
  {
    slug: "channel-drain",
    name: "Composite channel drain system",
    category: "Channels",
    art: "channel",
    tagline: "A whole linear drainage run, not just the lid.",
    summary:
      "Channel bodies, gratings, end caps, outlets and silt boxes designed as one system, so the run can be set out and ordered from a single schedule rather than assembled from mismatched parts.",
    features: [
      "Shallow and deep channel profiles with hydraulic data",
      "Sloped and constant-invert runs",
      "Grating locked into the channel without bolts through the body",
      "Vertical and horizontal outlet adapters",
    ],
    specs: [
      { label: "Material", value: "FRP channel body, composite grating" },
      { label: "Load class", value: "A15 to D400 by grating selection" },
      { label: "Nominal widths", value: "100, 150, 200, 300 mm" },
      { label: "Lengths", value: "1000 mm modules with cut-to-fit ends" },
    ],
    applications: ["Forecourts", "Loading docks", "Industrial floors", "Landscape"],
  },
  {
    slug: "cable-trench-cover",
    name: "Cable trench cover",
    category: "Covers",
    art: "trench",
    tagline: "Walkable lids over live cable routes.",
    summary:
      "Long, narrow covers for cable and pipe trenches in substations, plant rooms and trackside routes — the application where a non-conductive lid stops being a nice property and starts being the reason for the specification.",
    features: [
      "Non-conductive and non-magnetic throughout",
      "Spans up to 1000 mm without an intermediate bearer",
      "Numbered panels for recorded cable routes",
      "Anti-slide seating on sloped runs",
    ],
    specs: [
      { label: "Material", value: "FRP composite with structural ribbing" },
      { label: "Load class", value: "Pedestrian to B125; vehicle crossings to D400" },
      { label: "Panel width", value: "300–1000 mm" },
      { label: "Panel length", value: "600–1500 mm" },
    ],
    applications: ["Substations", "Railways", "Refineries", "Data centres"],
  },
  {
    slug: "meter-chamber",
    name: "Meter & valve chamber enclosure",
    category: "Enclosures",
    art: "box",
    tagline: "Box, lid and frame as one moulded assembly.",
    summary:
      "A complete below-ground enclosure for water meters, valves and telecom joints, where the chamber itself is composite — so the whole assembly is corrosion-proof rather than a composite lid on a corroding box.",
    features: [
      "Moulded body with knock-out pipe entries",
      "Lockable lid with utility legend",
      "Insulating body reduces freeze risk on meters",
      "Stackable risers for depth adjustment",
    ],
    specs: [
      { label: "Material", value: "FRP composite body and lid" },
      { label: "Load class", value: "A15, B125" },
      { label: "Plan sizes", value: "300×200 to 900×600 mm" },
      { label: "Depth", value: "200–600 mm with risers" },
    ],
    applications: ["Water networks", "Telecom", "Gas", "Residential"],
  },
];

export const categories = ["All", "Covers", "Gratings", "Channels", "Enclosures"] as const;

/* -------------------------------------------------------------------------- */
/* Applications                                                                */
/* -------------------------------------------------------------------------- */

export const applications = [
  {
    slug: "water-sewerage",
    title: "Water & sewerage networks",
    body:
      "Chamber covers live in the worst chemistry a utility owns: hydrogen sulphide above the waterline, grit and effluent below it. Composite ignores both, so the cover that goes in during construction is still liftable at the first planned inspection.",
    points: ["Sewer and inspection chambers", "Pumping stations", "Valve and meter pits", "Treatment works walkways"],
  },
  {
    slug: "roads-highways",
    title: "Roads & highways",
    body:
      "Carriageway covers take dynamic wheel load, de-icing salt and the occasional snowplough edge. Load class is chosen for the position in the road, not for the catalogue page it came from.",
    points: ["Carriageway access", "Gullies and catch basins", "Footway and cycleway covers", "Median drainage"],
  },
  {
    slug: "power-telecom",
    title: "Power & telecom ducts",
    body:
      "The cover sits directly above energised cable. Non-conductive, non-magnetic composite removes the contact path, and the absence of scrap value removes the main reason jointing chambers get opened by people who should not be opening them.",
    points: ["Jointing bays", "Substation cable trenches", "Street-light feeder pits", "Fibre hand holes"],
  },
  {
    slug: "industrial",
    title: "Industrial & process plants",
    body:
      "Chemical, petrochemical, pharmaceutical and food plants wash their floors with things that destroy iron. Resin selection is part of the specification here, so the grating matches the chemistry it will actually meet.",
    points: ["Process floor drainage", "Bund and spill containment", "Washdown bays", "Tank farm walkways"],
  },
  {
    slug: "rail-metro",
    title: "Rail & metro",
    body:
      "Trackside work happens in short possessions. A lid one person can lift without plant is the difference between a task that fits in the window and one that does not — and non-magnetic composite keeps clear of signalling.",
    points: ["Trackside cable routes", "Platform drainage", "Depot washdown", "Tunnel cross-passage covers"],
  },
  {
    slug: "ports-airports",
    title: "Ports & airports",
    body:
      "Salt-laden air at one, fuel and de-icer at the other, and apron loads at both. Composite handles the chemistry; load class and frame fixing handle the traffic.",
    points: ["Apron and taxiway drainage", "Quayside trenches", "Fuel farm bunds", "Perimeter road covers"],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Comparison: composite vs grey/ductile iron                                  */
/* -------------------------------------------------------------------------- */

export const comparison = {
  intro:
    "These are material properties, not marketing. Specify iron where its properties win; specify composite where they do not.",
  columns: ["Property", "Grey / ductile iron", "Thermodrain composite"],
  rows: [
    { property: "Weight, like-for-like", iron: "Heavy — often a two-person or plant lift", composite: "Roughly a third; routine one-person handling", favours: "composite" },
    { property: "Corrosion", iron: "Oxidises; frames seize over time", composite: "Does not oxidise; seat stays serviceable", favours: "composite" },
    { property: "Electrical conductivity", iron: "Conductive", composite: "Non-conductive, non-magnetic", favours: "composite" },
    { property: "Scrap value", iron: "High — the reason covers are stolen", composite: "None", favours: "composite" },
    { property: "Slip resistance over time", iron: "Tread polishes with traffic", composite: "Gritted tread moulded through the face", favours: "composite" },
    { property: "Noise under traffic", iron: "Rattles in the frame", composite: "Damped seating, quieter", favours: "composite" },
    { property: "Thermal movement", iron: "Low expansion", composite: "Higher — allowed for in frame tolerance", favours: "iron" },
    { property: "Impact from dropped loads", iron: "Tough, dents and survives", composite: "Specify class with margin for impact duty", favours: "iron" },
    { property: "Recyclability at end of life", iron: "Remelted", composite: "Thermoset — not remelted; long service life instead", favours: "iron" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Process                                                                     */
/* -------------------------------------------------------------------------- */

export const process = [
  { step: "01", title: "Specify", body: "Opening size, load class, finish and locking, against the position in the road or floor. Send a drawing or a photo with a tape in it — both work." },
  { step: "02", title: "Compound", body: "Glass, resin, filler and release package batched to the duty: isophthalic for general use, vinyl ester where the chemistry is aggressive." },
  { step: "03", title: "Mould", body: "Compression moulding under heat and pressure, so the tread, legend and ribbing are formed in the tool rather than added afterwards." },
  { step: "04", title: "Test", body: "Dimensional check against the frame, then load testing to the declared class with permanent-set measured after the test cycle." },
  { step: "05", title: "Finish", body: "Edge dress, seat check, colour and legend verification, then paired cover-and-frame sets banded together so they arrive matched." },
  { step: "06", title: "Support", body: "Installation detail drawings, a bedding and mortar specification, and a named contact for the site team who will actually fit it." },
] as const;

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

export const faqs = [
  {
    q: "Will a composite cover really take highway traffic?",
    a: "Load class, not material, decides that. A D400 composite cover is tested to the same 400 kN proof load as a D400 iron one; the difference is what the part is made of, not what it withstands. Choose the class from the cover's position in the road and ask for the test report.",
  },
  {
    q: "How is it fixed so it does not rock or lift?",
    a: "The frame is bedded in mortar or concrete to a detail we supply, and the cover seats on a machined bearing surface. For C250 and above we recommend bolt-down or captive-hinge fixing; on sloped runs we add anti-slide seating.",
  },
  {
    q: "What happens in a fire or in direct sun?",
    a: "Thermoset composite does not soften and re-flow the way a thermoplastic does. Flame-retardant resin systems are available where a fire performance requirement applies. UV exposure affects surface appearance long before it affects strength, and pigment is dispersed through the compound rather than painted on.",
  },
  {
    q: "Can we get our utility name and a serial number on the face?",
    a: "Yes. Legend, utility name, logo, direction-of-flow arrows and panel numbering are cut into the tool or added as moulded inserts, so they wear at the same rate as the rest of the face.",
  },
  {
    q: "Do you make non-standard openings?",
    a: "Most orders are non-standard in at least one dimension. Send the clear opening and the finish depth; for anything outside the standard tool range we quote tooling separately and tell you honestly whether it is worth it at your quantity.",
  },
  {
    q: "How does the cost compare with iron?",
    a: "Per unit it is usually comparable to ductile iron and above grey iron. Where it changes is installed and whole-life cost: lighter handling, no seized frames, and covers that are not worth stealing and therefore not repeatedly replaced.",
  },
  {
    q: "What lead time should we plan for?",
    a: "Standard sizes ship from stock where available; moulded-to-order sets depend on tool availability and quantity. Ask for a dated schedule with the quotation rather than a range — we will give you one.",
  },
  {
    q: "Can it be cut or drilled on site?",
    a: "Grating panels are cut on site with a diamond blade and the cut edges sealed with the resin kit supplied. Covers and frames should not be cut — tell us the dimension and we will mould it.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Resources                                                                   */
/* -------------------------------------------------------------------------- */

export const resources = [
  { title: "Product datasheet pack", kind: "PDF", note: "Dimensions, load classes and frame details for every range.", href: "#" },
  { title: "Installation & bedding detail", kind: "PDF", note: "Mortar specification, frame support and curing times.", href: "#" },
  { title: "Load class selector", kind: "Guide", note: "Choosing A15 to F900 from the cover's position in the road.", href: "#" },
  { title: "Chemical resistance chart", kind: "PDF", note: "Resin system against common process chemicals.", href: "#" },
  { title: "CAD block library", kind: "DWG / DXF", note: "Plan and section blocks for drawing packages.", href: "#" },
  { title: "Specification clause text", kind: "DOCX", note: "Drop-in wording for tender documents.", href: "#" },
] as const;
