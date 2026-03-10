const API_BASE = 'https://api.openbrewerydb.org/v1/breweries';

const ApiService = {
    /**
     
     * @param {number} page - Número de página
     * @param {number} perPage - Cantidad de elementos
     */
    async fetchBreweries(page, perPage) {
        //Paginación mediante query parameters
        const url = `${API_BASE}?page=${page}&per_page=${perPage}`;
        
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error("Error al obtener datos");
            return await response.json();
        } catch (error) {
            console.error("API Error:", error);
            throw error;
        }
    },

    
    async getTotalCount() {
        const response = await fetch(`${API_BASE}/meta`);
        const meta = await response.json();
        return parseInt(meta.total);
    }
};
