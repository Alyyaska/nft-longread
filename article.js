const progress = document.querySelector('#reading-progress');
const links = [...document.querySelectorAll('#toc a')];
const chapters = links.map(link => document.querySelector(link.hash));
let currentLink;
let pending = false;

function updateReadingPosition() {
  pending = false;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progress.style.transform = `scaleX(${ratio})`;

  const currentChapter = chapters.findLast(chapter => chapter.getBoundingClientRect().top <= 130);
  const nextLink = links[chapters.indexOf(currentChapter)];
  if (nextLink === currentLink) return;
  currentLink?.removeAttribute('aria-current');
  nextLink?.setAttribute('aria-current', 'location');
  currentLink = nextLink;
}

function scheduleReadingPosition() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateReadingPosition);
}

window.addEventListener('scroll', scheduleReadingPosition, { passive: true });
window.addEventListener('resize', scheduleReadingPosition);
updateReadingPosition();

const button = document.querySelector('#transfer-button');
const owner = document.querySelector('#owner-value');
let transferred = false;

button.addEventListener('click', () => {
  transferred = !transferred;
  owner.textContent = transferred ? 'Адрес команды Б' : 'Адрес команды А';
  owner.parentElement.classList.toggle('changed', transferred);
  button.textContent = transferred ? 'Вернуть исходное состояние' : 'Передать токен команде Б';
});
