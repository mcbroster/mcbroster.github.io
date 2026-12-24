const camFlash = document.querySelector('#flash');
const booth = document.querySelector('#theBooth');
const strip = document.querySelector('#strip');
const background = document.querySelector('#focus');

booth?.addEventListener('click', (event) => {
  camFlash?.classList.add('flash-active');
  strip?.classList.add('move-down');

  setTimeout(function() {
    background?.classList.add('focus-active');
    strip?.classList.add('expand');
  }, 1000);
});