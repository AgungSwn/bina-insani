export const dynamic = "force-static";

function gedung() {
  const W = 1200, H = 620, x0 = 90, x1 = 1110, top = 110, fh = 105, floors = 4, tx = 575, tw = 130;
  const s = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">`,
    `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0F2"/><stop offset="1" stop-color="#F4ECDF"/></linearGradient>`,
    `<pattern id="lat" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#A8895F"/><path d="M0 7L7 0L14 7L7 14Z" fill="none" stroke="#7E6440" stroke-width="2"/><circle cx="7" cy="7" r="1.6" fill="#D9C29C"/></pattern></defs>`,
    `<rect width="${W}" height="${H}" fill="url(#sky)"/><rect y="560" width="${W}" height="60" fill="#B9B3AA"/>`,
    `<rect x="${x0 - 20}" y="${top - 22}" width="${x1 - x0 + 40}" height="26" fill="#FFFFFF" stroke="#E3D7C6"/>`,
    `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${fh * floors + 30}" fill="#EFE6D8"/>`,
    `<rect x="${x0}" y="${top + fh * floors - 20}" width="${x1 - x0}" height="50" fill="#9C7F78"/>`];
  for (let f = 0; f < floors; f++) {
    const y = top + f * fh;
    for (let i = 0; i < 12; i++) {
      const wx = x0 + 20 + i * 84;
      if (wx > 560 && wx < 700) continue;
      s.push(`<rect x="${wx}" y="${y + 14}" width="54" height="56" fill="#4A443D" rx="2"/><path d="M${wx + 27} ${y + 14}V${y + 70}M${wx} ${y + 34}H${wx + 54}" stroke="#6B645B" stroke-width="3"/>`);
    }
    for (let i = 0; i < 13; i++) s.push(`<rect x="${x0 + i * 85 - 4}" y="${y}" width="10" height="${fh}" fill="#8E726A"/>`);
    if (f < floors - 1) {
      const by = y + fh - 30;
      s.push(`<rect x="${x0 - 6}" y="${by}" width="${x1 - x0 + 12}" height="44" fill="#FFFFFF"/>`);
      for (let i = 0; i < 12; i++) s.push(`<rect x="${x0 + i * 85 + 4}" y="${by + 6}" width="76" height="32" fill="#F1E8DA"/>`);
    }
  }
  s.push(`<rect x="${tx}" y="${top - 60}" width="${tw}" height="${fh * floors + 90}" fill="#8E726A"/>`,
    `<path d="M${tx - 8} ${top - 50} Q${tx + tw / 2} ${top - 110} ${tx + tw + 8} ${top - 50}Z" fill="#FFFFFF"/>`,
    `<path d="M${tx + 22} ${top + 250} V${top - 10} Q${tx + tw / 2} ${top - 50} ${tx + tw - 22} ${top - 10} V${top + 250}Z" fill="url(#lat)" stroke="#FFFFFF" stroke-width="5"/>`,
    `<rect x="${tx + 12}" y="${top + 262}" width="${tw - 24}" height="80" fill="#F4ECDF" stroke="#FFFFFF" stroke-width="5"/>`,
    `<path d="M${tx + tw / 2} ${top + 272} l22 14 -6 30 -32 0 -6 -30Z" fill="#fff" stroke="#EE8A2E" stroke-width="3"/>`,
    `<text x="${tx + tw / 2}" y="${top + 334}" font-family="sans-serif" font-size="11" font-weight="700" fill="#8C4FA8" text-anchor="middle">BINA INSANI</text>`,
    `<rect x="${tx + 22}" y="${top + 352}" width="${tw - 44}" height="${fh * floors - 332}" fill="url(#lat)" stroke="#FFFFFF" stroke-width="5"/>`);
  for (const [cx, cy, r] of [[40, 520, 70], [1170, 500, 80], [20, 450, 50]]) s.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#7FA36B" opacity=".75"/>`);
  s.push("</svg>");
  return s.join("");
}

export function GET() {
  return new Response(gedung(), { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
}
