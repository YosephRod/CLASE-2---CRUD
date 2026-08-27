

let mascotas = [
    { "id": 1, "nombre": "Firulais", "especie": "Perro", "edad": 3, "adoptado": false}
];

const obtenerMascotas = (req, res) => {
    res.json(mascotas);
};

const obtenerMascotaPorId = (req, res) => {
    const id = parseInt(req.params.id);
    const libro = mascotas.find((b) => b.id === id);

    if (!libro){
        return res.status(404).json({ mensaje: "Mascota no encontrada"});
    }

    res.json(mascotas);
}

/*------------------------------------------------------------------------*/

const crearMascota = (req, res) => {
    const {nombre, especie, edad, adoptado } = req.body;

    if (!nombre || !especie || !edad || adoptado === undefined) {
        return res.status(400).json({ mensaje: "No se han ingresado todos los datos necesarios de la mascota" });
    }

    const nuevaMascota = {
        id: mascotas.length > 0 ? mascotas[mascotas.length - 1].id + 1 : 1,
        nombre,
        especie,
        edad,
        adoptado
    };

    mascotas.push(nuevaMascota);
    res.status(201).json(nuevaMascota)
};

/*------------------------------------------------------------------------*/
const actualizarMascota = (req, res) => {
    const id = parseInt(req.params.id);
    const {nombre, especie, edad, adoptado } = req.body;

    const index = mascotas.findIndex((b) => b.id === id);

    if(index === -1) {
    return res.status(404).json({ mensaje: "Mascota no encontrada" });
    }

    mascotas[index] = {
        ...mascotas[index],
        nombre: nombre || mascotas[index].nombre,
        especie: especie || mascotas[index].especie,
        edad: edad || mascotas[index].edad,
        adoptado: adoptado || mascotas[index].adoptado
    };

    res.json(mascotas[index]);
}

/*------------------------------------------------------------------------*/
const eliminarMascota = (req, res) => {
    const id = parseInt(req.params.id);
    const index = mascotas.findIndex((b) => b.id === id);

    if(index === -1) {
    return res.status(404).json({ mensaje: "Mascota no encontrada" });
    }

    mascotas = mascotas.filter((b) => b.id !== id);
    res.json({ mensaje: "Mascota eliminada correctamente" });
};

module.exports = {obtenerMascotas, obtenerMascotaPorId, crearMascota, actualizarMascota, eliminarMascota};


