const REVEAL_SELECTOR = [
  '.shopify-section .hero__content-wrapper > *',
  '.shopify-section .product-card',
  '.shopify-section .collection-card',
  '.shopify-section .featured-blog-posts-card',
  '.shopify-section main .section',
  'main .shopify-section > .hero-wrapper',
].join(', ');

const VISIBLE_CLASS = 'is-visible';
const READY_CLASS = 'reveal-on-scroll';

let observer;

function markVisible(element) {
  element.classList.add(VISIBLE_CLASS);
}

function observeElements(root = document) {
  const elements = root.querySelectorAll(REVEAL_SELECTOR);

  elements.forEach((element, index) => {
    if (element.classList.contains(READY_CLASS) || element.closest('#header-group')) {
      return;
    }

    element.classList.add(READY_CLASS);
    element.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 70}ms`);

    if (!observer) {
      markVisible(element);
      return;
    }

    observer.observe(element);
  });
}

function setupObserver() {
  if (observer) {
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    observer = null;
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        markVisible(entry.target);
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: '0px 0px -12% 0px',
      threshold: 0.12,
    }
  );
}

function initAnimations(root = document) {
  setupObserver();
  observeElements(root);
}

document.addEventListener('DOMContentLoaded', () => initAnimations());
document.addEventListener('shopify:section:load', (event) => initAnimations(event.target));
window.addEventListener('pageshow', () => initAnimations());
