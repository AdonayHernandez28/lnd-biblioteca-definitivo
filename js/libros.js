function cargarLibros() {
    fetch("api/api.libros.php")
        .then(respuesta => respuesta.json())
        .then(libros => {
            let lista = document.getElementById("lista-libros");
            lista.innerHTML = "";

            libros.forEach(libro => {
                let item = document.createElement("li");
                item.innerHTML = `
                    ${libro.titulo} - ${libro.autor}
                    <button onclick="editarLibro(${libro.id}, '${libro.titulo}', '${libro.autor}')">Editar</button>
                    <button onclick="eliminarLibro(${libro.id})">Eliminar</button>
                `;
                lista.appendChild(item);
            });
        });
}

function guardarLibro() {
    let id = document.getElementById("libro_id").value;
    let titulo = document.getElementById("titulo").value;
    let autor = document.getElementById("autor").value;

    let datos = "";

    if (id) {
        datos = "editar_id=" + encodeURIComponent(id) +
                "&titulo=" + encodeURIComponent(titulo) +
                "&autor=" + encodeURIComponent(autor);
    } else {
        datos = "titulo=" + encodeURIComponent(titulo) +
                "&autor=" + encodeURIComponent(autor);
    }

    fetch("api/api.libros.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: datos
    })
    .then(respuesta => respuesta.text())
    .then(resultado => {
        document.getElementById("libro_id").value = "";
        document.getElementById("titulo").value = "";
        document.getElementById("autor").value = "";
        cargarLibros();
    });
}

function editarLibro(id, titulo, autor) {
    document.getElementById("libro_id").value = id;
    document.getElementById("titulo").value = titulo;
    document.getElementById("autor").value = autor;
}

function eliminarLibro(id) {
    fetch("api/api.libros.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "eliminar_id=" + encodeURIComponent(id)
    })
    .then(respuesta => respuesta.text())
    .then(resultado => {
        cargarLibros();
    });
}

cargarLibros();