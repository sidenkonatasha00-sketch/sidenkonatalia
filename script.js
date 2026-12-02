const legalDialog = document.querySelector('#legal-dialog');
document.querySelector('[data-open-legal]').addEventListener('click', () => legalDialog.showModal());
document.querySelector('[data-close-legal]').addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', (event) => {
  if (event.target !== legalDialog) return;
  const bounds = legalDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) legalDialog.close();
});
