<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useNoticias } from '/components/useNoticias';
const form = ref({
    titulo: '',
    autor: '',
    contenido: '',
    id: Date.now(), 
    fecha: new Date().toISOString().slice(0, 10)
});

const router = useRouter(); 
const noticiasGlobal = useNoticias();
const crearNoticia = () => {
    console.log('[API CALL] Creando nueva noticia:', form.value);

    noticiasGlobal.value = [
        form.value,
        ...noticiasGlobal.value 
    ];

    alert(`Noticia "${form.value.titulo}" creada y añadida a la página de inicio.`);
    
    router.push('/');
};
</script>
<template>
    <div class="container mt-5">
        <h1 class="mb-4">Crear Nueva Noticia</h1>

        <BForm @submit.prevent="crearNoticia" class="p-4 border rounded shadow-sm">
        
            <BFormGroup label="Título" label-for="titulo" class="mb-3">
                <BFormInput id="titulo" v-model="form.titulo" required />
            </BFormGroup>

            <BFormGroup label="Autor" label-for="autor" class="mb-3">
                <BFormInput id="autor" v-model="form.autor" required />
            </BFormGroup>
            
            <BFormGroup label="Contenido" label-for="contenido" class="mb-3">
                <BFormTextarea id="contenido" v-model="form.contenido" rows="6" required />
            </BFormGroup>

            <div class="d-flex justify-content-end gap-2">
                <BButton type="submit" variant="success">Guardar Noticia</BButton>
                <NuxtLink to="/noticias">
                <BButton variant="secondary">Cancelar</BButton>
                </NuxtLink>
            </div>

        </BForm>
    </div>
</template>

