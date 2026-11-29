const monthly = ["World Bank, Oct 2026 average", "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Pink-Sheet-November-2026.pdf"];
const yard = ["D&D Scrap Metal, Houston, Nov 24 2026", "https://dndscrapmetal.com/current-market-prices/"];
const precious = ["MetalpriceAPI, Nov 28 2026", "https://metalpriceapi.com/"];
const referencePrices = {
  XAU: [3653.65, "USD / troy ounce", ...precious],
  XAG: [43.73, "USD / troy ounce", ...precious],
  XPT: [1330.73, "USD / troy ounce", ...precious],
  XPD: [893.51, "USD / troy ounce", ...precious],
  XCU: [14508, "USD / metric ton", ...monthly],
  ALU: [3061, "USD / metric ton", ...monthly],
  NI: [15436, "USD / metric ton", ...monthly],
  PB: [1860, "USD / metric ton", ...monthly],
  ZNC: [3818, "USD / metric ton", ...monthly],
  IRON: [90.8, "USD / dry metric ton (62% Fe)", ...monthly],
  BR: [2.75, "USD / lb (yellow brass scrap)", ...yard],
  SS: [0.44, "USD / lb (304 stainless scrap)", ...yard]
};

const METALPRICE_API_SYMBOLS = {
  XAU: { symbol: "XAU", name: "Gold", unit: "USD / troy ounce" },
  XAG: { symbol: "XAG", name: "Silver", unit: "USD / troy ounce" },
  XPT: { symbol: "XPT", name: "Platinum", unit: "USD / troy ounce" },
  XPD: { symbol: "XPD", name: "Palladium", unit: "USD / troy ounce" },
  XCU: { symbol: "XCU", name: "Copper", unit: "USD / market unit" },
  ALU: { symbol: "ALU", name: "Aluminum", unit: "USD / market unit" },
  NI: { symbol: "NI", name: "Nickel", unit: "USD / market unit" },
  PB: { symbol: "PB", name: "Lead", unit: "USD / market unit" },
  ZNC: { symbol: "ZNC", name: "Zinc", unit: "USD / market unit" },
  IRON: { symbol: "IRON", name: "Iron Ore", unit: "USD / market unit" },
  BR: { symbol: "BR", name: "Brass", unit: "USD / market unit" },
  SS: { symbol: "SS", name: "Stainless Steel", unit: "USD / market unit" }
};
