const camFlash = document.querySelector<HTMLDivElement>('#flash');
const booth = document.querySelector<HTMLDivElement>('#theBooth');

booth?.addEventListener('click', (event: MouseEvent) => {
  console.log('Clicked coordinates:', event.clientX, event.clientY);
  
  camFlash?.classList.add('flash-active');
});