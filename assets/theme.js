(function () {
  const themes = ['summer', 'seaglass', 'sunset', 'sand'];
  let saved = 'summer';
  try {
    const value = localStorage.getItem('learning-lab-theme');
    if (themes.includes(value)) saved = value;
  } catch (_) {}

  document.documentElement.dataset.theme = saved;

  function connectPicker() {
    document.querySelectorAll('[data-theme-select]').forEach((select) => {
      select.value = saved;
      select.addEventListener('change', () => {
        const theme = themes.includes(select.value) ? select.value : 'summer';
        document.documentElement.dataset.theme = theme;
        document.querySelectorAll('[data-theme-select]').forEach((item) => { item.value = theme; });
        try { localStorage.setItem('learning-lab-theme', theme); } catch (_) {}
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', connectPicker);
  } else {
    connectPicker();
  }
})();
