const PARTS = ["hero-image", "hero-title", "hero-cta-primary"];

export default function decorate(block) {
  [...block.children].forEach((row, index) => {
    if (PARTS[index]) row.classList.add(PARTS[index]);
  });
}
