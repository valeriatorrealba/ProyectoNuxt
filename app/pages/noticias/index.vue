<script setup>
import { ref } from 'vue';

const noticias = ref([
    { id: 1, titulo: 'Lanzamiento de la Nueva Pokédex', autor: 'Ash K.', fecha: '2025-10-15' },
    { id: 2, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28' },
    { id: 3, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28' },
    { id: 4, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28' },
    { id: 5, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28' },
    { id: 6, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28' },
    { id: 7, titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', fecha: '2025-09-28' },
]);

const fields = [
    { key: 'titulo', label: 'Título', sortable: true },
    { key: 'autor', label: 'Autor', sortable: true },
    { key: 'fecha', label: 'Fecha', sortable: true },
    { key: 'acciones', label: 'Acciones' } 
];

const eliminarNoticia = (id) => {
    if (confirm(`¿Estás seguro de eliminar la noticia con ID ${id}?`)) {
        console.log(`[API CALL] Simulando eliminación de noticia con ID: ${id}`);
        noticias.value = noticias.value.filter(n => n.id !== id);
    }
};
</script>

<template>
    <div class="container mt-5">
        <h1 class="mb-4">Gestión de Noticias</h1>
        
        <NuxtLink to="/noticias/crear" class="btn btn-success mb-3">
            <i class="bi bi-plus-lg me-1"></i> Crear Nueva Noticia
        </NuxtLink>

        <BTable striped hover :items="noticias" :fields="fields" class="shadow-sm">
            <template #cell(acciones)="data">
                <NuxtLink :to="`/noticias/${data.item.id}/editar`">
                    <BButton variant="info" size="sm" class="me-2">
                        <i class="bi bi-pencil-fill"></i>
                    </BButton>
                </NuxtLink>
                <BButton variant="danger" size="sm" @click="eliminarNoticia(data.item.id)">
                    <i class="bi bi-trash-fill"></i>
                </BButton>
            </template>
        </BTable>

        <BAlert v-if="noticias.length === 0" show variant="warning" class="text-center">No hay noticias registradas.</BAlert>
    </div>
</template>

<style scoped>
.me-1 {
    margin-right: 0.25rem !important;
}
.me-2 {
    margin-right: 0.5rem !important;
}
</style>