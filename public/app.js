// public/app.js (Este es el código del lado del cliente/navegador)

// 1. OBTENER REFERENCIAS DE ELEMENTOS HTML
const tablaBody = document.querySelector('#tablaAlumnos tbody');
const tablaHead = document.querySelector('#tablaAlumnos thead tr');

// Obtenemos todos los botones por su ID
const btnTodos = document.querySelector('#btnTodos');
const btnIDM = document.querySelector('#btnIDM');
const btnISCYucatan = document.querySelector('#btnISCYucatan');
const btnAlumnas = document.querySelector('#btnAlumnas'); 
const btnNombres = document.querySelector('#btnNombres'); 


// 2. FUNCIÓN PARA DIBUJAR LA TABLA
function renderizarTabla(alumnos, modoNombre = false) {
    // 2.1 Limpiar y configurar el encabezado de la tabla
    tablaBody.innerHTML = '';
    tablaHead.innerHTML = `
        <th>ID</th>
        <th>Nombre</th>
        <th>Género</th>
        <th>Estado</th>
        <th>Carrera</th>
    `;

    if (alumnos.length === 0) {
        tablaBody.innerHTML = '<tr><td colspan="5">No se encontraron resultados para el filtro.</td></tr>';
        return;
    }

    if (modoNombre) {
        // Modo especial: solo ID y Nombre
        tablaHead.innerHTML = `<th>ID</th><th>Nombre Completo</th>`;
        alumnos.forEach(alumno => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${alumno.id}</td>
                <td>${alumno.first_name} ${alumno.last_name}</td>
            `;
            tablaBody.appendChild(row);
        });
    } else {
        // Modo normal: todas las columnas
        alumnos.forEach(alumno => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${alumno.id}</td>
                <td>${alumno.first_name} ${alumno.last_name}</td>
                <td>${alumno.gender}</td>
                <td>${alumno.estado}</td>
                <td>${alumno.carrera}</td>
            `;
            tablaBody.appendChild(row);
        });
    }
}

// 3. FUNCIÓN PARA OBTENER DATOS DE LA API O ARCHIVO LOCAL
async function obtenerYRenderizar(endpoint, modoEspecial = false) {
    try {
        let datos;

        // Determinar si es una ruta local (como MOCK_DATA.json) o una ruta API
        if (endpoint.startsWith('./MOCK_DATA.json') && !modoEspecial) {
            // Cargar datos completos para modo 'Todos'
            const response = await fetch('./MOCK_DATA.json');
            datos = await response.json();
            
            if (modoEspecial === 'nombres') {
                renderizarTabla(datos, true); 
                return;
            }
        } else if (endpoint.startsWith('./MOCK_DATA.json') && modoEspecial === 'nombres') {
            // Lógica para 'ID + Nombre completo' (filtro local)
            const response = await fetch('./MOCK_DATA.json');
            datos = await response.json();
            renderizarTabla(datos, true); 
            return;
        } else {
            // Petición a la API de Express (e.g., /api/idm, /api/mujeres)
            const response = await fetch(endpoint);
            datos = await response.json();
        }

        // Renderizar los datos obtenidos con el modo normal
        renderizarTabla(datos, false); 

    } catch (error) {
        console.error('Error al obtener o renderizar los datos:', error);
        tablaBody.innerHTML = '<tr><td colspan="5">Error al cargar los datos.</td></tr>';
    }
}

// 4. ASIGNAR EVENTOS A LOS BOTONES

// Botón: Mostrar TODOS (Usa el archivo estático)
btnTodos.addEventListener('click', () => {
    obtenerYRenderizar('./MOCK_DATA.json');
});

// Botón: Alumnos de IDM (Usa la API de Express)
btnIDM.addEventListener('click', () => {
    obtenerYRenderizar('/api/idm');
});

// Botón: Alumnos de ISC en Yucatán (Usa la API de Express)
btnISCYucatan.addEventListener('click', () => {
    obtenerYRenderizar('/api/isc-yucatan');
});

// Botón: Solo Alumnas (Usa la NUEVA API de Express)
btnAlumnas.addEventListener('click', () => {
    obtenerYRenderizar('/api/mujeres'); // <-- Llama al nuevo endpoint
});

// Botón: ID + Nombre completo (Usa el archivo estático y filtra/transforma en el CLIENTE)
btnNombres.addEventListener('click', () => {
    obtenerYRenderizar('./MOCK_DATA.json', 'nombres');
});


// 5. CARGA INICIAL: Mostrar todos los alumnos al cargar la página
obtenerYRenderizar('./MOCK_DATA.json');