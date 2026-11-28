try {
  var p = new URLSearchParams(window.location.search).get('theme');
  if (p === 'light') {
    document.documentElement.classList.remove('dark');
  } else if (p === 'dark') {
    document.documentElement.classList.add('dark');
  }
} catch (e) {}
