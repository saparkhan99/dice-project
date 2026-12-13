// Copy the BibTeX entry to the clipboard.
function copyBibTeX() {
  const code = document.getElementById('bibtex-code');
  const label = document.querySelector('.copy-bibtex-btn .copy-text');
  const done = () => { label.textContent = 'Copied'; setTimeout(() => { label.textContent = 'Copy'; }, 2000); };
  navigator.clipboard.writeText(code.textContent).then(done).catch(() => {
    const t = document.createElement('textarea');
    t.value = code.textContent; document.body.appendChild(t); t.select();
    document.execCommand('copy'); document.body.removeChild(t); done();
  });
}

// Qualitative carousel: one video at a time; only the visible one plays.
let qualIndex = 0;
function qualShow(k) {
  const slides = document.querySelectorAll('#qual-carousel .slide');
  const dots = document.querySelectorAll('#qual-carousel .carousel-dots button');
  qualIndex = (k + slides.length) % slides.length;
  slides.forEach((s, i) => {
    const v = s.querySelector('video');
    s.classList.toggle('is-active', i === qualIndex);
    if (i === qualIndex) { v.currentTime = 0; v.play().catch(() => {}); } else { v.pause(); }
  });
  dots.forEach((d, i) => d.classList.toggle('is-active', i === qualIndex));
}
function qualStep(d) { qualShow(qualIndex + d); }
document.addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('#qual-carousel .carousel-dots');
  if (!box) return;
  document.querySelectorAll('#qual-carousel .slide').forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', 'Video ' + (i + 1)); b.onclick = () => qualShow(i);
    box.appendChild(b);
  });
  qualShow(0);
});
