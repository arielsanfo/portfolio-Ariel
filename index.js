// Hero : carrousel du téléphone principal
const heroImages = document.querySelectorAll('#phoneScreen img');
const heroDots = document.querySelectorAll('.dots span');
const heroCaption = document.getElementById('caption');
const heroLabels = [
  {app: 'CommercePro', text: 'authentification'},
  {app: 'CommercePro', text: 'tableau de bord'},
  {app: 'CommercePro', text: 'flux de vente'},
  {app: 'CommercePro', text: 'fiche fournisseur'}
];
let heroIdx = 0;

function showHeroSlide(i) {
  heroImages.forEach((img, n) => img.classList.toggle('active', n === i));
  heroDots.forEach((d, n) => d.classList.toggle('active', n === i));
  heroCaption.style.opacity = 0;
  setTimeout(() => {
    heroCaption.innerHTML = '<b>' + heroLabels[i].app + '</b> — ' + heroLabels[i].text;
    heroCaption.style.opacity = 1;
  }, 200);
}

if (heroImages.length) {
  setInterval(() => {
    heroIdx = (heroIdx + 1) % heroImages.length;
    showHeroSlide(heroIdx);
  }, 2800);
}

const heroPhone = document.getElementById('phone');
if (heroPhone) {
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    heroPhone.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
  });
}

// Carrousels des cartes projets
initCarousel('screenCP', 2600);
initCarousel('screenQR', 3200);
initCarousel('screenCF', 2400);
