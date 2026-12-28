import { createOptimizedPicture } from '../../scripts/aem.js';

function card(post) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = post.path;
  if (post.image) {
    a.append(createOptimizedPicture(post.image, post.title, false, [{ width: '750' }]));
  }
  const title = document.createElement('h3');
  title.textContent = post.title;
  const meta = document.createElement('p');
  meta.className = 'blog-list-date';
  meta.textContent = post.date;
  const desc = document.createElement('p');
  desc.textContent = post.description;
  a.append(title, meta, desc);
  li.append(a);
  return li;
}

export default async function decorate(block) {
  const link = block.querySelector('a[href]');
  const source = new URL(link ? link.href : '/blog/query-index.json', window.location).pathname;
  const max = Number(block.textContent.match(/\d+/)?.[0] || 6);
  block.textContent = '';

  const resp = await fetch(source);
  if (!resp.ok) return;
  const { data } = await resp.json();

  const posts = data
    .filter((post) => post.path.startsWith('/blog/'))
    .filter((post) => !(post.robots || '').includes('noindex'))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, max);

  const ul = document.createElement('ul');
  ul.append(...posts.map(card));
  block.append(ul);
}
