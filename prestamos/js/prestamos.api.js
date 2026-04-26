function getLibrosParaSelect(callback) {
    fetch("../api/api.libros.php")
        .then(respuesta => respuesta.json())
        .then(datos => callback(datos))
        .catch(error => {
            console.error("Error al cargar libros:", error);
            callback([]);
        });
}

function getUsuariosParaSelect(callback) {
    fetch("../api/api.usuarios.php")
        .then(respuesta => respuesta.json())
        .then(datos => callback(datos))
        .catch(error => {
            console.error("Error al cargar usuarios:", error);
            callback([]);
        });
}

function getPrestamos(callback) {
    fetch("../api/api.prestamos.php")
        .then(respuesta => respuesta.json())
        .then(datos => callback(datos))
        .catch(error => {
            console.error("Error al cargar préstamos:", error);
            callback([]);
        });
}

function savePrestamo(datos, callback) {
    fetch("../api/api.prestamos.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: datos
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al guardar préstamo:", error);
        callback(false);
    });
}

function deletePrestamo(id, callback) {
    fetch("../api/api.prestamos.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "eliminar_id=" + encodeURIComponent(id)
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al eliminar préstamo:", error);
        callback(false);
    });
}

function devolverPrestamo(id, callback) {
    fetch("../api/api.prestamos.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "devolver_id=" + encodeURIComponent(id)
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al devolver préstamo:", error);
        callback(false);
    });
}

function ampliarPrestamo(id, callback) {
    fetch("../api/api.prestamos.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "ampliar_id=" + encodeURIComponent(id)
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al ampliar préstamo:", error);
        callback(false);
    });
}