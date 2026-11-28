# 💈 Barbería El 12 – Aplicación Web con React e Inteligencia Artificial

## 📌 Descripción del proyecto

**Barbería El 12** es una aplicación web desarrollada con React y JavaScript, enfocada en presentar los servicios, estilos, tecnologías y propuesta de valor de una barbería.

El proyecto permite a los usuarios navegar por diferentes secciones, consultar un catálogo de servicios, aplicar filtros, visualizar detalles y utilizar un asistente virtual para resolver preguntas relacionadas con la barbería.

Además, incorpora conceptos de inteligencia artificial mediante un chatbot que puede funcionar en modo demostración o conectarse a un modelo de lenguaje mediante una API compatible con OpenAI.

Este proyecto fue desarrollado como parte de un trabajo académico, aplicando conceptos de programación JavaScript y desarrollo de interfaces con React.

## 🚀 Tecnologías utilizadas

Las principales tecnologías y herramientas utilizadas son:

- **React 18:** desarrollo de componentes e interfaces.
- **JavaScript:** programación de funciones, arreglos, objetos y eventos.
- **Vite 5:** herramienta para ejecutar y compilar la aplicación.
- **CSS3:** diseño y estilos visuales.
- **React Hooks:** manejo de estados y efectos.
- **Context API:** administración de información compartida entre componentes.
- **LocalStorage:** almacenamiento del historial de conversaciones.
- **API compatible con OpenAI:** conexión del asistente virtual con modelos de inteligencia artificial.

## ✨ Funcionalidades principales

### 1. Página de inicio
- Presentación de Barbería El 12.
- Información general del establecimiento.
- Sección visual de bienvenida.
- Navegación hacia las demás secciones.

### 2. Catálogo de servicios
- Visualización de los servicios disponibles.
- Tarjetas con información de cada servicio.
- Filtros por categoría y nombre.
- Paginación de 10 elementos por página.
- Panel lateral para consultar los detalles del servicio seleccionado.

### 3. Sección de tecnologías
- Presentación de las tecnologías utilizadas en el desarrollo.
- Componentes visuales para mostrar información.

### 4. Propuesta de valor
- Presentación de la propuesta de valor de la barbería.
- Línea de tiempo con información y experiencias.

### 5. Chat y contacto
- Asistente virtual para responder preguntas sobre servicios, precios, duración y recomendaciones.
- Formulario de contacto.
- Historial de conversaciones.
- Conservación del historial mediante LocalStorage.

### 6. Integración de inteligencia artificial
- Modo demostración con respuestas simuladas mediante Promesas.
- Posibilidad de conectar un modelo de inteligencia artificial mediante API.
- Uso de Prompt Engineering para definir el comportamiento del asistente.
- Optimización de tokens para reducir el tamaño de las solicitudes.
- Protección de la clave API mediante un proxy que evita exponerla directamente en el frontend.

## 📂 Estructura del proyecto

```text
barberia-el-12/
│
├── api/
│   └── chat.js
│
├── public/
│   └── img/
│       ├── imágenes
│       └── iconos SVG
│
├── src/
│   ├── components/
│   │   ├── Chat.jsx
│   │   ├── ContactForm.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Footer.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── ServiceFilters.jsx
│   │   ├── ServiceSidebar.jsx
│   │   ├── Pagination.jsx
│   │   ├── Carousel.jsx
│   │   ├── Timeline.jsx
│   │   └── TechnologyCard.jsx
│   │
│   ├── context/
│   │   ├── AppContext.jsx
│   │   └── ChatContext.jsx
│   │
│   ├── data/
│   │   ├── barbershop.js
│   │   ├── services.js
│   │   ├── carouselData.js
│   │   ├── experiences.js
│   │   └── technologies.js
│   │
│   ├── hooks/
│   │   └── useServices.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── Technologies.jsx
│   │   ├── ValueProposal.jsx
│   │   └── ChatContact.jsx
│   │
│   ├── services/
│   │   └── aiService.js
│   │
│   ├── styles/
│   │   ├── global.css
│   │   └── components.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Instalación y ejecución

Para ejecutar el proyecto localmente se necesita tener instalado Node.js 18 o una versión superior y Visual Studio Code.

**1. Clonar el repositorio**

```bash
git clone https://github.com/jkmilo24/Barberia-el-12.git
```

**2. Ingresar a la carpeta del proyecto**

```bash
cd barberia-el-12
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Ejecutar el proyecto**

```bash
npm run dev
```

**5. Abrir en el navegador**

```text
http://localhost:5173
```

## 🧠 Conceptos de programación aplicados

Durante el desarrollo se implementaron diferentes conceptos de JavaScript y React:

| Concepto | Aplicación en el proyecto |
|---|---|
| Funciones | Operaciones de filtros, navegación y procesamiento de mensajes. |
| Arreglos y objetos | Almacenamiento de servicios, tecnologías y experiencias. |
| map() | Recorrido de servicios y generación de componentes. |
| filter() | Filtrado del catálogo de servicios. |
| find() | Búsqueda de un servicio seleccionado. |
| slice() | Implementación de la paginación. |
| Eventos | onClick, onChange y onSubmit. |
| Promesas | Simulación de carga de servicios y respuestas del chatbot. |
| async/await | Procesamiento de solicitudes y respuestas de la API. |
| useState | Administración de estados en los componentes. |
| useEffect | Ejecución de procesos cuando cambian determinados estados. |
| useContext | Compartir información de navegación y conversaciones. |
| Props | Comunicación de información entre componentes. |

## 🤖 Inteligencia artificial y chatbot

El proyecto incluye un asistente virtual diseñado para responder preguntas relacionadas con Barbería El 12.

Su implementación contempla los siguientes elementos:

- **Prompt Engineering:** se define un prompt de sistema que establece el rol del asistente, su contexto y las reglas de respuesta.
- **Optimización de tokens:** se limita el historial de mensajes, se comprime la información del catálogo y se controla la longitud de las respuestas.
- **Conexión API:** se utiliza una solicitud HTTP mediante fetch para comunicarse con un servicio compatible con OpenAI.
- **Modo demostración:** permite probar el chatbot sin configurar una clave API, utilizando respuestas simuladas.
- **Seguridad:** la clave API se configura mediante variables de entorno y se gestiona desde un proxy, evitando publicarla en el código del navegador.

## 🏗️ Compilación del proyecto

Para generar la versión de producción se utiliza:

```bash
npm run build
```

Para visualizar localmente la versión compilada:

```bash
npm run preview
```

## 👨‍💻 Autoría

Proyecto académico desarrollado como ejercicio de aplicación de conocimientos en:

- Desarrollo de aplicaciones web con React.
- Programación JavaScript.
- Manejo de componentes y estados.
- Consumo de servicios mediante API.
- Conceptos básicos de inteligencia artificial.
- Diseño de interfaces web.

**Proyecto:** Barbería El 12  
**Tecnologías principales:** React, JavaScript, Vite y CSS3.

---

*Barbería El 12 – Tecnología, estilo e innovación en un solo lugar.
