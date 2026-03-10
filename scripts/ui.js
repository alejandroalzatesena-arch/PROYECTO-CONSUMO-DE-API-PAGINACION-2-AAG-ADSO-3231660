const UI = {
    elements: {
        grid: document.getElementById('data-grid'),
        loader: document.getElementById('loader'),
        error: document.getElementById('error-message'),
        pageInfo: document.getElementById('pageInfo'),
        limitSelect: document.getElementById('limitSelector')
    },

    showLoading(isLoading) {
        this.elements.loader.classList.toggle('hidden', !isLoading);
        this.elements.grid.style.opacity = isLoading ? "0.3" : "1";
    },

    showError(msg) {
        this.elements.error.textContent = msg;
        this.elements.error.classList.remove('hidden');
    },

    render(breweries) {
        this.elements.grid.innerHTML = breweries.map(b => `
            <div class="card">
                <div>
                    <h3>${b.name}</h3>
                    <p><strong>Tipo:</strong> ${b.brewery_type}</p>
                    <p><strong>Ubicación:</strong> ${b.city}, ${b.country}</p>
                </div>
                ${b.website_url ? `<a href="${b.website_url}" target="_blank">Visitar sitio</a>` : ''}
            </div>
        `).join('');
    },

    updateControls(current, total) {
        this.elements.pageInfo.textContent = `Página ${current} de ${total}`;
        
        // Validación de límites (Deshabilitar botones)
        document.getElementById('btnFirst').disabled = (current === 1);
        document.getElementById('btnPrev').disabled = (current === 1);
        document.getElementById('btnNext').disabled = (current >= total);
        document.getElementById('btnLast').disabled = (current >= total);
    }
};  