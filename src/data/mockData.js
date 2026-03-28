// Mock auction and wallet data
// --- MOCK DATA ---
export const MOCK_CARDS = [
  { id: 1, name: "Mew EX-Holo #014", set: "PCP 25th Anniversary Ed.", rarity: "Gem MT 10", image: IMG_MEW, price: 203, seller: "55Do...Psny", source: "Phygital", spotsTotal: 99, spotsSold: 87, endsAt: Date.now() + 1800000, color: "#161886", link: "https://www.phygitals.com/card/2FoswJxHsMnxEq2EztSWWA29GeeBstgnuqXW7dfDXpUc", grade: "PSA 10", cert: "102391734", language: "Japanese", year: 2021 },
  { id: 2, name: "Pikachu SM162 PSA 9", set: "SM Black Star Promo", rarity: "Promo", image: "⚡", price: 200, seller: "9VYa...QYNT", source: "Phygital", spotsTotal: 99, spotsSold: 99, endsAt: Date.now() + 300000, color: "#4f83c5", link: "https://www.phygitals.com/card/2019-pokemon-sm-black-star-promo-axvrdt" },
  { id: 3, name: "Articuno Holo 1st Ed PSA 8", set: "Fossil", rarity: "Rare Holo", image: "❄️", price: 510, seller: "4ZFf...nTPC", source: "Phygital", spotsTotal: 99, spotsSold: 45, endsAt: Date.now() + 43200000, color: "#4f83c5", link: "https://www.phygitals.com/card/1999-pokemon-fossil-1st-ed-2-ar-ldkkjq" },
  { id: 4, name: "Dragonite Holo 1st Ed PSA 8", set: "Fossil", rarity: "Rare Holo", image: "🐉", price: 1326, seller: "3x7i...n9gq", source: "Phygital", spotsTotal: 99, spotsSold: 72, endsAt: Date.now() + 7200000, color: "#161886", link: "https://www.phygitals.com/card/Hw6rsy275nsX13oV7cBcKoTRyjsFCtUrvtHdghJVbJQx" },
  { id: 5, name: "Nidoking Rev Holo #31", set: "Legendary Collection", rarity: "Gem Mint 10", image: IMG_NIDOKING, price: 580, seller: "6017...8007", source: "CollectorCrypt", spotsTotal: 99, spotsSold: 34, endsAt: Date.now() + 64800000, color: "#161886", link: "", grade: "CGC 10", cert: "6017008007", language: "English", year: 2002 },
  { id: 6, name: "Blastoise Base Set PSA 8", set: "Base Set", rarity: "Rare Holo", image: "🐢", price: 460, seller: "f087...69a6", source: "Courtyard", spotsTotal: 99, spotsSold: 91, endsAt: Date.now() + 900000, color: "#2196a8", link: "https://courtyard.io/asset/f087891526a11206db29b5a8f51c70f21320c496f324af007fa3d3b97d9f69a6" },
  { id: 7, name: "Gacha Pull PSA 9", set: "CollectorCrypt Vault", rarity: "Graded", image: "🎰", price: 150, seller: "GBFR...oA11", source: "CollectorCrypt", spotsTotal: 99, spotsSold: 18, endsAt: Date.now() + 72000000, color: "#161886", link: "https://collectorcrypt.com/assets/solana/GBFRNMbQyjsTTZYqGaCEwng12SdUu8rxArZhGS5goA11" },
  { id: 8, name: "Vaulted Card PSA 10", set: "CollectorCrypt Vault", rarity: "Gem Mint", image: "💎", price: 890, seller: "GcT7...FhDL", source: "CollectorCrypt", spotsTotal: 99, spotsSold: 63, endsAt: Date.now() + 28800000, color: "#4f83c5", link: "https://collectorcrypt.com/assets/solana/GcT7zmB3dUABPWEadctouiZeqyC4U6UZ2RYB4CahFhDL" },
];

export const SOURCES = ["All", "Phygital", "CollectorCrypt", "Courtyard"];
export const SORT_OPTIONS = ["Ending Soon", "Most Spots Sold", "Price: Low", "Price: High", "Newest"];

