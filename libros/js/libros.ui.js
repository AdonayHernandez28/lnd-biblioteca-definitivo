let todosLosLibros = [];

function mostrarMensaje(texto, tipo = "ok") {
    let caja = document.getElementById("mensaje-libros");

    if (!caja) return;

    caja.textContent = texto;
    caja.className = tipo === "error" ? "mensaje error" : "mensaje ok";

    setTimeout(() => {
        caja.textContent = "";
        caja.className = "";
    }, 3000);
}

function renderizarTabla(libros) {
    let cuerpoTabla = document.getElementById("cuerpo-tabla-libros");
    cuerpoTabla.innerHTML = "";

    libros.forEach(libro => {
        let fila = document.createElement("tr");

        if (libro.estado_libro === "prestado") {
            fila.classList.add("libro-prestado");
        }

        let botones = "-";
        let estadoTexto = libro.estado_libro === "prestado" ? "Prestado" : "Disponible";

        if (usuarioRol === "admin") {
            botones = `
                <button onclick="editarLibro(${libro.id}, '${libro.titulo.replace(/'/g, "\\'")}', '${libro.autor.replace(/'/g, "\\'")}')">Editar</button>
                <button onclick="eliminarLibro(${libro.id})">Eliminar</button>
            `;
        } else {
            if (libro.estado_libro === "disponible") {
                botones = `<button onclick="pedirPrestamo(${libro.id})">Pedir préstamo</button>`;
            } else {
                botones = `<span style="color:gray;">No disponible</span>`;
            }
        }

        fila.innerHTML = `
            <td>${libro.id}</td>
            <td>${libro.titulo}</td>
            <td>${libro.autor}</td>
            <td>${estadoTexto}</td>
            <td>${botones}</td>
        `;

        cuerpoTabla.appendChild(fila);
    });

    if (libros.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="5">No se encontraron libros</td>
            </tr>
        `;
    }
}

function cargarLibros() {
    getLibros(function(libros) {
        todosLosLibros = libros;
        renderizarTabla(libros);
    });
}

function filtrarLibros() {
    let texto = document.getElementById("busqueda").value.toLowerCase();

    let filtrados = todosLosLibros.filter(function(libro) {
        return libro.titulo.toLowerCase().includes(texto);
    });

    renderizarTabla(filtrados);
}

function pedirPrestamo(id_libro) {
    let usuario = document.getElementById("usuario_sesion").value;
    let correo = document.getElementById("correo_sesion").value;
    let dni = document.getElementById("dni_sesion").value;
    let fecha = new Date().toISOString().split("T")[0];

    if (usuario === "" || correo === "" || dni === "") {
        mostrarMensaje("Faltan datos del usuario. Revisa tu perfil o DNI.", "error");
        return;
    }

    let datos = "id_libro=" + encodeURIComponent(id_libro) +
                "&usuario=" + encodeURIComponent(usuario) +
                "&correo=" + encodeURIComponent(correo) +
                "&dni=" + encodeURIComponent(dni) +
                "&fecha=" + encodeURIComponent(fecha);

    savePrestamo(datos, function(resultado) {
        if (resultado && resultado.includes("ERROR")) {
            mostrarMensaje("Este libro ya está prestado", "error");
            return;
        }

        mostrarMensaje("Préstamo realizado correctamente");
        cargarLibros();
    });
}

function limpiarFormulario() {
    if (usuarioRol !== "admin") return;

    document.getElementById("libro_id").value = "";
    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";
}

function guardarLibro() {
    if (usuarioRol !== "admin") {
        mostrarMensaje("No tienes permiso para guardar libros", "error");
        return;
    }

    let id = document.getElementById("libro_id").value;
    let titulo = document.getElementById("titulo").value.trim();
    let autor = document.getElementById("autor").value.trim();

    if (titulo === "" || autor === "") {
        mostrarMensaje("Completa el título y el autor", "error");
        return;
    }

    let datos = "";

    if (id) {
        datos = "editar_id=" + encodeURIComponent(id) +
                "&titulo=" + encodeURIComponent(titulo) +
                "&autor=" + encodeURIComponent(autor);
    } else {
        datos = "titulo=" + encodeURIComponent(titulo) +
                "&autor=" + encodeURIComponent(autor);
    }

    saveLibro(datos, function(resultado) {
        limpiarFormulario();
        cargarLibros();

        if (id) {
            mostrarMensaje("Libro actualizado correctamente");
        } else {
            mostrarMensaje("Libro guardado correctamente");
        }
    });
}

function editarLibro(id, titulo, autor) {
    if (usuarioRol !== "admin") {
        mostrarMensaje("No tienes permiso para editar libros", "error");
        return;
    }

    document.getElementById("libro_id").value = id;
    document.getElementById("titulo").value = titulo;
    document.getElementById("autor").value = autor;
    mostrarMensaje("Editando libro seleccionado");
}

function eliminarLibro(id) {

    if (!confirm("¿Seguro que quieres eliminar este libro?")) {
        return;
    }

    deleteLibro(id, function(resultado) {
        limpiarFormulario();
        cargarLibros();
        mostrarMensaje("Libro eliminado correctamente");
    });
}

cargarLibros();