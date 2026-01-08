import './style.css'

// Get the current host (will be the IP address when accessed from network)
const currentHost = window.location.hostname;

const sites = [
  {
    id: 1,
    name: "License Manager",
    description: "Piattaforma per gestire le licenze dei software SkillPower e monitorarne lo stato.",
    port: 3001,
    status: "checking",
    previewImage: "./LicenseManager.png"
  },
  {
    id: 2,
    name: "Task Manager", 
    description: "Strumento per tracciare bug, miglioramenti e attività dei progetti SkillPower.",
    port: 3002,
    status: "checking",
    previewImage: "./TaskManager.png"
  },
  {
    id: 3,
    name: "Icon Manager", 
    description: "Strumento per gestire le icone dei progetti SkillPower in varie estensioni dal 100x100 in giu.",
    port: 3003,
    status: "checking",
    previewImage: "./IconManager.png"
  }
];


// Function to check if a site is online
async function checkSiteStatus(port) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout
    
    const response = await fetch(`http://${currentHost}:${port}`, {
      method: 'HEAD',
      mode: 'no-cors',
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    return 'online';
  } catch (error) {
    return 'offline';
  }
}

// Function to check all sites
async function checkAllSites() {
  const checkPromises = sites.map(async (site) => {
    const status = await checkSiteStatus(site.port);
    site.status = status;
    return site;
  });
  
  await Promise.all(checkPromises);
  renderSites();
  updateStats();
}

function createSiteCard(site) {
  const card = document.createElement('div');
  card.className = 'site-card';
  
  let statusClass = 'status-offline';
  let statusText = site.status;
  
  if (site.status === 'online') {
    statusClass = 'status-online';
  } else if (site.status === 'checking') {
    statusClass = 'status-checking';
    statusText = 'Verifica in corso...';
  }

  card.innerHTML = `
    <div class="card-header">
      <div class="site-info">
        <h3 class="site-name">${site.name}</h3>
      </div>
      <div class="site-status ${statusClass}">
        <div class="status-dot"></div>
        <span>${statusText}</span>
      </div>
    </div>

    <p class="site-description">${site.description}</p>

    <!-- Preview image sotto la descrizione -->
    <img src="./${site.previewImage}" alt="${site.name} Preview" class="site-preview" />

    <div class="card-footer">
      <span class="port-info">${currentHost}:${site.port}</span>
      <button class="visit-btn" ${site.status === 'offline' ? 'disabled' : ''}>
        ${site.status === 'online' ? 'Visita Sito' : site.status === 'checking' ? 'Verifica...' : 'Offline'}
      </button>
    </div>
  `;

  if (site.status === 'online') {
    const visitBtn = card.querySelector('.visit-btn');
    visitBtn.addEventListener('click', () => {
      window.open(`http://${currentHost}:${site.port}`, '_blank');
    });
  }
  
  return card;
}


function renderSites() {
  const container = document.querySelector('#sites-container');
  container.innerHTML = '';
  
  sites.forEach(site => {
    const card = createSiteCard(site);
    container.appendChild(card);
  });
}

function updateStats() {
  const onlineSites = sites.filter(site => site.status === 'online').length;
  const totalSites = sites.length;
  
  document.querySelector('#online-count').textContent = onlineSites;
  document.querySelector('#total-count').textContent = totalSites;
}

// Initialize the app
document.querySelector('#app').innerHTML = `
  <div class="container">
    <header class="header">
      <div class="header-content" align="center">
        <div class="logo">
          <img src="./SkillPower.svg" alt="SkillPower Logo" class="logo-img" />
          <h1>Skillpower Web Hub</h1>
        </div>
      </div>
    </header>
    
    <main class="main">      
      <div id="sites-container" class="sites-grid">
        <!-- Sites will be rendered here -->
      </div>
    </main>
  </div>
`;

// Render sites and update stats
checkAllSites();

// Add refresh button functionality
document.querySelector('#refresh-btn').addEventListener('click', async () => {
  const refreshBtn = document.querySelector('#refresh-btn');
  const refreshIcon = document.querySelector('.refresh-icon');
  
  refreshBtn.disabled = true;
  refreshIcon.style.animation = 'spin 1s linear infinite';
  
  // Reset all sites to checking status
  sites.forEach(site => site.status = 'checking');
  renderSites();
  updateStats();
  
  await checkAllSites();
  
  refreshBtn.disabled = false;
  refreshIcon.style.animation = '';
});

// Auto-refresh every 30 seconds
setInterval(checkAllSites, 30000);

// Add refresh functionality
document.addEventListener('keydown', (e) => {
  if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
    e.preventDefault();
    checkAllSites();
  }
});
