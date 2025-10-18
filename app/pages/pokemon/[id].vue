<script setup>
const route = useRoute();
const pokemonId = route.params.id;

const { data: pokemon, error } = await useFetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`, {
    transform: (data) => {
        data.id = pokemonId;
        return data;
    }
});

const capitalize = (value) => {
    if (!value) return '';
    value = value.toString();
    return value.charAt(0).toUpperCase() + value.slice(1);
}

useHead({
    title: pokemon.value ? `${capitalize(pokemon.value.name)} | Pokedex` : 'Pokémon Detalle'
});
</script>

<template>
    <div class="container mt-5">
        <NuxtLink to="/" class="btn btn-secondary mb-4">← Volver a la Lista</NuxtLink>

        <div v-if="pokemon" class="card text-center shadow-lg">
            <div class="card-body">
                <h1 class="card-title">{{ capitalize(pokemon.name) }}</h1>
                
                <img :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`" alt="Sprite del Pokémon" class="mb-3" style="width: 150px; height: 150px;"/>

                <div class="card-text text-start mx-auto" style="max-width: 400px;">
                    <p><strong>ID:</strong> {{ pokemon.id }}</p>
                    <p><strong>Altura:</strong> {{ pokemon.height / 10 }} m</p>
                    <p><strong>Peso:</strong> {{ pokemon.weight / 10 }} kg</p>

                    <h5 class="mt-3">Tipos:</h5>
                    <div>
                        <span v-for="typeInfo in pokemon.types" :key="typeInfo.slot" class="badge text-bg-primary me-2">
                        {{ capitalize(typeInfo.type.name) }}
                        </span>
                    </div>

                    <h5 class="mt-3">Habilidades:</h5>
                    <ul class="list-unstyled">
                        <li v-for="abilityInfo in pokemon.abilities" :key="abilityInfo.ability.name">
                        {{ capitalize(abilityInfo.ability.name) }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div v-else-if="error" class="alert alert-danger mt-4">Pokémon no encontrado o error de carga.</div>
    </div>
</template>

