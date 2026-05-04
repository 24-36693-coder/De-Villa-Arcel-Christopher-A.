const TOTAL = 4; 
let current = 0;

/* ── Carousel ── */
function updateSlide() {
  const wrapper = document.getElementById('slides-wrapper');
  wrapper.style.transform = 'translateX(-' + (current * 100) + '%)';
  
  // Hide arrows when on hero slide (slide 0)
  const arrows = document.querySelectorAll('.slide-arrow');
  arrows.forEach(arrow => {
    arrow.style.display = current === 0 ? 'none' : 'block';
  });
  
  for (let i = 0; i < TOTAL; i++) {
    const t = document.getElementById('thumb-' + i);
    t.classList.toggle('active', i === current);
  }
}

function changeSlide(dir) {
  current = (current + dir + TOTAL) % TOTAL;
  updateSlide();
}

function goToSlide(index) {
  current = index;
  updateSlide();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', updateSlide);

/* ── Dropdowns ── */
const chevronDown = '<polyline points="6 9 12 15 18 9"></polyline>';
const chevronUp   = '<polyline points="18 15 12 9 6 15"></polyline>';

function togglePanel(name) {
  const panel  = document.getElementById('panel-'   + name);
  const btn    = document.getElementById('btn-'     + name);
  const icon   = document.getElementById('icon-'    + name);
  const other  = name === 'skills' ? 'contact' : 'skills';

  // Close the other panel
  document.getElementById('panel-' + other).classList.remove('open');
  document.getElementById('btn-'   + other).classList.remove('active');
  document.getElementById('btn-'   + other).setAttribute('aria-expanded', 'false');
  document.getElementById('icon-'  + other).innerHTML = chevronDown;

  const isOpen = panel.classList.toggle('open');
  btn.classList.toggle('active', isOpen);
  btn.setAttribute('aria-expanded', String(isOpen));
  icon.innerHTML = isOpen ? chevronUp : chevronDown;
}