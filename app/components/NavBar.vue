<template>
    <nav class="navbar-pokemon" :class="{ 'bg-dark-pokemon': true }" role="navigation">
        <div class="container d-flex justify-content-between align-items-center">
            <NuxtLink class="navbar-brand-pokemon" to="/" exact-active-class="active">
                Pokédex
            </NuxtLink>

            <div class="nav-links-container">                
                <NuxtLink to="/" class="nav-link-pokemon" exact-active-class="active">Home</NuxtLink>
                <NuxtLink to="/about" class="nav-link-pokemon" exact-active-class="active">About</NuxtLink>
                <NuxtLink to="/noticias" class="nav-link-pokemon" exact-active-class="active">Gestión de Noticias</NuxtLink>    
                <NuxtLink to="/contact" class="nav-link-pokemon" exact-active-class="active">Contact</NuxtLink>
            </div>
        </div>
    </nav>
</template>

<style scoped>
/* PALETA DE COLORES */
/* Azul Oscuro: #3c5aa6 */
/* Amarillo Vivo: #FFCB05 */
/* Rojo Poké Ball: #cc0000 */
/* Amarillo Sombra: #c7a008 */

.navbar-pokemon {
    padding: 1rem 0;
    margin-bottom: 20px;
    border-bottom: 3px solid #FFCB05;
}

.bg-dark-pokemon {
    background-color: #3c5aa6; 
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 15px;
}

.navbar-brand-pokemon {
    font-size: 1.8rem;
    font-weight: 900;
    text-decoration: none;
    color: #FFFFFF;
    text-shadow: 2px 2px 0 #c7a008; 
    transition: color 0.3s;
}

.navbar-brand-pokemon:hover {
    color: #FFFFFF;
}

.nav-links-container {
    display: flex;
    gap: 15px;
}

.nav-link-pokemon {
    text-decoration: none;
    color: #FFFFFF;
    padding: 8px 12px;
    border-radius: 5px;
    font-weight: 500;
    transition: background-color 0.2s, color 0.2s;
}

.nav-link-pokemon:hover {
    background-color: #cc0000;
    color: #FFFFFF;
}

.nav-link-pokemon.active {
    color: #FFCB05;
    font-weight: 700;
    background-color: rgba(0, 0, 0, 0.1);
}
</style>