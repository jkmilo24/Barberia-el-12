# 💈 Barbería El 12 – Aplicación Web con React e Inteligencia Artificial

## 📌 Descripción del proyecto

**Barbería El 12** es una aplicación web desarrollada con React y JavaScript, enfocada en presentar los servicios, estilos, tecnologías y propuesta de valor de una barbería.

El proyecto permite a los usuarios navegar por diferentes secciones, consultar un catálogo de servicios, aplicar filtros, visualizar detalles y utilizar un asistente virtual para resolver preguntas relacionadas con la barbería.

Además, incorpora conceptos de inteligencia artificial mediante un chatbot que puede funcionar en modo demostración o conectarse a un modelo de lenguaje mediante una API compatible con OpenAI.

Este proyecto fue desarrollado como parte de un trabajo académico, aplicando conceptos de programación JavaScript, desarrollo de interfaces con React, manejo de componentes, estados, eventos, promesas e integración de servicios externos.

---

## 🎯 Objetivo general

Desarrollar una aplicación web interactiva para Barbería El 12, utilizando React y JavaScript, que permita presentar información del establecimiento, consultar servicios, conocer las tecnologías utilizadas y establecer una interacción con los usuarios mediante un asistente virtual con funcionalidades de inteligencia artificial.

## 🚀 Tecnologías utilizadas

Las principales tecnologías y herramientas utilizadas son:

| Tecnología | Descripción |
|---|---|
| React 18 | Desarrollo de componentes e interfaces de usuario. |
| JavaScript | Programación de funciones, arreglos, objetos y eventos. |
| Vite 5 | Herramienta para ejecutar y compilar la aplicación. |
| CSS3 | Diseño y estilos visuales. |
| React Hooks | Manejo de estados y efectos. |
| Context API | Administración de información compartida entre componentes. |
| LocalStorage | Almacenamiento del historial de conversaciones. |
| Fetch API | Realización de solicitudes HTTP a servicios externos. |
| API compatible con OpenAI | Conexión del asistente virtual con modelos de inteligencia artificial. |
| Node.js | Entorno necesario para ejecutar las herramientas de desarrollo. |
| Git y GitHub | Control de versiones y almacenamiento del código fuente. |

---

# 🖥️ Descripción de las vistas del proyecto

La aplicación está organizada en cinco vistas principales, cada una con una función específica dentro del sistema.

## 1. 🏠 Vista de inicio (Home)

Es la página principal de Barbería El 12. Su propósito es presentar el establecimiento y permitir que los usuarios conozcan su identidad y propuesta general.

**Características:**
- Presentación de Barbería El 12.
- Información general del establecimiento.
- Sección visual de bienvenida.
- Elementos gráficos relacionados con la barbería.
- Navegación hacia las demás secciones.
- Acceso a las diferentes funcionalidades de la aplicación.

**Requerimientos funcionales:**
- RF01: El sistema debe mostrar una página de bienvenida con información general de Barbería El 12.
- RF02: Debe permitir navegar hacia las diferentes secciones de la aplicación.
- RF03: Debe presentar información visual relacionada con los servicios y la identidad de la barbería.
- RF04: Debe mostrar los elementos de navegación y el pie de página.

## 2. ✂️ Vista de catálogo de servicios (Projects)

Esta sección permite consultar los servicios disponibles mediante un catálogo organizado en tarjetas. El usuario puede buscar, filtrar y visualizar información detallada de cada servicio.

**Características:**
- Visualización de los servicios disponibles.
- Tarjetas con información de cada servicio.
- Filtros por categoría.
- Búsqueda por nombre.
- Paginación de 10 elementos por página.
- Panel lateral para consultar los detalles del servicio seleccionado.
- Navegación entre las diferentes páginas del catálogo.

**Requerimientos funcionales:**
- RF05: El sistema debe mostrar un catálogo de servicios mediante tarjetas.
- RF06: Debe permitir filtrar los servicios por categoría.
- RF07: Debe permitir buscar servicios por su nombre.
- RF08: Debe mostrar un máximo de 10 elementos por página.
- RF09: Debe permitir navegar entre las páginas del catálogo.
- RF10: Debe mostrar los detalles del servicio seleccionado en un panel lateral.

## 3. 💻 Vista de tecnologías (Technologies)

Esta sección presenta las tecnologías y herramientas utilizadas para desarrollar la aplicación web, explicando su importancia dentro del proyecto.

**Características:**
- Presentación de las tecnologías utilizadas.
- Tarjetas informativas.
- Descripción de las herramientas y lenguajes.
- Organización visual de la información.

**Requerimientos funcionales:**
- RF11: El sistema debe presentar las tecnologías utilizadas en el desarrollo del proyecto.
- RF12: Debe mostrar información descriptiva de cada tecnología.
- RF13: Debe organizar la información mediante componentes visuales.

## 4. ⭐ Vista de propuesta de valor (ValueProposal)

