// Diagramme orbital des compétences
const orbitSkills = [
  { name: "Flutter",       slug: "flutter",         color: "#02569B" },
  { name: "Dart",          slug: "dart",             color: "#0175C2" },
  { name: "React",         slug: "react",            color: "#61DAFB" },
  { name: "JavaScript",    slug: "javascript",       color: "#F7DF1E" },
  { name: "Tailwind CSS",  slug: "tailwindcss",      color: "#06B6D4" },
  { name: "HTML5",         slug: "html5",            color: "#E34F26" },
  { name: "CSS3",          slug: "css3",             color: "#1572B6" },
  { name: "Spring Boot",   slug: "springboot",       color: "#6DB33F" },
  { name: "PHP",           slug: "php",              color: "#8892BF" },
  { name: "Python",        slug: "python",           color: "#3776AB" },
  { name: "Supabase",      slug: "supabase",         color: "#3FCF8E" },
  { name: "GitHub",        slug: "github",           color: "#F5F4F0" },
  { name: "Figma",         slug: "figma",            color: "#F24E1E" },
  { name: "Photoshop",     slug: "adobephotoshop",   color: "#31A8FF" },
];

function buildOrbit() {
  const diagram = document.getElementById('orbitDiagram');
  const rotor = document.getElementById('orbitRotor');
  const svg = document.getElementById('orbitLines');
  if (!diagram || !rotor || !svg) return;

  const size = diagram.clientWidth;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.42;
  const n = orbitSkills.length;

  rotor.innerHTML = '';
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.innerHTML = '';

  orbitSkills.forEach((skill, i) => {
    const angle = (-90 + (360 / n) * i) * (Math.PI / 180);
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);

    // ligne pointillée
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', cx);
    line.setAttribute('y1', cy);
    line.setAttribute('x2', x);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', skill.color);
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);

    // carte
    const node = document.createElement('div');
    node.className = 'orbit-node';
    node.style.left = x + 'px';
    node.style.top = y + 'px';

    const inner = document.createElement('div');
    inner.className = 'orbit-node-inner';

    const card = document.createElement('div');
    card.className = 'orbit-card';
    card.style.setProperty('--card-color', skill.color);
    card.innerHTML = `
      <div class="orbit-icon">
        <img src="https://cdn.simpleicons.org/${skill.slug}/${skill.color.replace('#','')}" alt="${skill.name}" loading="lazy" onerror="this.style.display='none'">
      </div>
      <div class="orbit-card-label">${skill.name}</div>
    `;

    inner.appendChild(card);
    node.appendChild(inner);
    rotor.appendChild(node);
  });
}

buildOrbit();
window.addEventListener('resize', () => {
  clearTimeout(window._orbitResizeTimer);
  window._orbitResizeTimer = setTimeout(buildOrbit, 150);
});

// pause au survol
const orbitDiagramEl = document.getElementById('orbitDiagram');
if (orbitDiagramEl) {
  orbitDiagramEl.addEventListener('mouseenter', () => orbitDiagramEl.classList.add('paused'));
  orbitDiagramEl.addEventListener('mouseleave', () => orbitDiagramEl.classList.remove('paused'));
}
