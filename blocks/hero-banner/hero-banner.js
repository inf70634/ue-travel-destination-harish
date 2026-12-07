const CONTENT_PARTS = [
  'hero-image',
  'hero-eyebrow',
  'hero-title',
  'hero-description',
  'hero-cta-primary',
  'hero-cta-secondary',
];

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const [imageRow, contentRow] = [...block.children];

  imageRow?.classList.add('hero-image');
  contentRow?.classList.add('hero-content');

  const content = contentRow?.firstElementChild;
  if (content) {
    [...content.children].forEach((part, index) => {
      if (CONTENT_PARTS[index]) part.classList.add(CONTENT_PARTS[index]);
    });
  }
}
