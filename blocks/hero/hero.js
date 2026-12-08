const PARTS = [
  'hero-image',
  'hero-eyebrow',
  'hero-title',
  'hero-description',
  'hero-cta-primary',
  'hero-cta-secondary',
];

export default function decorate(block) {
  [...block.children].forEach((row, index) => {
    if (PARTS[index]) row.classList.add(PARTS[index]);
  });

  const ctaRows = [...block.children].filter((row) => (
    row.classList.contains('hero-cta-primary')
    || row.classList.contains('hero-cta-secondary')
  ));
  if (ctaRows.length > 1) {
    const ctaGroup = document.createElement('div');
    ctaGroup.className = 'hero-cta-group';
    ctaRows[0].before(ctaGroup);
    ctaRows.forEach((row) => ctaGroup.append(row));
  }
}
