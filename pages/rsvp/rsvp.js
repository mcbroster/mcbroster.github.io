const camFlash = document.querySelector('#flash');
const booth = document.querySelector('#theBooth');

booth?.addEventListener('click', (event) => {
  console.log('Clicked coordinates:', event.clientX, event.clientY);
  
  camFlash?.classList.add('flash-active');
});