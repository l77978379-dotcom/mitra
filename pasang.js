// Membuat aplikasi bisa di-install (hanya berjalan di alamat https, misalnya GitHub Pages).
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
let ajakan = null;
const tombolPasang = () => document.querySelectorAll('.pasang');
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  ajakan = e;
  tombolPasang().forEach(b => b.hidden = false);
});
tombolPasang().forEach(b => b.addEventListener('click', async () => {
  if (!ajakan) return;
  ajakan.prompt();
  await ajakan.userChoice;
  ajakan = null;
  tombolPasang().forEach(x => x.hidden = true);
}));
window.addEventListener('appinstalled', () => tombolPasang().forEach(b => b.hidden = true));
