// رسم بياني بسيط (SVG) بدون أي مكتبات خارجية — لعرض التوفير الشهري عبر الزمن

function renderSavingsChart(containerEl, points) {
  const width = 640;
  const height = 200;
  const padding = { top: 16, right: 16, bottom: 28, left: 16 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const maxVal = Math.max(1, ...points.map((p) => p.value));
  const stepX = points.length > 1 ? innerW / (points.length - 1) : 0;

  const coords = points.map((p, i) => {
    const x = padding.left + stepX * i;
    const y = padding.top + innerH - (p.value / maxVal) * innerH;
    return { x, y, ...p, label: t(`month_${p.monthKey}`) };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${padding.top + innerH} L${coords[0].x.toFixed(1)},${padding.top + innerH} Z`;

  const dots = coords
    .map(
      (c, i) => `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${i === coords.length - 1 ? 5 : 3.5}"
        class="chart-dot ${i === coords.length - 1 ? "chart-dot-current" : ""}">
        <title>${c.label}: ${c.value.toFixed(2)} ر.س</title>
      </circle>`
    )
    .join("");

  const labels = coords
    .map(
      (c) => `<text x="${c.x.toFixed(1)}" y="${height - 6}" text-anchor="middle" class="chart-label">${c.label}</text>`
    )
    .join("");

  containerEl.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--teal-500)" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="var(--teal-500)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#chartFill)" stroke="none"/>
      <path d="${linePath}" fill="none" stroke="var(--teal-600)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}
      ${labels}
    </svg>
  `;
}
