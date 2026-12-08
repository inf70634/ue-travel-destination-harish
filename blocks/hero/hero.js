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

  const title = block.querySelector('.hero-title');
  if (title && !document.querySelector('main h1')) {
    const heading = title.querySelector('h1, h2, h3, h4, h5, h6') || title.querySelector('p');
    if (heading && heading.tagName !== 'H1') {
      const h1 = document.createElement('h1');
      h1.replaceChildren(...heading.childNodes);
      heading.replaceWith(h1);
    }
  }

  const heroImage = block.querySelector('.hero-image img');
  if (heroImage) heroImage.fetchPriority = 'high';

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
