# 🍰 Delicias del Ayer

## 📖 Descripción del Proyecto

**Delicias del Ayer** es una landing page desarrollada para un negocio de postres ubicado en Bucaramanga. El objetivo del sitio es mostrar productos, compartir la historia de la marca, recopilar testimonios de clientes y brindar información de contacto de manera atractiva y accesible.

La propuesta combina una estética moderna con la tradición de recetas familiares, transmitiendo la experiencia de sabores que evocan recuerdos y momentos especiales.

---

# 🎯 Objetivos

* Mostrar el catálogo de productos de forma organizada.
* Diferenciar productos fríos y calientes.
* Permitir a los usuarios filtrar productos según sean dulces o no dulces.
* Compartir la historia del negocio y su identidad.
* Mostrar testimonios de clientes.
* Permitir el registro de nuevos testimonios mediante formularios.
* Informar horarios de atención en tiempo real mediante consumo de API.
* Facilitar el acceso a redes sociales y medios de contacto.

---

# ✨ Características Principales

## 🏠 Inicio

* Banner principal con imagen destacada.
* Mensaje principal:

> "Delicias del Ayer – Sabores que traen recuerdos"

---

## 🍮 Productos

### Categorías

* Productos Fríos
* Productos Calientes

### Información de cada producto

* Nombre
* Imagen
* Descripción
* Experiencia asociada al producto

---

## 🔍 Filtro Dinámico

Permite visualizar productos según su clasificación:

* Dulces
* No dulces

---

## 💬 Testimonios

* Visualización de testimonios en tarjetas.
* Formulario para agregar nuevos comentarios.
* Sistema de calificación mediante estrellas.

---

## 📜 Historia del Negocio

Sección dedicada a contar:

* Tradición familiar.
* Conservación de recetas tradicionales.
* Relación con la ciudad de Bucaramanga.
* Evolución del negocio.

---

## 🕒 Horarios de Atención

* Consulta de hora actual mediante API.
* Indicación automática del estado del negocio:

  * **Abierto**
  * **Cerrado**

---

## 📱 Redes Sociales

Integración con:

* Instagram
* Facebook
* TikTok
* WhatsApp Business

---

# 🎨 Diseño e Identidad Visual

## Paleta de Colores

* Rosa pastel
* Celeste pastel
* Amarillo suave
* Verde menta

## Tipografía

* Poppins
* Quicksand
* Playfair Display

## Diseño Responsive

La página se adapta correctamente a:

* Dispositivos móviles.
* Tablets.
* Computadores de escritorio.

---

# 🛠️ Tecnologías Utilizadas

## HTML5

* Estructura semántica.
* Accesibilidad básica.
* Optimización SEO inicial.

## CSS3

* Flexbox.
* CSS Grid.
* Diseño responsive.
* Animaciones suaves.
* Efectos hover.

## JavaScript (ES6+)

* Menú hamburguesa.
* Filtro dinámico de productos.
* Validación de formularios.
* Consumo de API para horarios.
* Manipulación dinámica del DOM.

---

# 📂 Estructura del Proyecto

```plaintext
/ (Raíz del proyecto)
│
├── .env.example                # Archivo de ejemplo para variables de entorno
├── .gitignore                  # Configuración de archivos excluidos de Git (ej. node_modules)
├── index.html                  # Estructura principal, componentes de la landing page e interfaz de reseñas
├── metadata.json               # Configuración interna del proyecto (nombre, descripción y permisos)
├── package.json                # Configuración de scripts (dev, build, lint) y dependencias de la aplicación
├── package-lock.json           # Registro exacto del árbol de dependencias de npm
├── tsconfig.json               # Configuración del compilador de TypeScript
├── vite.config.ts              # Configuración de empaquetado y servidor con Vite
│
├── assets/                     # Recursos estáticos de la plataforma
│   └── .aistudio/              # Archivos y metadatos específicos del entorno de desarrollo
│
├── css/
│   └── styles.css              # Variables de colores, fuentes personalizadas y reglas de Tailwind CSS
│
├── js/
│   └── main.js                 # Lógica interactiva de usuario, carrito de compras, filtros de productos, 
│                                formularios de reviews y sincronización automática con Google Sheets
│
└── src/                        # Código fuente del entorno React/Vite (en caso de pre-procesamiento)
    ├── App.tsx                 # Componente React principal
    ├── index.css               # Importaciones básicas de estilos y fuentes
    ├── main.tsx                # Punto de entrada de la aplicación en React
    └── assets/                 
        └── images/             # Imágenes optimizadas para la interfaz
            └── milhoja_hero_1780593710313.png # Imagen principal y decorativa del postre insignia (Milhoja)
```

---

# 🚀 Funcionalidades JavaScript

## Menú Hamburguesa

Permite la navegación responsive en dispositivos móviles.

## Filtro de Productos

Filtra dinámicamente productos:

* Dulces.
* No dulces.

## Formulario de Testimonios

