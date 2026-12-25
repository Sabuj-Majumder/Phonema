/** Wraps the summary markup in a small, self-contained, print-friendly HTML document. */
export function summaryDocument(title: string, bodyHtml: string): string {
  const css = `
    body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #1d2329;
      line-height: 1.55; max-width: 46rem; margin: 2rem auto; padding: 0 1.25rem; }
    h1 { font-size: 1.6rem; margin: 0.25rem 0 0.5rem; }
    h2 { font-size: 1.15rem; margin: 1.75rem 0 0.5rem; padding-bottom: 0.25rem; border-bottom: 1px solid #d9d5cc; }
    .eyebrow { text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.75rem; color: #5a636d; margin: 0; }
    .summary-meta, .vocab-pos, .muted { color: #5a636d; }
    table { width: 100%; border-collapse: collapse; margin: 0.5rem 0; font-size: 0.95rem; }
    th, td { text-align: left; padding: 0.4rem 0.5rem; border-bottom: 1px solid #e4e0d8; vertical-align: top; }
    th { background: #f3f1ec; }
    .num { text-align: right; }
    dl div { margin-bottom: 0.6rem; }
    dt { font-weight: 600; }
    dd { margin: 0; }
    .summary-q { font-weight: 600; margin-bottom: 0.2rem; }
    @media print { body { margin: 0; } }
  `;
  const safeTitle = title.replace(/[<>&]/g, '');
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle}</title>
<style>${css}</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}
