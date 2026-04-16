
export function getInitials(name) {
  if (!name?.trim()) return "CV";
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join("");
}

export function hexToRgb(hex = "#000000") {
  return hex
    .replace("#", "")
    .match(/.{2}/g)
    .map((x) => parseInt(x, 16))
    .join(", ");
}
