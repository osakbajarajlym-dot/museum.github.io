
const searchInput = document.querySelector('[data-deity-search]');
const searchStatus = document.querySelector('[data-search-status]');
const deityCards = document.querySelectorAll('.deity-card');

if (searchInput && searchStatus && deityCards.length > 0) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLocaleLowerCase('ru');
    let visibleCount = 0;

    deityCards.forEach((card) => {
      const cardText = card.textContent.toLocaleLowerCase('ru');
      const matches = cardText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    if (query === '') {
      searchStatus.textContent = 'Показаны все персонажи';
    } else if (visibleCount === 0) {
      searchStatus.textContent = 'Ничего не найдено. Попробуйте другое имя.';
    } else {
      searchStatus.textContent = `Найдено персонажей: ${visibleCount}`;
    }
  });
}



const mythCards = document.querySelectorAll('.myth-card');

mythCards.forEach((card) => {
  card.addEventListener('click', () => {
    const isFlipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-expanded', String(isFlipped));
  });
});
