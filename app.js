// app.js (En la raíz del proyecto)

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { readFile } from 'fs/promises';

// Carga las variables de entorno del archivo .env
dotenv.config();

const app = express();
// Usa el puerto definido en .env (o 3000 por defecto)
const PORT = process.env.PORT || 3000; 
// Obtiene la ruta de la carpeta raíz del proyecto
const rootDir = process.cwd(); 

// --- CONFIGURACIÓN Y MIDDLEWARES ---

// Middleware para servir archivos estáticos (HTML, CSS, JS, JSON)
// Esto hace que la carpeta 'public' sea accesible en la URL base.
app.use(express.static(path.join(rootDir, 'public')));

// Middleware para que el JSON se vea ordenado en el navegador
app.set('json spaces', 2); 
// Middleware para procesar cuerpos de solicitud JSON (aunque no lo usaremos en GET)
app.use(express.json());

// --- FUNCIÓN HELPER para leer los datos ---
// Esta función lee el JSON como si fuera la base de datos.
async function getAlumnos() {
    const filePath = path.join(rootDir, 'public', 'MOCK_DATA.json');
    // Leer el archivo de datos asíncronamente
    const data = await readFile(filePath, 'utf-8'); 
    return JSON.parse(data);
}

// --- RUTAS API (ENDPOINTS) ---

// ENDPOINT 1: Alumnos de IDM
app.get('/api/idm', async (req, res) => {
    const alumnos = await getAlumnos();
    // Filtrar solo los alumnos con carrera 'IDM'
    const filtro = alumnos.filter(a => a.carrera === 'IDM'); 
    // Devolver la respuesta en formato JSON
    res.json(filtro); 
});

// ENDPOINT 2: Alumnos de ISC de Yucatan
app.get('/api/isc-yucatan', async (req, res) => {
    const alumnos = await getAlumnos();
    // Filtrar por carrera 'ISC' Y estado 'Yucatan'
    const filtro = alumnos.filter(a => a.carrera === 'ISC' && a.estado === 'Yucatan');
    res.json(filtro);
});

// ENDPOINT 3: Mostrar solo mujeres ('Female')
app.get('/api/mujeres', async (req, res) => {
    const alumnos = await getAlumnos();
    // Filtrar por el campo 'gender' igual a 'Female'
    const filtro = alumnos.filter(a => a.gender === 'Female');
    res.json(filtro);
});

// --- RUTA 404 (Siempre debe ir al final) ---
app.use((req, res) => {
    // Si ninguna ruta de arriba coincide, responde con 404
    res.status(404).send("<h1>404</h1><p>Ruta no encontrada.</p>"); 
});

// --- INICIAR SERVIDOR ---
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log(`   - API IDM:         http://localhost:${PORT}/api/idm`);
    console.log(`   - API ISC Yucatan: http://localhost:${PORT}/api/isc-yucatan`);
    console.log(`   - API Mujeres:       http://localhost:${PORT}/api/mujeres`); // <-- ¡LÍNEA AÑADIDA!
});