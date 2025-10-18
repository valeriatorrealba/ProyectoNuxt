<template>
    <footer class="footer-pokemon pt-5 pb-3 mt-5">
        <div class="container text-center">
            <h5 class="fw-bold mb-3 footer-title-accent">Mi Pokédex</h5>
            <p class="text-white-50">Explora el mundo Pokémon. Tu guía completa para todos los datos de la PokeAPI.</p>

            <div class="d-flex justify-content-center gap-4 mt-4 mb-3">
                <a href="#" aria-label="Pokéball Social">
                    <img src="https://img.icons8.com/color/48/000000/pokeball.png" alt="Pokéball" width="40" class="footer-icon-hover">
                </a>
                <a href="#" aria-label="Pokéball Facebook">
                    <img src="https://img.icons8.com/color/48/000000/pokeball.png" alt="Pokéball" width="40" class="footer-icon-hover">
                </a>
                <a href="#" aria-label="Pokéball Twitter">
                    <img src="https://img.icons8.com/color/48/000000/pokeball.png" alt="Pokéball" width="40" class="footer-icon-hover">
                </a>
            </div>

            <hr class="footer-hr-accent mt-4" />
            <p class="mb-0 text-white-50 small">&copy; {{ new Date().getFullYear() }} Proyecto Nuxt Pokedex. Todos los derechos reservados.</p>
        </div>
    </footer>
</template>


<style scoped>
/* PALETA DE COLORES */
/* Azul Oscuro: #3c5aa6 */
/* Amarillo Vivo: #FFCB05 */
/* Rojo Poké Ball: #cc0000 */

.footer-pokemon {
    background-color: #3c5aa6; 
    color: white;
    border-top-left-radius: 1rem;
    border-top-right-radius: 1rem;
}

.footer-title-accent {
    color: #FFCB05;
    font-size: 1.5rem;
}

.footer-hr-accent {
    border-top: 1px solid #cc0000;
    opacity: 0.5;
}

.footer-icon-hover {
    transition: transform 0.3s ease;
}

.footer-icon-hover:hover {
    transform: scale(1.2);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 15px;
}
</style>