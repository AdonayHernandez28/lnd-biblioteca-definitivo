function getLibros(callback) {
    fetch("../api/api.libros.php")
        .then(respuesta => respuesta.json())
        .then(datos => callback(datos))
        .catch(error => {
            console.error("Error al cargar libros:", error);
            callback([]);
        });
}

function saveLibro(datos, callback) {
    fetch("../api/api.libros.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: datos
    })
    .then(respuesta => respuesta.text())
    .then(resultado => {
        console.log("Respuesta guardar:", resultado);
        callback(resultado);
    })
    .catch(error => {
        console.error("Error al guardar libro:", error);
        callback(false);
    });
}

function deleteLibro(id, callback) {
    fetch("../api/api.libros.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "eliminar_id=" + encodeURIComponent(id)
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al eliminar libro:", error);
        callback(false);
    });
}