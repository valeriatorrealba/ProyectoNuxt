<script setup>
import { ref, onMounted } from 'vue';

const route = useRoute();
const router = useRouter();
const noticiaId = route.params.id;

const form = ref({});
const loading = ref(true);

const cargarNoticia = async (id) => {
    console.log(`[API CALL] Obteniendo noticia con ID: ${id}`);
    
    const fakeData = [
        { id: '1', titulo: 'Lanzamiento de la Nueva Pokédex', autor: 'Ash K.', contenido: 'Detalles del nuevo producto...', fecha: '2025-10-15' },
        { id: '2', titulo: 'Análisis: El Poder de los Tipos', autor: 'Brock P.', contenido: 'Un profundo análisis sobre las fortalezas y debilidades de los tipos...', fecha: '2025-09-28' },
    ];
    
    const noticia = fakeData.find(n => n.id === id);

    if (noticia) {
        form.value = noticia;
    }
    loading.value = false;
};

const actualizarNoticia = () => {
    console.log(`[API CALL] Actualizando noticia ${noticiaId}:`, form.value);
    
    alert(`Noticia "${form.value.titulo}" actualizada con éxito!`);
    
    router.push('/noticias');
};

onMounted(() => {
    cargarNoticia(noticiaId);
});
</script>

<template>
    <div class="container mt-5">
        <h1 class="mb-4">Editar Noticia #{{ noticiaId }}</h1>
        
        <BAlert v-if="loading" show variant="info" class="text-center">Cargando datos...</BAlert>
        <BAlert v-else-if="!form.titulo" show variant="danger" class="text-center">Noticia no encontrada.</BAlert>

        <BForm v-else @submit.prevent="actualizarNoticia" class="p-4 border rounded shadow-sm">
        
        <BFormGroup label="Título" label-for="titulo-edit" class="mb-3">
            <BFormInput id="titulo-edit" v-model="form.titulo" required />
        </BFormGroup>

        <BFormGroup label="Autor" label-for="autor-edit" class="mb-3">
            <BFormInput id="autor-edit" v-model="form.autor" required />
        </BFormGroup>
        
        <BFormGroup label="Contenido" label-for="contenido-edit" class="mb-3">
            <BFormTextarea id="contenido-edit" v-model="form.contenido" rows="6" required />
        </BFormGroup>

        <div class="d-flex justify-content-end gap-2">
            <BButton type="submit" variant="primary">Guardar Cambios</BButton>
            <NuxtLink to="/noticias">
            <BButton variant="secondary">Cancelar</BButton>
            </NuxtLink>
        </div>

        </BForm>
    </div>
</template>

