/* global WebImporter */

const createHero = (main, document) => {
  const teaser = main.querySelector('.cmp-teaser');
  if (!teaser) return;
  const cell = document.createElement('div');
  const img = teaser.querySelector('.cmp-teaser__image img');
  const title = teaser.querySelector('.cmp-teaser__title');
  const desc = teaser.querySelector('.cmp-teaser__description');
  [img, title, desc].filter(Boolean).forEach((el) => cell.append(el));
  const table = WebImporter.DOMUtils.createTable([['Hero'], [cell]], document);
  teaser.replaceWith(table);
};

const createMetadata = (main, document) => {
  const meta = {};
  const title = document.querySelector('title');
  if (title) meta.Title = title.textContent.replace(/ \| MySite Coffee$/, '').trim();
  const desc = document.querySelector('meta[name="description"]');
  if (desc) meta.Description = desc.content;
  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) {
    const img = document.createElement('img');
    img.src = ogImage.content;
    meta.Image = img;
  }
  main.append(WebImporter.Blocks.getMetadataBlock(document, meta));
};

export default {
  transformDOM: ({ document }) => {
    const main = document.querySelector('main') || document.body;
    WebImporter.DOMUtils.remove(main, [
      'header',
      'footer',
      '.cmp-breadcrumb',
      '.cookie-banner',
      '.experiencefragment',
    ]);
    createHero(main, document);
    createMetadata(main, document);
    return main;
  },

  generateDocumentPath: ({ url }) => {
    const path = new URL(url).pathname
      .replace(/^\/content\/mysite\/en/, '')
      .replace(/\.html$/, '')
      .replace(/\/$/, '');
    return WebImporter.FileUtils.sanitizePath(path === '/about-us' ? '/about' : path);
  },
};
