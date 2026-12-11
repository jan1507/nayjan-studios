(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Menü öffnen');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Menü öffnen');
      }
    });
  }

  const year = document.getElementById('jahr');
  if (year) year.textContent = new Date().getFullYear();

  const packageSelect = document.getElementById('paket');
  document.querySelectorAll('[data-paket]').forEach((button) => {
    button.addEventListener('click', () => {
      if (packageSelect) packageSelect.value = button.dataset.paket;
    });
  });

  const form = document.getElementById('kontaktformular');
  const status = document.getElementById('formular-status');

  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const subject = encodeURIComponent('Projektanfrage NAYJAN Studios – ' + formData.get('leistung'));
      const message = [
        'Name: ' + formData.get('name'),
        'E-Mail: ' + formData.get('email'),
        'Leistung: ' + formData.get('leistung'),
        'Paket: ' + formData.get('paket'),
        '',
        'Projektbeschreibung:',
        formData.get('nachricht')
      ].join('\n');

      status.textContent = 'Dein E-Mail-Programm wird geöffnet. Bitte prüfe die vorbereitete Nachricht und sende sie anschließend ab.';
      status.classList.add('is-visible');

      window.location.href = 'mailto:kontakt@nayjan.com?subject=' + subject + '&body=' + encodeURIComponent(message);
    });
  }
})();