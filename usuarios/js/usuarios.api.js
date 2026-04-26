function getUsuarios(callback) {
    fetch("../api/api.usuarios.php")
        .then(respuesta => respuesta.json())
        .then(datos => callback(datos))
        .catch(error => {
            console.error("Error al cargar usuarios:", error);
            callback([]);
        });
}

function saveUsuario(datos, callback) {
    fetch("../api/api.usuarios.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: datos
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al guardar usuario:", error);
        callback(false);
    });
}

function deleteUsuario(id, callback) {
    fetch("../api/api.usuarios.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "eliminar_id=" + encodeURIComponent(id)
    })
    .then(respuesta => respuesta.text())
    .then(resultado => callback(resultado))
    .catch(error => {
        console.error("Error al eliminar usuario:", error);
        callback(false);
    });
}