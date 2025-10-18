import { useState } from '#app';

// Datos iniciales de noticias
const initialNoticias = [
    { id: 1, titulo: 'Lanzamiento de la Nueva Pokédex', autor: 'Ash K.', fecha: '2025-10-15', contenido: 'Detalles del nuevo producto...' },
    { id: 2, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28', contenido: 'Un profundo análisis sobre las fortalezas y debilidades de los tipos...' },
    { id: 3, titulo: 'Grandes Promesas de la Liga', autor: 'Gary Oak', fecha: '2025-09-27', contenido: 'La nueva generación trae talentos que superarán a los antiguos campeones.' },
    { id: 4, titulo: 'Descuentos en Pokéballs', autor: 'Tienda Pokémon', fecha: '2025-09-25', contenido: 'Oferta por tiempo limitado en todas las tiendas del centro Pokémon.' },
];

export const useNoticias = () => {
    return useState('noticias_global', () => initialNoticias);
};
