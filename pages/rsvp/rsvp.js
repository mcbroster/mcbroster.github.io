const camFlash = document.querySelector('#flash');
const booth = document.querySelector('#theBooth');

booth?.addEventListener('click', (event) => {
  camFlash?.classList.add('flash-active');
});