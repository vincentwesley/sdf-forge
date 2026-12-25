// apply the saved theme before the first paint (no dark flash for light-theme users)
try {
  let t = JSON.parse(localStorage.getItem('sdf-forge:prefs') || '{}').theme;
  if (t !== 'dark' && t !== 'light')
    t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
} catch {
  // storage blocked or prefs unreadable: keep the default theme
}
