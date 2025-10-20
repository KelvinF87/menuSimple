# 🍽️ Menú de Restaurante con React

Este es un proyecto simple creado con React y Vite que muestra un menú de platos de mariscos (Seafood). Los datos se obtienen dinámicamente desde la API pública [TheMealDB](https://www.themealdb.com/api.php).

La aplicación maneja estados de carga y posibles errores durante la solicitud a la API, y renderiza una lista de platos con un precio generado aleatoriamente.

## ✨ Características

* **Consumo de API:** Obtiene datos de `TheMealDB` usando `fetch`.
* **Gestión de Estado:** Utiliza los hooks `useState` y `useEffect` para manejar los platos, el estado de carga y los errores.
* **Componentes Reutilizables:** Estructurado en componentes (como `MenuList` y `MenuItem`) para una mejor organización.
* **Manejo de Carga y Errores:** Muestra un indicador de carga (`loader`) mientras se esperan los datos y un mensaje de error si la petición falla.

## 🛠️ Tecnologías Utilizadas

* **React 19**
* **Vite** (Como entorno de desarrollo y bundler)
* **JSX**
* **CSS** (Estilos básicos y un fondo personalizado)
* **JavaScript (ES6+)** (Fetch, Promesas, Mapeo de arrays)

## 📁 Estructura del Proyecto

El proyecto está organizado con una estructura clara de componentes:

/menu-restaurante |-- /src | |-- /assets | | -- fondo.jpg | |-- /components | | |-- MenuItem.jsx (Muestra un solo plato del menú) | | -- MenuList.jsx (Muestra la lista de componentes MenuItem) | |-- App.css (Estilos para App y componentes) | |-- App.jsx (Componente principal, maneja la lógica y el estado) | |-- index.css (Estilos globales) | -- main.jsx (Punto de entrada de React) |-- package.json (Dependencias y scripts) -- vite.config.js (Configuración de Vite)


### Descripción de Componentes

1.  **`main.jsx`**: Es el punto de entrada. Renderiza el componente `App` dentro del `StrictMode` de React.
2.  **`App.jsx`**: Es el componente contenedor principal.
    * Maneja toda la lógica de estado (`meals`, `loading`, `error`).
    * Usa `useEffect` para realizar la llamada `fetch` a la API al montarse.
    * Procesa la respuesta: añade un precio aleatorio y una categoría a cada plato.
    * Renderiza condicionalmente el `loader`, el mensaje de `error` o el componente `MenuList`.
3.  **`MenuList.jsx`**: Un componente de presentación que recibe la lista de platos (`meals`) como *prop*. Itera (mapea) sobre la lista y renderiza un componente `MenuItem` para cada plato.
4.  **`MenuItem.jsx`**: Un componente de presentación que recibe las propiedades de un solo plato (`nombre`, `imagen`, `precio`, `categoria`) y las muestra en formato de tarjeta.

## 🚀 Instalación y Uso Local

Para ejecutar este proyecto en tu máquina local, sigue estos pasos:

1.  **Clona el repositorio**
    ```bash
    git clone [https://github.com/tu-usuario/tu-repositorio.git](https://github.com/tu-usuario/tu-repositorio.git)
    ```

2.  **Navega al directorio del proyecto**
    ```bash
    cd menu-restaurante
    ```

3.  **Instala las dependencias**
    ```bash
    npm install
    ```

4.  **Inicia el servidor de desarrollo**
    ```bash
    npm run dev
    ```

5.  Abre tu navegador y visita [http://localhost:5173](http://localhost:5173) (o el puerto que indique Vite en tu terminal).

## 🖼️ Vistazo
1ro Lo primero que hice fue crear la estructura a usar:
     ./src/assets/estructura.png


2do cree el componente Menuitem quien dibujara la linea mediante props:
     ./src/assets/menuitem.png

3ro cree el componente Menulist el cual usa el componente Menuitem y les pasa la data   mediante el props.:
   ./src/assets/menulist.png

4to uso mi componente principal app para importar a MenuList que a su vez importa a Menuitem y les paso la data usando fetch y a su vez una promesa. siempre controlando la carga mediante el hooks useState y useEffect y controlando el error en caso de que suceda.  

## 📦 Dependencias del Proyecto

**Dependencias Principales:**
* `react`: ^19.1.1
* `react-dom`: ^19.1.1

**Dependencias de Desarrollo:**
* `@vitejs/plugin-react`: ^5.0.4
* `eslint`: ^9.36.0
* `vite`: ^7.1.7
* *(y otras herramientas de linting y tipos)*

Kelvin Jose Familia Adames

https://github.com/KelvinF87/menuSimple.git