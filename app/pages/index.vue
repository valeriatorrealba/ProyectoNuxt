<script setup>
import { ref, computed, onServerPrefetch, onMounted } from 'vue';
const DISPLAY_LIMIT = 8; 
const allPokemons = ref([]);
const pending = ref(true);
const searchTerm = ref('');
const error = ref(null);

const fetchAllPokemonDetails = async () => {
    pending.value = true;
    try {
        const listResponse = await $fetch('https://pokeapi.co/api/v2/pokemon?limit=100'); 
        const baseList = listResponse.results;
        
        const detailPromises = baseList.map(async (pokemon) => {
            const urlParts = pokemon.url.split('/');
            const id = urlParts[urlParts.length - 2];
            const detail = await $fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
            
            return {
                id: id,
                name: detail.name,
                height: detail.height,
                weight: detail.weight,
                types: detail.types,
            };
        });

        allPokemons.value = await Promise.all(detailPromises);

    } catch (err) {
        error.value = err;
        console.error("Error fetching Pokémon details:", err);
    } finally {
        pending.value = false;
    }
};

onServerPrefetch(async () => {
    await fetchAllPokemonDetails();
});

onMounted(() => {
    if (allPokemons.value.length === 0) {
        fetchAllPokemonDetails();
    }
});

const filteredPokemons = computed(() => {
    if (!searchTerm.value) {
        return allPokemons.value;
    }
    const term = searchTerm.value.toLowerCase();
    
    return allPokemons.value.filter(pokemon => 
        pokemon.name.toLowerCase().includes(term) || pokemon.id.toString() === term
    );
});

const pokemonsToShow = computed(() => {
    if (searchTerm.value) {
        return filteredPokemons.value;
    } else {
        return allPokemons.value.slice(0, DISPLAY_LIMIT);
    }
});

const capitalize = (value) => {
    if (!value) return '';
    value = value.toString();
    return value.charAt(0).toUpperCase() + value.slice(1);
}
</script>

<template>    
    <div class="pokedex-bg">
        <div class="container py-5">
            <h1 class="text-center text-danger mb-4 fw-bold">Pokédex</h1>
                <div>
                    <b-carousel
                        id="carousel-fade"
                        style="text-shadow: 0px 0px 2px #000"
                        fade
                        indicators
                        img-width="1024"
                        img-height="480"
                    >
                        <b-carousel-slide
                        caption="Pokemon Slide"
                        img-src="https://wallpaperswide.com/download/pichu_pokemon-wallpaper-1600x900.jpg"
                        ></b-carousel-slide>
                        <b-carousel-slide
                        caption="Pokemon Slide"
                        img-src="https://cdn.wallpapersafari.com/45/90/k3bJsa.jpg"
                        ></b-carousel-slide>
                        <b-carousel-slide
                        caption="Pokemon Slide"
                        img-src="https://cdn.wallpapersafari.com/34/80/cjSrn1.jpg"
                        ></b-carousel-slide>
                    </b-carousel>
                </div>

                <div class="row mb-5 justify-content-center mt-4">
                    <div class="col-md-6 col-lg-4">
                        <div class="input-group">
                            <input type="text" class="form-control" placeholder="Busca un Pokémon por nombre..." v-model="searchTerm">
                            <button class="btn btn-outline-danger" type="button" @click="searchTerm = ''">Limpiar</button>
                        </div>
                    </div>
                </div>

                <div v-if="pending" class="text-center my-5">
                    <div class="spinner-border text-danger" role="status">
                        <span class="visually-hidden">Cargando...</span>
                    </div>
                    <p class="mt-2">Cargando la información de los Pokémon...</p>
                </div>
            
                <div v-else-if="pokemonsToShow.length > 0" class="row justify-content-center">
                    <div v-for="pokemon in pokemonsToShow" :key="pokemon.id" class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                        <div class="card pokemon-card shadow-sm h-100">
                            <NuxtLink :to="`/pokemon/${pokemon.id}`" class="text-decoration-none text-dark">
                                <div class="d-flex justify-content-center pt-3">
                                    <img
                                        :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`"
                                        :alt="pokemon.name"
                                        class="card-img-top pokemon-img"
                                    />
                                </div>

                                <div class="card-body text-center">
                                    <h5 class="card-title fw-bold text-dark">{{ capitalize(pokemon.name) }}</h5>
                                    <p class="card-text text-muted">N.° {{ pokemon.id }}</p>
                                    
                                    <hr>

                                    <div class="text-start small">
                                        <p class="mb-1"><strong>Altura:</strong> {{ (pokemon.height / 10).toFixed(1) }} cm</p>
                                        <p class="mb-1"><strong>Peso:</strong> {{ (pokemon.weight / 10).toFixed(1) }} kg</p>
                                        <p class="mb-0">
                                            <strong>Tipo:</strong> 
                                            {{ pokemon.types.map(t => capitalize(t.type.name)).join(', ') }}
                                        </p>
                                    </div>
                                </div>
                            </NuxtLink>
                        </div>
                    </div>
                </div>

                <div v-else class="alert alert-warning text-center mt-5">
                    No se encontraron Pokémon que coincidan con "{{ searchTerm }}".
                </div>
        </div>
    </div>
</template>

<style scoped>
.pokedex-bg {
    min-height: 100vh;
    background-color: #f4f7f8;
}

.pokemon-card {
    border: 1px solid #dee2e6;
    border-radius: 10px;
    transition: transform 0.2s;
    box-shadow: 0 4px 6px rgba(0,0,0,.05);
}

.pokemon-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 12px rgba(0,0,0,.1);
}

.pokemon-img {
    width: 100px;
    height: 100px;
    object-fit: contain;
}

hr {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
}

.btn-outline-danger {
    color: #dc3545;
    border-color: #dc3545;
    background-color: transparent;
}
.btn-outline-danger:hover {
    background-color: #dc3545;
    color: white;
}

.alert-primary {
    background-color: #e0f0ff; 
    border-color: #b3d4ff;
    color: #0c5460;
}
</style>