// Tarih gösterimi
function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date-display').textContent = now.toLocaleDateString('tr-TR', options);
}

// Kartları oluştur
function renderCards(sites) {
    const grid = document.getElementById('dashboard-grid');
    grid.innerHTML = '';

    sites.forEach((site, index) => {
        const card = document.createElement('a');
        card.href = site.url;
        card.className = 'card';
        card.target = '_blank';
        card.style.animationDelay = `${index * 0.05}s`; // Stagger animation

        const icon = document.createElement('i');
        icon.className = site.icon;
        if (site.color) {
            icon.style.color = site.color;
        }

        const name = document.createElement('span');
        name.textContent = site.name;

        card.appendChild(icon);
        card.appendChild(name);
        grid.appendChild(card);
    });
}

// Arama fonksiyonu
document.getElementById('search-input').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredSites = dashboardConfig.sites.filter(site =>
        site.name.toLowerCase().includes(searchTerm) ||
        site.category.toLowerCase().includes(searchTerm)
    );
    renderCards(filteredSites);
});

// Başlangıç
updateDate();
renderCards(dashboardConfig.sites);
