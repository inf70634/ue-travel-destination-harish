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
}
