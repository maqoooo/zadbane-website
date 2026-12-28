{
  // kalendarz: otwiera się na bieżącym miesiącu
  const guziki = [...document.querySelectorAll('.pasy button')], miesiace = [...document.querySelectorAll('.miesiac')];
  const pokaz = n => {
    guziki.forEach((g, i) => g.setAttribute('aria-pressed', i === n));
    miesiace.forEach((m, i) => m.hidden = i !== n);
  };
  guziki.forEach((g, i) => g.addEventListener('click', () => pokaz(i)));
  pokaz(new Date().getMonth());
}
