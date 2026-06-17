const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Tus datos estructurados como un arreglo de objetos JSON
const serviciosClinica = [
    {
        id: "paseo",
        nombre_principal: "paseo de perros",
        sinonimos: ["paseador", "paseador de perros", "paseo", "llevar al parque al perro", "sacar al perro", "pasear al perro"],
        imagenUrl: "https://ejemplo.com/paseo.jpg",
        detalles: [
            { tipo: "diario", precio: 1200 },
            { tipo: "dos veces", precio: 600 },
            { tipo: "semanal", precio: 350 }
        ]
    },
    {
        id: "entrenamiento",
        nombre_principal: "entrenador de perros",
        sinonimos: ["entrenador", "Entrenar perros", "Obediencia"],
        imagenUrl: "https://ejemplo.com/entrenador.jpg",
        detalles: [
            { tipo: "inicial", precio: 450 },
            { tipo: "avanzado", precio: 800 }
        ]
    },
    {
        id: "veterinaria",
        nombre_principal: "veterinaria",
        sinonimos: ["veterinario", "vacunas", "consulta"],
        imagenUrl: "https://ejemplo.com/veterinaria.jpg",
        detalles: [
            { tipo: "consulta", precio: 500 },
            { tipo: "vacunas", precio: 300 }
        ]
    }
];

// Endpoint 1: Devuelve todos los servicios
app.get('/api/servicios', (req, res) => {
    res.json(serviciosClinica);
});

// Endpoint 2: Busca un servicio específico
app.get('/api/servicios/:nombre', (req, res) => {
    const terminoBusqueda = req.params.nombre.toLowerCase();
    
    const servicioEncontrado = serviciosClinica.find(s => 
        s.nombre_principal === terminoBusqueda || 
        s.sinonimos.map(sin => sin.toLowerCase()).includes(terminoBusqueda)
    );

    if (servicioEncontrado) {
        res.json(servicioEncontrado);
    } else {
        res.status(404).json({ error: "Servicio no encontrado" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API pura corriendo en http://localhost:${PORT}`);
});