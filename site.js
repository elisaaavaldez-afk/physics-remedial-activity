const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  const setMenuOpen = open => {
    navLinks.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  };

  menuButton.addEventListener('click', () =>
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true')
  );
  navLinks.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => setMenuOpen(false))
  );
}

document.querySelectorAll('[data-filter-input]').forEach(input => {
  const area = input.closest('[data-filter-area]');
  if (!area) return;

  const items = [...area.querySelectorAll('[data-filter-item]')];
  const emptyMessage = area.querySelector('[data-filter-empty]');

  const filterItems = () => {
    const query = input.value.trim().toLocaleLowerCase();
    items.forEach(item => {
      item.hidden = !item.textContent.toLocaleLowerCase().includes(query);
    });

    area.querySelectorAll('.realm-section').forEach(section => {
      const sectionItems = section.querySelectorAll('[data-filter-item]');
      section.hidden = sectionItems.length > 0 && [...sectionItems].every(item => item.hidden);
    });

    if (emptyMessage) {
      emptyMessage.hidden = items.some(item => !item.hidden);
    }
  };

  input.addEventListener('input', filterItems);
});