Esta sección explica la propuesta de valor de Barbería El 12 y presenta los aspectos que caracterizan al establecimiento.

**Características:**
- Presentación de la propuesta de valor.
- Información sobre los aspectos diferenciadores de la barbería.
- Línea de tiempo con experiencias e información relevante.
- Elementos visuales para organizar el contenido.

**Requerimientos funcionales:**
- RF14: El sistema debe presentar la propuesta de valor de Barbería El 12.
- RF15: Debe mostrar los aspectos que diferencian a la barbería.
- RF16: Debe presentar una línea de tiempo con experiencias e información relevante.

## 5. 💬 Vista de chat y contacto (ChatContact)

Esta sección permite establecer comunicación con la aplicación mediante un asistente virtual y un formulario de contacto.

**Características:**
- Asistente virtual para responder preguntas relacionadas con la barbería.
- Formulario de contacto.
- Historial de conversaciones.
- Almacenamiento de conversaciones mediante LocalStorage.
- Respuestas simuladas mediante Promesas en modo demostración.
- Posibilidad de conexión con un modelo de inteligencia artificial mediante API.

**Requerimientos funcionales:**
- RF17: El sistema debe permitir al usuario interactuar con un asistente virtual.
- RF18: Debe responder preguntas relacionadas con los servicios, precios, duración y recomendaciones.
- RF19: Debe permitir enviar mensajes mediante un formulario de contacto.
- RF20: Debe conservar el historial de conversaciones utilizando LocalStorage.
- RF21: Debe permitir utilizar el chatbot en modo demostración.
- RF22: Debe permitir conectar el asistente con un modelo de inteligencia artificial mediante una API compatible con OpenAI.

---

# ⚙️ Características de las partes del sistema

El sistema está organizado mediante una arquitectura basada en componentes, separando las responsabilidades para facilitar el mantenimiento, la reutilización del código y la organización de la aplicación.

## 1. Componentes (components)

Contienen los elementos visuales reutilizables de la aplicación.

Entre los principales componentes se encuentran:

- **Navbar.jsx:** barra de navegación entre las diferentes vistas.
- **Hero.jsx:** sección visual de bienvenida.
- **Footer.jsx:** pie de página con información general.
- **ServiceCard.jsx:** tarjeta para presentar los servicios.
- **ServiceFilters.jsx:** filtros para buscar y organizar los servicios.
- **ServiceSidebar.jsx:** panel lateral con los detalles del servicio seleccionado.
- **Pagination.jsx:** permite navegar entre las páginas del catálogo.
- **Carousel.jsx:** presenta información mediante un carrusel.
- **Timeline.jsx:** muestra experiencias e información mediante una línea de tiempo.
- **TechnologyCard.jsx:** tarjeta informativa de cada tecnología.
- **Chat.jsx:** interfaz del asistente virtual.
- **ContactForm.jsx:** formulario para enviar mensajes de contacto.

## 2. Contextos (context)

Permiten compartir información entre diferentes componentes sin necesidad de transmitir propiedades manualmente por múltiples niveles.

- **AppContext.jsx:** administra información compartida de la aplicación.
- **ChatContext.jsx:** administra el estado y la información relacionada con las conversaciones del chatbot.

## 3. Datos (data)

Contienen los arreglos y objetos utilizados para almacenar y organizar la información que presenta la aplicación.

- **barbershop.js:** información general de la barbería.
- **services.js:** catálogo de servicios.
- **carouselData.js:** información utilizada en el carrusel.
- **experiences.js:** información de las experiencias de la barbería.
- **technologies.js:** información de las tecnologías utilizadas.

## 4. Hooks personalizados (hooks)

Permiten reutilizar lógica de programación y organizar operaciones específicas.

- **useServices.js:** administra la lógica relacionada con los servicios, como la consulta, búsqueda y filtrado del catálogo.

## 5. Páginas (pages)

Contienen las diferentes vistas principales de la aplicación.

- **Home.jsx:** página de inicio.
- **Projects.jsx:** catálogo de servicios.
- **Technologies.jsx:** presentación de tecnologías.
- **ValueProposal.jsx:** propuesta de valor.
- **ChatContact.jsx:** sección de chat y contacto.

## 6. Servicios (services)

Contienen la lógica encargada de comunicarse con servicios externos.

- **aiService.js:** administra las solicitudes relacionadas con el asistente de inteligencia artificial, incluyendo el envío de mensajes y el procesamiento de respuestas.

## 7. Estilos (styles)

Contienen las reglas CSS responsables de la apariencia visual de la aplicación.

- **global.css:** estilos generales, estructura y reglas visuales globales.
- **components.css:** estilos específicos de los componentes.

## 8. API (api)

Contiene el archivo encargado de gestionar la comunicación entre el frontend y el servicio de inteligencia artificial.

- **chat.js:** funciona como proxy para gestionar las solicitudes al modelo de inteligencia artificial, evitando exponer directamente la clave API en el navegador.

---

# 📂 Estructura del proyecto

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

