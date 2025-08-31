// Handle menu toggle
function toggleMenu() {
  document.getElementById('side-menu').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('active');
}
function closeMenu() {
  document.getElementById('side-menu').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  if(menuBtn){
    menuBtn.addEventListener('click', toggleMenu);
  }
  const overlay = document.getElementById('overlay');
  if(overlay){
    overlay.addEventListener('click', closeMenu);
  }
  // Dropdowns
  document.querySelectorAll('.dropdown-header').forEach(header => {
    header.addEventListener('click',function(e){
      this.parentNode.classList.toggle('open');
    });
  });
});