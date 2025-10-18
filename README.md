# Investigación Teórica: Librerías UI y Métodos de Renderizado

## 1. Librerías de Componentes UI (Vue)

A continuación, se presentan las **características principales**, **ventajas** y **desventajas** de tres populares librerías de interfaz de usuario utilizadas en **Vue**.

## 1.1. BootstrapVue (Legacy / Nuxt 2)

| **Característica** | **Ventajas** | **Desventajas** |
|--------------------|--------------|-----------------|
| Implementa los componentes y el sistema de grilla (Grid) del framework Bootstrap 4 usando componentes nativos de Vue. | **Curva de Aprendizaje Baja:** Ideal si el desarrollador ya conoce Bootstrap CSS. | **Obsoleto:** Está descontinuado y no es compatible con Vue 3 ni Nuxt 3/4 (reemplazado por BootstrapVueNext). |
| Alto número de componentes listos para usar basados en el estándar web más popular. | **Comunidad Grande:** Se beneficia del vasto ecosistema de documentación de Bootstrap. | **Dependencia de Vue 2:** Requiere migración a versiones más nuevas de librerías para entornos modernos. |

### 1.2. Vuetify

| **Característica** | **Ventajas** | **Desventajas** |
|--------------------|--------------|-----------------|
| Framework de componentes basado en las directrices de Material Design de Google. Ofrece un diseño limpio y moderno con una rica personalización a través de *props*. | **Completo:** Ofrece uno de los conjuntos de componentes más grandes (cubriendo casi cualquier necesidad de UI/UX). | **Tamaño del Bundle:** Tiende a ser grande si no se configura para la importación bajo demanda (*tree-shaking*). |
| Soporte nativo para temas, iconos, animaciones y diseño *responsive* (v3 soporta Vue 3 y Nuxt 3/4). | **Consistencia:** Proporciona un lenguaje de diseño cohesivo y profesional de forma predeterminada. | **Estilo Opinionado:** El diseño Material Design puede no ser adecuado si se necesita una estética visual totalmente personalizada o diferente. |


### 1.3. Buefy

| **Característica** | **Ventajas** | **Desventajas** |
|--------------------|--------------|-----------------|
| Implementación ligera y modular de componentes Vue basados en el framework CSS Bulma. Se enfoca en la simplicidad y la instalación de bajo impacto. | **Ligero y Modular:** Instala solo los componentes necesarios, resultando en un tamaño de *bundle* pequeño. | **Menos Componentes:** Posee un conjunto más limitado de componentes complejos en comparación con Vuetify. |
| Utiliza clases CSS simples y legibles. | **Fácil de Usar:** Mantiene una sintaxis muy declarativa y limpia, similar a la de Vue. | **Dependencia de Bulma:** Requiere la instalación del CSS de Bulma además del paquete de componentes Vue. |

---

## 2. Renderizado del Lado del Servidor (SSR) vs. Cliente (CSR)

### Server Side Rendering (SSR)

El **Renderizado del Lado del Servidor (SSR)** es una técnica donde el servidor ejecuta la aplicación Vue/Nuxt, obtiene los datos y genera el HTML completo de la página antes de enviarlo al navegador.

#### ¿Cómo Funciona?

1. **Petición:** El navegador solicita una URL.  
2. **Ejecución en Servidor:** El servidor de Nuxt ejecuta el código Vue (incluyendo `onServerPrefetch` o `useFetch`), renderiza el componente a una cadena de HTML.  
3. **Entrega:** El servidor envía el HTML pre-renderizado al navegador.  
4. **Hidratación (Hydration):** El navegador muestra el HTML inmediatamente (el contenido es visible). Luego, el JavaScript se carga en segundo plano y “activa” el HTML estático, convirtiéndolo en una aplicación interactiva de Vue.

#### Ventajas (SSR)

- **SEO Optimizado:** Los crawlers de búsqueda indexan el contenido completo inmediatamente.  
- **Mejor Rendimiento Inicial (FCP):** El contenido es visible rápidamente, mejorando la experiencia del usuario.  

#### Desventajas (SSR)

- **Mayor Carga en el Servidor:** El servidor debe procesar el renderizado por cada petición.  
- **Mayor Tiempo de Respuesta (TTFB):** El tiempo hasta la primera respuesta es más largo porque el servidor debe esperar por los datos y renderizar el HTML.



### Client Side Rendering (CSR)

El **Renderizado del Lado del Cliente (CSR)** es el método tradicional de las *Single Page Applications (SPA)*. El servidor solo envía un archivo HTML mínimo y un *bundle* de JavaScript.

#### ¿Cómo Funciona?

1. **Petición:** El navegador solicita una URL.  
2. **Entrega:** El servidor envía un HTML casi vacío (un *loader* y etiquetas de script).  
3. **Ejecución en Cliente:** El navegador descarga y ejecuta el JavaScript, que luego hace las peticiones a la API.  
4. **Renderizado:** El código JavaScript construye el DOM en el navegador, y el contenido se vuelve visible e interactivo.

#### Ventajas (CSR)

- **Despliegue Sencillo:** Solo requiere servir archivos estáticos (no necesita un servidor de aplicación Node.js).  
- **Menor Carga en Servidor:** Todo el trabajo de renderizado lo realiza el dispositivo del usuario.  
- **Transiciones Rápidas:** Una vez cargada, la navegación entre rutas es instantánea.  

#### Desventajas (CSR)

- **Peor SEO:** Los crawlers pueden tener dificultades para indexar el contenido, ya que aparece tarde.  
- **Peor Rendimiento Inicial (FCP):** El usuario ve una pantalla en blanco o un *loader* hasta que el JavaScript se descarga y se ejecuta por completo.  
- **Dependencia de JS:** Si el JavaScript falla o está deshabilitado, la página no mostrará contenido.

