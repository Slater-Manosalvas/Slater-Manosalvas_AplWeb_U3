const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export async function obtenerProductos(signal) {
    try {
        const res = await fetch(`${BASE_URL}/productos`, { signal });
        if (!res.ok) throw new Error('Error al obtener los datos');
        return await res.json();
    } catch (error) {
        if (error.name === 'AbortError') return null;
        throw error;
    }
}