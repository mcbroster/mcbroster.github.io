const camFlash = document.querySelector('#flash');
const booth = document.querySelector('#theBooth');
const strip = document.querySelector('#strip');

booth?.addEventListener('click', (event) => {
  camFlash?.classList.add('flash-active');
  strip?.classList.add('move-down');

  setTimeout(function() {strip?.classList.add('expand');}, 1000);
});