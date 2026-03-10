const State = {
    currentPage: 1,
    limit: 10,
    totalPages: 1
};

async function loadData() {
    UI.showLoading(true);
    UI.elements.error.classList.add('hidden');

    try {
        // 1. Obtener total para calcular páginas (solo la primera vez o si cambia el límite)
        const totalItems = await ApiService.getTotalCount();
        State.totalPages = Math.ceil(totalItems / State.limit);

        // 2. Obtener datos de la página actual
        const data = await ApiService.fetchBreweries(State.currentPage, State.limit);
        
        // 3. Renderizar
        UI.render(data);
        UI.updateControls(State.currentPage, State.totalPages);
    } catch (error) {
        UI.showError("No se pudieron cargar las cervecerías. Revisa tu conexión.");
    } finally {
        UI.showLoading(false);
    }
}

// Navegación lógica de las páginas
function navigate(delta) {
    const target = State.currentPage + delta;
    if (target >= 1 && target <= State.totalPages) {
        State.currentPage = target;
        loadData();
    }
}

function jumpTo(page) {
    State.currentPage = page;
    loadData();
}

// Event Listeners
document.getElementById('btnPrev').onclick = () => navigate(-1);
document.getElementById('btnNext').onclick = () => navigate(1);
document.getElementById('btnPrevJump').onclick = () => navigate(-3); // Salto de 3 en 3
document.getElementById('btnNextJump').onclick = () => navigate(3); // Salto de 3 en 3
document.getElementById('btnFirst').onclick = () => jumpTo(1);
document.getElementById('btnLast').onclick = () => jumpTo(State.totalPages);

// Selector de cantidad por página
UI.elements.limitSelect.onchange = (e) => {
    State.limit = parseInt(e.target.value);
    State.currentPage = 1; // Reset a pág 1 al cambiar límite
    loadData();
};

// Iniciar app
document.addEventListener('DOMContentLoaded', loadData);