Incluye validación de:

* Nombre.
* Comentario.
* Calificación.

## Horario en Tiempo Real

Consumo de API para determinar si el negocio se encuentra abierto o cerrado según la hora actual.

## Interacciones Visuales

* Animaciones Fade-In.
* Hover Effects.
* Transiciones suaves.

---

# 🔎 SEO Básico Implementado

* Meta Description.
* Etiquetas semánticas.
* Jerarquía correcta de títulos.
* Imágenes con atributo ALT.
* Estructura amigable para motores de búsqueda.

---

# 🤖 Prompts Utilizados Durante el Desarrollo

Durante el desarrollo de este proyecto se utilizaron herramientas de inteligencia artificial para la generación del diseño inicial y la estructura base del código.

## 🎨 Prompt Utilizado en Stitch

### Prompt

Actua como un desarrollador web frontend, genera una landing page para un negocio de postres en Bucaramanga con las siguientes especificaciones:

#### Identidad visual

* Paleta de colores: tonos pasteles (rosa suave, celeste, amarillo claro, verde menta).
* Logotipo en la parte superior izquierda.
* Tipografía elegante pero legible (ejemplo: Poppins o Quicksand).
* Diseño mobile-first, adaptable a cualquier dispositivo.

#### Estructura general

* Menú hamburguesa fijo en la parte superior derecha con secciones: Inicio, Productos, Testimonios, Historia, Contacto.
* Banner principal con imagen destacada de postres y texto: "Delicias del Ayer – Sabores que traen recuerdos".
* Footer con redes sociales (Instagram, Facebook, TikTok, WhatsApp Business) y datos de contacto.

#### Secciones

##### 1. Productos

* Separar en dos categorías: Fríos y Calientes.
* Cada producto debe tener:

  * Nombre.
  * Imagen.
  * Descripción de sabores y experiencias.
* Filtro dinámico: mostrar solo productos dulces o no dulces según la información disponible.

##### 2. Testimonios

* Mostrar testimonios de clientes en tarjetas.
* Formulario para que los usuarios puedan subir sus propios testimonios:

  * Nombre.
  * Comentario.
  * Calificación.

##### 3. Historia del negocio

* Apartado especial con texto narrativo sobre tradición, recetas familiares y conexión con Bucaramanga.
* Imágenes antiguas o ilustraciones que refuercen la identidad.

##### 4. Horarios

* Sección que muestre horarios de atención.
* Consumir una API de hora actual para ajustar disponibilidad.

#### Extras

* Integración con redes sociales.
* Animaciones suaves.
* Optimización SEO básica.
* Identidad visual coherente.

#### Requisitos técnicos

* HTML5 semántico.
* CSS3 con Flexbox/Grid.
* JavaScript para filtros, API y validaciones.
* Responsive design.

---

## 💻 Prompt Utilizado en AI Studio

### Prompt

Crea una app con pantallas que se vean así. Puedes vincular imágenes desde el HTML.

Crea una aplicación web basada exactamente en las pantallas y la interfaz gráfica diseñadas en Stitch (ID de pantalla: dc77674c627c49e6ab8815c1aca918a8).

Utiliza únicamente:

* HTML5
* CSS3
* JavaScript Vanilla (ES6+)

### NO utilizar

* React
* Vue
* Angular
* TypeScript
* Node.js
* Vite
* package.json

### Estructura

```plaintext
index.html
/css
/js
```

### Diseño

* Fondo crema suave.
* Texto marrón oscuro.
* Tipografía Playfair Display.

### Hero Section

* "ARTESANÍA DULCE DESDE 1954"
* "Sabores que traen recuerdos"

#### Botones

* Explorar el Catálogo.
* Nuestra Tradición.

### Imagen principal

* Bordes redondeados.
* Tarjeta flotante:

  * "Favorito del Mes - Milhoja de la Casa"

### Navbar

* Logotipo.
* Menú de navegación.
* Indicador:

  * "● Abierto Ahora"
* Iconos de favoritos y carrito.

### Requisitos adicionales

Genera código limpio, modular y completamente en español.

---

## 🏠 Página Principal

![Página Principal](./imagenes/pagina-principal.png)

## 🍰 Sección de Productos

![Sección de Productos](./imagenes/catalogo.png)

## 💬 Sección de Testimonios

![Sección de Testimonios](./imagenes/opiniones.png)

## 📖 Historia del Negocio

![Historia del Negocio](./imagenes/sobre-nosotros.png)

## 📝 Formulario de Testimonios

![Formulario](./imagenes/formulario.png)

## 📱 Vista Responsive

![Vista Responsive](./imagenes/captura-responsive.png)

---

# 👨‍💻 Autor

Proyecto académico desarrollado como práctica de desarrollo web frontend utilizando HTML5, CSS3 y JavaScript Vanilla, aplicando principios de diseño responsive, experiencia de usuario y apoyo de herramientas de inteligencia artificial para el diseño y prototipado inicial.
