// Wide screens: one phone stays in view, and each part you scroll to lights its
// ear and shows its screen. Without this script every part shows its own phone.
const stage = document.querySelector('.stage');
const show = stage.querySelector('.show');
const steps = [...document.querySelectorAll('.step')];
const ears = [...stage.querySelectorAll('.stagefan a')];
const phones = steps.map((step) => {
  const phone = step.querySelector('.phone').cloneNode(true);
  phone.setAttribute('aria-hidden', 'true');
  phone.querySelectorAll('img').forEach((img) => { img.alt = ''; });
  show.append(phone);
  return phone;
});
stage.hidden = false;
document.querySelector('.story').classList.add('live');

function open(index) {
  steps.forEach((step, i) => step.classList.toggle('on', i === index));
  phones.forEach((phone, i) => phone.classList.toggle('on', i === index));
  ears.forEach((ear, i) => {
    ear.classList.toggle('lit', i <= index);
    if (i === index) ear.setAttribute('aria-current', 'true');
    else ear.removeAttribute('aria-current');
  });
}
open(0);
// The part that crosses the middle of the window.
const watch = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) open(steps.indexOf(entry.target));
}, { rootMargin: '-50% 0px -50% 0px' });
steps.forEach((step) => watch.observe(step));
