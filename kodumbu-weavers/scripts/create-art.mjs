import { mkdir, writeFile } from "node:fs/promises";

const dir = new URL("../public/images/", import.meta.url);
await mkdir(dir, { recursive: true });

function weaveSvg({ bg, warp, weft, accent, label }) {
  const lines = Array.from({ length: 26 }, (_, index) => {
    const x = 40 + index * 28;
    return `<path d="M${x} 20 C ${x + 12} 170, ${x - 12} 330, ${x + 6} 520" stroke="${warp}" stroke-width="8" fill="none" opacity="0.8"/><path d="M${x + 14} 20 C ${x + 2} 170, ${x + 26} 330, ${x + 20} 520" stroke="${warp}" stroke-width="3" fill="none" opacity="0.45"/>`;
  }).join("");
  const bands = Array.from({ length: 17 }, (_, index) => {
    const y = 52 + index * 28;
    const indent = index % 3 === 0 ? 26 : 0;
    return `<rect x="${20 + indent}" y="${y}" width="${760 - indent * 2}" height="${index % 4 === 0 ? 18 : 10}" rx="6" fill="${index % 4 === 0 ? accent : weft}" opacity="${index % 4 === 0 ? 0.55 : 0.38}"/>`;
  }).join("");
  const motifs = Array.from({ length: 7 }, (_, index) => {
    const cx = 110 + index * 98;
    const cy = 120 + (index % 2) * 270;
    return `<path d="M${cx} ${cy - 44} L${cx + 34} ${cy} L${cx} ${cy + 44} L${cx - 34} ${cy} Z" fill="none" stroke="${accent}" stroke-width="6" opacity="0.75"/><circle cx="${cx}" cy="${cy}" r="10" fill="${warp}" opacity="0.6"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" role="img" aria-label="${label}"><rect width="800" height="560" rx="28" fill="${bg}"/>${bands}${lines}${motifs}<rect x="18" y="18" width="764" height="524" rx="20" fill="none" stroke="${accent}" stroke-width="2" opacity="0.35"/></svg>`;
}

const images = [
  { name: "hero-loom.svg", bg: "#E7EDF1", warp: "#71889B", weft: "#B9CBD5", accent: "#B99CB6", label: "Pastel handloom textile threads" },
  { name: "collection-blue.svg", bg: "#E4EBF2", warp: "#617E96", weft: "#AFC3D6", accent: "#E0B8A8", label: "Blue woven saree" },
  { name: "collection-rose.svg", bg: "#F3E6E7", warp: "#A87580", weft: "#E2BFC3", accent: "#9FB4A8", label: "Rose woven textile" },
  { name: "collection-sage.svg", bg: "#E8EFE8", warp: "#78937D", weft: "#C0D2C0", accent: "#BCA3C2", label: "Sage woven textile" },
  { name: "collection-lilac.svg", bg: "#ECE8F2", warp: "#887FA4", weft: "#CDC5DD", accent: "#B7C9B4", label: "Lilac woven textile" },
  { name: "loom-detail.svg", bg: "#F0EDE4", warp: "#8E8774", weft: "#D5CCB8", accent: "#A7B8C2", label: "Close view of a handloom" },
  { name: "weaver-hands.svg", bg: "#E9E1E6", warp: "#8F7384", weft: "#D5BFCB", accent: "#9DB3A3", label: "Weaver hands at the loom" },
  { name: "cooperative.svg", bg: "#E6EEEB", warp: "#6F8B80", weft: "#B7CCBF", accent: "#C0A9BB", label: "Weavers cooperative gathering" },
];

for (const image of images) {
  await writeFile(new URL(image.name, dir), weaveSvg(image), "utf8");
}

console.log(`Created ${images.length} illustrations in public/images`);