---

# 🧠 Conceptos de programación aplicados

Durante el desarrollo se implementaron diferentes conceptos de JavaScript y React.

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

---

# 🤖 Inteligencia artificial y chatbot

El proyecto incluye un asistente virtual diseñado para responder preguntas relacionadas con Barbería El 12.

Su implementación contempla los siguientes elementos:

### 1. Prompt Engineering

Se define un prompt de sistema que establece el rol del asistente, su contexto, las funciones que debe realizar y las reglas que debe seguir al responder.

### 2. Optimización de tokens

Se limita el historial de mensajes, se organiza la información del catálogo y se controla la longitud de las respuestas para reducir el tamaño de las solicitudes al modelo.

### 3. Conexión API

Se utiliza una solicitud HTTP mediante Fetch API para comunicarse con un servicio compatible con OpenAI.

### 4. Modo demostración

Permite probar el chatbot sin configurar una clave API, utilizando respuestas simuladas mediante Promesas de JavaScript.

### 5. Seguridad

La clave API se configura mediante variables de entorno y se gestiona desde un proxy, evitando publicarla directamente en el código del navegador.

**Importante:** Para utilizar la conexión real con inteligencia artificial, es necesario configurar el servicio backend o proxy y las variables de entorno correspondientes. El modo demostración permite probar las funcionalidades básicas sin realizar esta configuración.

---

# 📋 Requerimientos técnicos

Para instalar y ejecutar el proyecto se necesitan las siguientes herramientas:

- Node.js versión 18 o superior.
- npm (incluido con Node.js).
- Visual Studio Code o cualquier editor de código.
- Git para clonar el repositorio.
- Un navegador web actualizado, como Google Chrome, Microsoft Edge o Firefox.
- Conexión a internet para descargar dependencias y utilizar servicios externos.

---

# ⚙️ Instalación y ejecución del proyecto

A continuación, se explica el procedimiento para descargar, instalar y ejecutar Barbería El 12 de manera local.

## 1. Clonar el repositorio

Abrir una terminal y ejecutar:

```bash
git clone https://github.com/jkmilo24/Barberia-el-12.git
```

## 2. Ingresar a la carpeta del proyecto

```bash
cd Barberia-el-12
```

## 3. Instalar las dependencias

Ejecutar el siguiente comando para instalar los paquetes necesarios:

```bash
npm install
```

## 4. Configurar las variables de entorno

Si se desea utilizar la conexión real con inteligencia artificial, se debe crear un archivo `.env` a partir de `.env.example` y configurar las variables requeridas por el servicio backend.

**Importante:** No publicar el archivo `.env` ni compartir claves API en GitHub.

Si solamente se desea utilizar el modo demostración, no es necesario configurar una clave API, siempre que el proyecto esté preparado para funcionar en ese modo.

## 5. Ejecutar el proyecto

Iniciar el servidor de desarrollo con:

```bash
npm run dev
```

## 6. Abrir la aplicación en el navegador

Ingresar a la siguiente dirección:

```text
http://localhost:5173
```

Con estos pasos se podrá visualizar y navegar por las diferentes secciones de Barbería El 12.

**Nota sobre el chatbot:** La ejecución de Vite inicia el frontend. Si se utiliza el modo de inteligencia artificial real, también debe estar disponible el entorno o servicio que ejecuta `api/chat.js`, según la configuración del proyecto.

---

# 🏗️ Compilación del proyecto

Para generar la versión optimizada de producción se utiliza:

```bash
npm run build
```

Este comando genera los archivos necesarios para publicar la aplicación.

Para visualizar localmente la versión compilada:

```bash
npm run preview
```

---

# 🔒 Seguridad y buenas prácticas

Durante el desarrollo se consideran algunas prácticas para proteger la información y mantener organizado el proyecto:

- Uso de variables de entorno para almacenar configuraciones sensibles.
- Exclusión de archivos `.env` mediante `.gitignore`.
- Utilización de un proxy para evitar exponer directamente la clave API en el frontend.
- Separación del código en componentes y carpetas.
- Reutilización de componentes para evitar duplicación de código.
- Organización de la información mediante arreglos y objetos.
- Uso de Git y GitHub para el control de versiones.

---

# 👨‍💻 Autoría

Proyecto académico desarrollado como ejercicio de aplicación de conocimientos en:

- Desarrollo de aplicaciones web con React.
- Programación JavaScript.
- Manejo de componentes y estados.
- Consumo de servicios mediante API.
- Conceptos básicos de inteligencia artificial.
- Prompt Engineering y optimización de tokens.
- Diseño de interfaces web.
- Organización y documentación de proyectos de software.

**Nombre del proyecto:** Barbería El 12.

**Tecnologías principales:** React, JavaScript, Vite y CSS3.

**Repositorio:** https://github.com/jkmilo24/Barberia-el-12

---

💈 *Barbería El 12 – Tecnología, estilo e innovación en un solo lugar.*
