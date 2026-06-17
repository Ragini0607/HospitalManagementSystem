function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');
    const tabs = ['home','doctors','appointment','emergency','contact'];
    const idx = tabs.indexOf(name);
    if (idx > -1) document.querySelectorAll('.nav-link')[idx].classList.add('active');
    window.scrollTo(0, 0);
  }