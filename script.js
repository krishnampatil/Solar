/* ==========================================================================
   ORBITALIS - JAVASCRIPT
   Starfield Rendering, Orbit State Controller, and Interactive Archive
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. Astronomy Database
  // ==========================================================================
  const planetsData = {
    mercury: {
      name: 'Mercury',
      classification: 'Terrestrial Planet',
      distance: '0.39 AU (57.9 million km)',
      period: '87.97 Earth Days',
      radius: '2,439.7 km (0.38 Earths)',
      moons: '0 Moons',
      temp: '-173°C to 427°C (-280°F to 800°F)',
      colorLight: '#9ea1a5',
      colorDark: '#3b3e41',
      glow: 'rgba(158, 161, 165, 0.6)',
      description: 'Mercury is the smallest planet in our Solar System and the closest to the Sun. It has no substantial atmosphere, meaning it experiences wild thermal swings—from boiling heat in daylight to freezing cold at night. Its cratered surface resembles Earth\'s Moon.',
      hasRings: false,
      filter: 'url(#mercury-crater-filter)'
    },
    venus: {
      name: 'Venus',
      classification: 'Terrestrial Planet',
      distance: '0.72 AU (108.2 million km)',
      period: '224.7 Earth Days',
      radius: '6,051.8 km (0.95 Earths)',
      moons: '0 Moons',
      temp: '462°C (864°F) Avg',
      colorLight: '#f5c05c',
      colorDark: '#784d08',
      glow: 'rgba(245, 192, 92, 0.6)',
      description: 'Venus is the second planet from the Sun and the hottest planet in the Solar System. Its crushing atmosphere of carbon dioxide traps solar heat in a runaway greenhouse effect, with yellow clouds of sulfuric acid shielding its volatile volcanic surface.',
      hasRings: false,
      filter: 'url(#venus-clouds-filter)'
    },
    earth: {
      name: 'Earth',
      classification: 'Terrestrial Planet',
      distance: '1.00 AU (149.6 million km)',
      period: '365.25 Days',
      radius: '6,371.0 km (1.00 Earth)',
      moons: '1 Moon (Luna)',
      temp: '-88°C to 58°C (-126°F to 136°F)',
      colorLight: '#4fa1ff',
      colorDark: '#0b2545',
      glow: 'rgba(79, 161, 255, 0.7)',
      description: 'Earth is the third planet from the Sun and the only known world capable of harboring life. Protected by a strong magnetic field and a nitrogen-oxygen atmosphere, its surface supports vast oceans of liquid water and diverse active ecosystems.',
      hasRings: false,
      filter: 'url(#earth-clouds-filter)'
    },
    mars: {
      name: 'Mars',
      classification: 'Terrestrial Planet',
      distance: '1.52 AU (227.9 million km)',
      period: '686.98 Days (1.88 Years)',
      radius: '3,389.5 km (0.53 Earths)',
      moons: '2 Moons (Phobos, Deimos)',
      temp: '-143°C to 35°C (-225°F to 95°F)',
      colorLight: '#f06e6e',
      colorDark: '#701c1c',
      glow: 'rgba(240, 110, 110, 0.6)',
      description: 'Mars is a cold, desert world covered in iron oxide dust, giving it a signature red hue. It features thin carbon dioxide skies, polar ice caps, and remnants of an ancient, wetter past including Olympus Mons, the largest volcano in the Solar System.',
      hasRings: false,
      filter: 'url(#mars-dust-filter)'
    },
    jupiter: {
      name: 'Jupiter',
      classification: 'Gas Giant',
      distance: '5.20 AU (778.5 million km)',
      period: '11.86 Earth Years',
      radius: '69,911 km (11.20 Earths)',
      moons: '95 Moons (e.g., Io, Europa)',
      temp: '-108°C (-162°F) Avg',
      colorLight: '#e4b38d',
      colorDark: '#783818',
      glow: 'rgba(228, 179, 141, 0.6)',
      description: 'Jupiter is the largest planet in our Solar System, comprising more mass than all other planets combined. This gas giant features colorful storms swirling in ammonia clouds, including the iconic Great Red Spot, a hurricane twice the size of Earth.',
      hasRings: false,
      filter: 'url(#gas-giant-filter)'
    },
    saturn: {
      name: 'Saturn',
      classification: 'Gas Giant',
      distance: '9.58 AU (1.43 billion km)',
      period: '29.45 Earth Years',
      radius: '58,232 km (9.45 Earths)',
      moons: '146 Moons (e.g., Titan, Enceladus)',
      temp: '-139°C (-218°F) Avg',
      colorLight: '#fedb80',
      colorDark: '#85641b',
      glow: 'rgba(254, 219, 128, 0.6)',
      description: 'Saturn is the sixth planet from the Sun and is renowned for its spectacular ring system. Composed of billions of water ice fragments, dust, and rock, the rings stretch out over 280,000 km while remaining incredibly thin (less than a kilometer thick).',
      hasRings: true,
      ringColor: 'radial-gradient(circle, transparent 48%, rgba(133, 100, 27, 0.2) 50%, rgba(254, 219, 128, 0.6) 62%, rgba(133, 100, 27, 0.3) 64%, rgba(254, 219, 128, 0.8) 68%, transparent 72%)',
      ringTilt: 'rotateX(75deg) rotateY(12deg)',
      filter: 'url(#gas-giant-filter)'
    },
    uranus: {
      name: 'Uranus',
      classification: 'Ice Giant',
      distance: '19.20 AU (2.87 billion km)',
      period: '84.02 Earth Years',
      radius: '25,362 km (4.00 Earths)',
      moons: '28 Moons (e.g., Titania, Ariel)',
      temp: '-197°C (-323°F) Avg',
      colorLight: '#a6f5ff',
      colorDark: '#1d6e87',
      glow: 'rgba(166, 245, 255, 0.6)',
      description: 'Uranus is a freezing ice giant composed of water, ammonia, and methane over a rocky core. Unique in its orientation, Uranus orbits practically on its side with an axial tilt of 98 degrees, resulting in extreme 21-year seasonal cycles.',
      hasRings: true,
      ringColor: 'radial-gradient(circle, transparent 62%, rgba(166, 245, 255, 0.2) 64%, rgba(166, 245, 255, 0.7) 72%, transparent 74%)',
      ringTilt: 'rotateX(82deg) rotateY(-38deg)',
      filter: 'none'
    },
    neptune: {
      name: 'Neptune',
      classification: 'Ice Giant',
      distance: '30.05 AU (4.50 billion km)',
      period: '164.79 Earth Years',
      radius: '24,622 km (3.88 Earths)',
      moons: '16 Moons (e.g., Triton)',
      temp: '-201°C (-330°F) Avg',
      colorLight: '#8ab4ff',
      colorDark: '#1c3d82',
      glow: 'rgba(138, 180, 255, 0.6)',
      description: 'Neptune is the most distant major planet in the Solar System. Similar in composition to Uranus, its deep blue atmosphere is swept by supersonic winds of up to 2,100 km/h, harboring dark, violent storm vortices and feeding a massive geyser-spewing moon, Triton.',
      hasRings: false,
      filter: 'none'
    }
  };

  // ==========================================================================
  // 2. DOM Elements Selection
  // ==========================================================================
  const viewport = document.getElementById('viewport');
  const orbitPlane = document.getElementById('orbit-plane');
  const systemTimeEl = document.getElementById('system-time');
  const statusVal = document.getElementById('status-val');
  
  // UI Panels
  const btn3D = document.getElementById('btn-3d');
  const btn2D = document.getElementById('btn-2d');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playPauseIcon = document.getElementById('play-pause-icon');
  const btnSlower = document.getElementById('btn-slower');
  const btnFaster = document.getElementById('btn-faster');
  const btnReset = document.getElementById('btn-reset');
  const speedFactorEl = document.getElementById('speed-factor');
  
  // Planet Details Card
  const detailCard = document.getElementById('detail-card');
  const btnCloseCard = document.getElementById('btn-close-card');
  const cardName = document.getElementById('card-planet-name');
  const cardType = document.getElementById('card-planet-type');
  const cardDistance = document.getElementById('card-distance');
  const cardPeriod = document.getElementById('card-period');
  const cardRadius = document.getElementById('card-radius');
  const cardMoons = document.getElementById('card-moons');
  const cardTemp = document.getElementById('card-temp');
  const cardDescription = document.getElementById('card-description');
  
  // Hologram Preview inside Card
  const holoPlanet = document.getElementById('card-planet-preview');
  const holoRings = document.getElementById('card-planet-rings');
  
  // Navigation elements
  const planetBodies = document.querySelectorAll('.planet');
  const dockButtons = document.querySelectorAll('.dock-btn');
  const orbits = document.querySelectorAll('.orbit');

  // ==========================================================================
  // 3. State Management
  // ==========================================================================
  let isPlaying = true;
  let currentSpeedIndex = 2; // Index of speed settings
  const speedSettings = [0.25, 0.5, 1.0, 2.0, 5.0];
  let selectedPlanet = null;

  // 3D Camera Controls State
  let isDragging = false;
  let startX, startY;
  let startTilt = 68;
  let startRotation = 0;
  let tilt = 68;
  let rotation = 0;

  // ==========================================================================
  // 4. Interactive Simulation Control Functions
  // ==========================================================================
  
  // View Toggle (2D / 3D)
  function setViewMode(is3D) {
    if (is3D) {
      orbitPlane.classList.remove('view-2d');
      orbitPlane.classList.add('view-3d');
      btn3D.classList.add('btn-primary');
      btn2D.classList.remove('btn-primary');
      tilt = 68;
      rotation = 0;
      orbitPlane.style.transform = `rotateX(${tilt}deg) rotateZ(${rotation}deg)`;
      document.documentElement.style.setProperty('--tilt-angle', '68deg');
    } else {
      orbitPlane.classList.remove('view-3d');
      orbitPlane.classList.add('view-2d');
      btn2D.classList.add('btn-primary');
      btn3D.classList.remove('btn-primary');
      tilt = 0;
      rotation = 0;
      orbitPlane.style.transform = `rotateX(${tilt}deg) rotateZ(${rotation}deg)`;
      document.documentElement.style.setProperty('--tilt-angle', '0deg');
    }
  }

  // Global Simulation Play / Pause
  function toggleSimulationPlay() {
    isPlaying = !isPlaying;
    if (isPlaying) {
      // Play
      orbitPlane.classList.remove('paused-orbit');
      // If a planet was selected, pause ONLY that planet's container
      if (selectedPlanet) {
        const selectedContainer = document.querySelector(`.${selectedPlanet}-container`);
        if (selectedContainer) selectedContainer.classList.add('paused-orbit');
      }
      playPauseIcon.innerHTML = `
        <rect x="6" y="4" width="4" height="16" rx="1"></rect>
        <rect x="14" y="4" width="4" height="16" rx="1"></rect>
      `;
      btnPlayPause.setAttribute('aria-label', 'Pause Orbits');
      
      if (statusVal) {
        statusVal.textContent = 'SIMULATING';
        statusVal.classList.remove('status-paused');
        statusVal.classList.add('status-online');
      }
    } else {
      // Pause entire plane
      orbitPlane.classList.add('paused-orbit');
      playPauseIcon.innerHTML = `
        <polygon points="6,4 20,12 6,20"></polygon>
      `;
      btnPlayPause.setAttribute('aria-label', 'Play Orbits');

      if (statusVal) {
        statusVal.textContent = 'PAUSED';
        statusVal.classList.remove('status-online');
        statusVal.classList.add('status-paused');
      }
    }
  }

  // Adjust Speed Mutliplier
  function adjustSpeed(direction) {
    if (direction === 'faster') {
      if (currentSpeedIndex < speedSettings.length - 1) currentSpeedIndex++;
    } else if (direction === 'slower') {
      if (currentSpeedIndex > 0) currentSpeedIndex--;
    }
    
    const speedMultiplier = speedSettings[currentSpeedIndex];
    speedFactorEl.textContent = `${speedMultiplier.toFixed(2)}x`;
    
    // Set CSS variable to modify orbit periods
    // Since animation duration is calculated in CSS using calc(period * multiplier), 
    // we want duration to DECREASE as speed INCREASES.
    // So the multiplier applied to the animation duration should be (1 / speedMultiplier)
    const durationMultiplier = 1 / speedMultiplier;
    document.documentElement.style.setProperty('--speed-multiplier', durationMultiplier);
  }

  // Reset Orbits Position
  function resetOrbits() {
    // We can force the animation to restart by temporarily removing and re-adding containers
    const containers = document.querySelectorAll('.planet-container');
    containers.forEach(container => {
      const originalStyle = container.style.animation;
      container.style.animation = 'none';
      container.offsetHeight; // Trigger reflow to apply 'none'
      container.style.animation = originalStyle;
      
      // Also do this for children that are animated (like planet wrappers and planet bodies)
      const animatedChildren = container.querySelectorAll('.planet-wrapper, .planet, .shadow-overlay');
      animatedChildren.forEach(child => {
        const childStyle = child.style.animation;
        child.style.animation = 'none';
        child.offsetHeight; // Reflow
        child.style.animation = childStyle;
      });
    });
  }

  // ==========================================================================
  // 5. Planet Selection & Detail Viewer
  // ==========================================================================
  function selectPlanet(planetName) {
    // 1. If clicking active planet again, close the drawer
    if (selectedPlanet === planetName) {
      closeDetailsCard();
      return;
    }
    
    // 2. Reset previous highlights/pauses
    clearSelection();
    
    selectedPlanet = planetName;
    const planetConfig = planetsData[planetName];
    if (!planetConfig) return;

    // 3. Highlight selected orbit
    const activeOrbit = document.querySelector(`.${planetName}-orbit`);
    if (activeOrbit) activeOrbit.classList.add('highlighted');

    // 4. Highlight and Pause selected planet
    const planetBody = document.getElementById(`${planetName}-body`);
    const planetContainer = document.querySelector(`.${planetName}-container`);
    
    if (planetBody) {
      planetBody.classList.add('active');
      planetBody.style.setProperty('--planet-glow', planetConfig.glow);
    }
    
    if (planetContainer && isPlaying) {
      // Pause only this planet's container
      planetContainer.classList.add('paused-orbit');
    }

    // 5. Update Quick Nav buttons active state
    const dockBtn = document.querySelector(`.dock-btn[data-target="${planetName}"]`);
    if (dockBtn) dockBtn.classList.add('active');

    // 6. Populate Card Details
    cardName.textContent = planetConfig.name;
    cardType.textContent = planetConfig.classification;
    cardDistance.textContent = planetConfig.distance;
    cardPeriod.textContent = planetConfig.period;
    cardRadius.textContent = planetConfig.radius;
    cardMoons.textContent = planetConfig.moons;
    cardTemp.textContent = planetConfig.temp;
    cardDescription.textContent = planetConfig.description;

    // 7. Update Hologram Preview Style
    // We set custom styles on the holo planet
    holoPlanet.style.setProperty('--planet-glow', planetConfig.glow);
    holoPlanet.style.background = `
      radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.85) 100%),
      linear-gradient(90deg, ${planetConfig.colorLight} 0%, ${planetConfig.colorDark} 25%, #05070a 50%, ${planetConfig.colorDark} 75%, ${planetConfig.colorLight} 100%)
    `;
    holoPlanet.style.backgroundSize = '200% 100%';
    holoPlanet.style.filter = planetConfig.filter || 'none';
    
    // Set custom rings if saturn/uranus
    if (planetConfig.hasRings) {
      holoRings.style.display = 'block';
      holoRings.style.background = planetConfig.ringColor;
      holoRings.style.transform = `translate(-50%, -50%) ${planetConfig.ringTilt}`;
    } else {
      holoRings.style.display = 'none';
    }

    // 8. Open the sidebar
    detailCard.classList.add('active');
    detailCard.setAttribute('aria-hidden', 'false');
  }

  function clearSelection() {
    if (!selectedPlanet) return;
    
    // Resume container orbit
    const planetContainer = document.querySelector(`.${selectedPlanet}-container`);
    if (planetContainer) planetContainer.classList.remove('paused-orbit');

    // Remove planet neon glow
    const planetBody = document.getElementById(`${selectedPlanet}-body`);
    if (planetBody) planetBody.classList.remove('active');
    holoPlanet.style.filter = 'none';

    // Remove orbit highlighter
    const activeOrbit = document.querySelector(`.${selectedPlanet}-orbit`);
    if (activeOrbit) activeOrbit.classList.remove('highlighted');

    // Reset quick navigator button
    const dockBtn = document.querySelector(`.dock-btn[data-target="${selectedPlanet}"]`);
    if (dockBtn) dockBtn.classList.remove('active');

    selectedPlanet = null;
  }

  function closeDetailsCard() {
    clearSelection();
    detailCard.classList.remove('active');
    detailCard.setAttribute('aria-hidden', 'true');
  }

  // ==========================================================================
  // 6. Starfield canvas engine
  // ==========================================================================
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  const starColors = ['#ffffff', '#f5f5f5', '#e0e7ff', '#bae6fd', '#fed7aa']; // Warm and cool stars

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    const starCount = Math.floor((canvas.width * canvas.height) / 4000); // Scaled based on resolution
    
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.3,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        direction: Math.random() > 0.5 ? 1 : -1
      });
    }
  }

  // Draw smooth colored nebula gas in background
  function drawNebulae() {
    const w = canvas.width;
    const h = canvas.height;

    // Clear background
    ctx.fillStyle = '#02030a';
    ctx.fillRect(0, 0, w, h);

    // Purple nebula top-rightish
    const purpleGrad = ctx.createRadialGradient(w * 0.7, h * 0.3, 0, w * 0.7, h * 0.3, Math.max(w, h) * 0.45);
    purpleGrad.addColorStop(0, 'rgba(79, 70, 229, 0.07)'); // Indigo
    purpleGrad.addColorStop(0.5, 'rgba(124, 58, 237, 0.03)'); // Purple
    purpleGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = purpleGrad;
    ctx.fillRect(0, 0, w, h);

    // Cyan nebula bottom-leftish
    const cyanGrad = ctx.createRadialGradient(w * 0.2, h * 0.7, 0, w * 0.2, h * 0.7, Math.max(w, h) * 0.4);
    cyanGrad.addColorStop(0, 'rgba(6, 182, 212, 0.05)'); // Cyan
    cyanGrad.addColorStop(0.5, 'rgba(59, 130, 246, 0.02)'); // Blue
    cyanGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = cyanGrad;
    ctx.fillRect(0, 0, w, h);
  }

  function animateStars() {
    // 1. Render base space color and nebula drifts
    drawNebulae();
    
    // 2. Twinkle and render each star
    for (let i = 0; i < stars.length; i++) {
      const star = stars[i];
      
      // Update twinkle opacity
      star.alpha += star.twinkleSpeed * star.direction;
      if (star.alpha >= 1) {
        star.alpha = 1;
        star.direction = -1;
      } else if (star.alpha <= 0.15) {
        star.alpha = 0.15;
        star.direction = 1;
      }
      
      // Draw star
      ctx.fillStyle = star.color;
      ctx.globalAlpha = star.alpha;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    ctx.globalAlpha = 1.0; // Reset canvas alpha
    requestAnimationFrame(animateStars);
  }

  // ==========================================================================
  // 7. System Utilities
  // ==========================================================================
  function updateTime() {
    const now = new Date();
    const timeString = now.toUTCString().replace('GMT', 'UTC').split(' ').slice(4, 5).join(' ');
    systemTimeEl.textContent = `${timeString} UTC`;
  }

  // ==========================================================================
  // 8. Event Listeners & Bootstrapping
  // ==========================================================================
  
  // Perspective control panel buttons
  btn3D.addEventListener('click', () => setViewMode(true));
  btn2D.addEventListener('click', () => setViewMode(false));
  
  // Orbit control dashboard buttons
  btnPlayPause.addEventListener('click', toggleSimulationPlay);
  btnSlower.addEventListener('click', () => adjustSpeed('slower'));
  btnFaster.addEventListener('click', () => adjustSpeed('faster'));
  btnReset.addEventListener('click', resetOrbits);

  // Selector Drawer Close button
  btnCloseCard.addEventListener('click', closeDetailsCard);

  // Click on Planet Bodies directly
  planetBodies.forEach(body => {
    body.addEventListener('click', (e) => {
      // Prevent event bubbling if necessary
      e.stopPropagation();
      
      // Find parent container planet name from dataset
      const container = body.closest('.planet-container');
      if (container) {
        const planetName = container.dataset.planet;
        selectPlanet(planetName);
      }
    });
  });

  // Direct Quick navigation buttons in dock
  dockButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPlanet = btn.dataset.target;
      selectPlanet(targetPlanet);
    });
  });

  // Clicking on Sun reveals dynamic details about the center star
  const sunNode = document.getElementById('sun-node');
  if (sunNode) {
    sunNode.addEventListener('click', () => {
      // Toggle card open for the Sun (using a custom sun profile)
      // Custom sun data structure
      if (selectedPlanet === 'sun') {
        closeDetailsCard();
        return;
      }
      clearSelection();
      selectedPlanet = 'sun';
      
      // Update stats for Sun
      cardName.textContent = 'THE SUN';
      cardType.textContent = 'Yellow Dwarf Star (G2V)';
      cardDistance.textContent = '0.00 AU (0 km)';
      cardPeriod.textContent = 'N/A (Galactic Orbit: ~230M Years)';
      cardRadius.textContent = '696,340 km (109 Earths)';
      cardMoons.textContent = '8 Planets (1.3M Earths volume)';
      cardTemp.textContent = 'Core: 15,000,000°C | Surface: 5,500°C';
      cardDescription.textContent = 'The Sun is the gravity center of our Solar System, comprising 99.86% of its total mass. Its nuclear fusion engine fuses 600 million tons of hydrogen into helium every second, radiating the essential light and energy that fuels all planetary bodies.';
      
      // Hologram style for Sun
      holoPlanet.style.setProperty('--planet-glow', 'rgba(255, 119, 0, 0.7)');
      holoPlanet.style.background = `
        radial-gradient(circle at 35% 35%, #ffffff 0%, #ffea80 20%, #ff8800 55%, #e63900 85%)
      `;
      holoPlanet.style.backgroundSize = '100% 100%';
      holoPlanet.style.filter = 'none';
      holoRings.style.display = 'none';

      // Highlight Sun Glow outline
      const sunBody = sunNode.querySelector('.sun');
      if (sunBody) sunBody.style.transform = 'scale(1.1)';

      detailCard.classList.add('active');
      detailCard.setAttribute('aria-hidden', 'false');
    });
  }

  // Click on viewport background closes selected card
  viewport.addEventListener('click', (e) => {
    // If we click the background viewport directly and not on a planet
    if (e.target === viewport) {
      closeDetailsCard();
      
      // Reset sun scaling if it was modified
      const sunBody = document.querySelector('.sun');
      if (sunBody) sunBody.style.transform = '';
    }
  });

  // Handle ESC key to close sidebar
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailsCard();
      const sunBody = document.querySelector('.sun');
      if (sunBody) sunBody.style.transform = '';
    }
  });

  // ==========================================================================
  // 9. Interactive 3D Camera Rotation (Drag Controls)
  // ==========================================================================
  
  function handleDragStart(e) {
    // Only allow dragging if we are click-dragging on the viewport itself 
    // and not on interactive buttons or UI elements
    if (e.target.closest('.control-dashboard') || e.target.closest('.planet-dock') || e.target.closest('.detail-sidebar') || e.target.closest('.dashboard-header')) {
      return;
    }

    isDragging = true;
    orbitPlane.classList.add('is-dragging');
    
    startX = e.clientX || e.touches[0].clientX;
    startY = e.clientY || e.touches[0].clientY;
    startTilt = tilt;
    startRotation = rotation;
  }

  function handleDragMove(e) {
    if (!isDragging) return;
    
    const currentX = e.clientX || (e.touches && e.touches[0].clientX);
    const currentY = e.clientY || (e.touches && e.touches[0].clientY);
    
    if (currentX === undefined || currentY === undefined) return;

    const dx = currentX - startX;
    const dy = currentY - startY;

    // Adjust rotation speed and tilt limits
    rotation = startRotation + dx * 0.25;
    tilt = Math.min(85, Math.max(15, startTilt - dy * 0.25)); // Clamp tilt between 15 and 85 degrees

    // Update orbit plane rotation and counter-rotation tilt custom property
    orbitPlane.style.transform = `rotateX(${tilt}deg) rotateZ(${rotation}deg)`;
    document.documentElement.style.setProperty('--tilt-angle', `${tilt}deg`);

    // Dynamic buttons state highlight based on tilt
    if (tilt > 15) {
      btn3D.classList.add('btn-primary');
      btn2D.classList.remove('btn-primary');
    } else {
      btn2D.classList.add('btn-primary');
      btn3D.classList.remove('btn-primary');
    }
  }

  function handleDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    orbitPlane.classList.remove('is-dragging');
  }

  // Mouse events
  viewport.addEventListener('mousedown', handleDragStart);
  window.addEventListener('mousemove', handleDragMove);
  window.addEventListener('mouseup', handleDragEnd);

  // ==========================================================================
  // 10. Generate Asteroid Belt
  // ==========================================================================
  function createAsteroidBelt() {
    const ring1 = document.querySelector('.asteroid-ring.ring-1');
    const ring2 = document.querySelector('.asteroid-ring.ring-2');
    const ring3 = document.querySelector('.asteroid-ring.ring-3');
    
    if (!ring1 || !ring2 || !ring3) return;

    const populateRing = (ringElement, radius, count) => {
      for (let i = 0; i < count; i++) {
        // Random angle around circle
        const angle = Math.random() * Math.PI * 2;
        // Add a slight radial variance so it forms a thick belt
        const rVariance = Math.random() * 12 - 6; // +/- 6px
        const r = radius + rVariance;

        const x = r * Math.cos(angle);
        const y = r * Math.sin(angle);

        const asteroid = document.createElement('div');
        asteroid.className = 'asteroid';
        
        // Position relative to center
        asteroid.style.left = `calc(50% + ${x}px)`;
        asteroid.style.top = `calc(50% + ${y}px)`;

        // Random sizing (0.8px to 3.3px)
        const size = Math.random() * 2.5 + 0.8;
        asteroid.style.width = `${size}px`;
        asteroid.style.height = `${size}px`;

        // Varying rocky/dusty colors
        const colors = [
          '#8a8d91', // grey
          '#6c757d', // slate grey
          '#495057', // dark slate
          '#5c5146', // warm brown-grey
          '#7a6f62'  // light brown-grey
        ];
        asteroid.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Varying opacity for depth
        asteroid.style.opacity = Math.random() * 0.55 + 0.3;

        // Apply style to make it look like a 3D rock fragment (irregular shape)
        if (Math.random() > 0.4) {
          asteroid.style.borderRadius = `${Math.random() * 20 + 30}% ${Math.random() * 20 + 30}% ${Math.random() * 20 + 30}% ${Math.random() * 20 + 30}%`;
        }

        ringElement.appendChild(asteroid);
      }
    };

    populateRing(ring1, 235, 45);
    populateRing(ring2, 250, 50);
    populateRing(ring3, 265, 45);
  }

  createAsteroidBelt();

  // Touch events for mobile support
  viewport.addEventListener('touchstart', handleDragStart, { passive: true });
  window.addEventListener('touchmove', handleDragMove, { passive: false });
  window.addEventListener('touchend', handleDragEnd);

  // Initialize Canvas
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  // Start dynamic systems
  animateStars();
  setInterval(updateTime, 1000);
  updateTime();

  // Set default view to 3D on load
  setViewMode(true);
});
