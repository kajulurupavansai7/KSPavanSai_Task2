const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
    });
  });
}

const portrait = document.querySelector('.portrait');
if (portrait) {
  const backupPortrait = portrait.dataset.fallbackSrc;
  const showPortraitFallback = () => {
    portrait.hidden = true;
    portrait.closest('.portrait-frame')?.classList.add('image-failed');
  };
  portrait.addEventListener('error', () => {
    if (backupPortrait && !portrait.dataset.triedBackup) {
      portrait.dataset.triedBackup = 'true';
      portrait.src = backupPortrait;
    } else {
      showPortraitFallback();
    }
  });
  if (portrait.complete && portrait.naturalWidth === 0) {
    if (backupPortrait) {
      portrait.dataset.triedBackup = 'true';
      portrait.src = backupPortrait;
    } else {
      showPortraitFallback();
    }
  }
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
