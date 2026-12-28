import { fetchPlaceholders } from '../../scripts/placeholders.js';

function storeCard(store) {
  const li = document.createElement('li');
  li.className = 'store-locator-card';
  const name = document.createElement('h3');
  name.textContent = store.Name;
  const address = document.createElement('p');
  address.textContent = `${store.Address}, ${store.City}`;
  const hours = document.createElement('p');
  hours.className = 'store-locator-hours';
  hours.textContent = store.Hours;
  const phone = document.createElement('a');
  phone.href = `tel:${store.Phone.replace(/[^+\d]/g, '')}`;
  phone.textContent = store.Phone;
  li.append(name, address, hours, phone);
  return li;
}

export default async function decorate(block) {
  const link = block.querySelector('a[href]');
  const source = new URL(link ? link.href : '/stores.json', window.location).pathname;
  block.textContent = '';

  const { lang } = document.documentElement;
  const ph = await fetchPlaceholders(lang === 'en' ? 'default' : `/${lang}`);

  const resp = await fetch(source);
  if (!resp.ok) {
    block.textContent = ph.storeUnavailable || 'Store list is not available right now.';
    return;
  }
  const { data } = await resp.json();

  const label = document.createElement('label');
  label.textContent = ph.chooseCity || 'Choose a city';
  const select = document.createElement('select');
  label.append(select);
  const cities = [...new Set(data.map((s) => s.City))].sort();
  [ph.allCities || 'All cities', ...cities].forEach((city, i) => {
    const option = document.createElement('option');
    option.value = i === 0 ? '' : city;
    option.textContent = city;
    select.append(option);
  });

  const list = document.createElement('ul');
  const render = () => {
    const stores = data.filter((s) => !select.value || s.City === select.value);
    list.replaceChildren(...stores.map(storeCard));
  };
  select.addEventListener('change', render);
  render();

  block.append(label, list);
}
