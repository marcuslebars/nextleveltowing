{
  // Mobile menu
  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Request form
  const form = document.getElementById('req'), msg = document.getElementById('f-msg');
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const show = t => { msg.textContent = t; msg.classList.add('show'); };
    const need = ['f-name', 'f-phone', 'f-from'].filter(id => !document.getElementById(id).value.trim());
    if (need.length) { show('Please add your name, phone and pick-up location.'); document.getElementById(need[0]).focus(); return; }
    const v = id => document.getElementById(id).value.trim();
    const body = [['Name', 'f-name'], ['Phone', 'f-phone'], ['Service', 'f-service'], ['Pick-up', 'f-from'], ['Drop-off', 'f-to'],
      ['Vehicle', 'f-vehicle'], ['When', 'f-when'], ['Notes', 'f-notes']].map(([k, id]) => k + ': ' + v(id)).join('\n');
    const to = form.dataset.email;
    location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Tow request: ' + v('f-service') + ' – ' + v('f-from')) + '&body=' + encodeURIComponent(body);
    show('Your email app should open with the request filled in. If it doesn’t, email ' + to + ' or call (416) 845-0844.');
  });
}
