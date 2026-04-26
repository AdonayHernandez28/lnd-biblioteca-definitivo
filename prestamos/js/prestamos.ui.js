let todosLosPrestamos = [];
let todosLosUsuarios = [];

function mostrarMensajePrestamo(texto, tipo = "ok") {
    let caja = document.getElementById("mensaje-prestamos");

    if (!caja) return;

    caja.textContent = texto;
    caja.className = tipo === "error" ? "mensaje error" : "mensaje ok";

    setTimeout(() => {
        caja.textContent = "";
        caja.className = "";
    }, 3000);
}

function cargarUsuariosEnSelect() {
    let select = document.getElementById("id_usuario");

    if (!select) return;

    getUsuariosParaSelect(function (usuarios) {
        todosLosUsuarios = usuarios;
        select.innerHTML = "";

        if (!Array.isArray(usuarios) || usuarios.length === 0) {
            let opcion = document.createElement("option");
            opcion.value = "";
            opcion.textContent = "No hay usuarios disponibles";
            select.appendChild(opcion);
            return;
        }

        let opcionInicial = document.createElement("option");
        opcionInicial.value = "";
        opcionInicial.textContent = "Selecciona un usuario";
        select.appendChild(opcionInicial);

        usuarios.forEach(function (usuario) {
            let opcion = document.createElement("option");
            opcion.value = usuario.id;
            opcion.textContent = usuario.nombre + " - " + usuario.email;
            opcion.dataset.nombre = usuario.nombre;
            opcion.dataset.email = usuario.email;
            opcion.dataset.dni = usuario.dni || "";
            select.appendChild(opcion);
        });
    });
}

function cargarLibrosEnSelect() {
    let select = document.getElementById("id_libro");

    getLibrosParaSelect(function (libros) {
        select.innerHTML = "";

        if (!Array.isArray(libros) || libros.length === 0) {
            let opcion = document.createElement("option");
            opcion.value = "";
            opcion.textContent = "No hay libros disponibles";
            select.appendChild(opcion);
            return;
        }

        let opcionInicial = document.createElement("option");
        opcionInicial.value = "";
        opcionInicial.textContent = "Selecciona un libro";
        select.appendChild(opcionInicial);

        libros.forEach(function (libro) {
            let opcion = document.createElement("option");
            opcion.value = libro.id;
            opcion.textContent = libro.titulo;

            if (libro.estado_libro === "prestado") {
                opcion.disabled = true;
                opcion.textContent = libro.titulo + " (prestado)";
            }

            select.appendChild(opcion);
        });
    });
}

function renderizarTablaPrestamos(prestamos) {
    let cuerpoTabla = document.getElementById("cuerpo-tabla-prestamos");
    cuerpoTabla.innerHTML = "";

    if (!Array.isArray(prestamos) || prestamos.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="11">No se encontraron préstamos</td>
            </tr>
        `;
        return;
    }

    prestamos.forEach(function (prestamo) {
        let fila = document.createElement("tr");

        let hoy = new Date();
        let fechaDevolucion = new Date(prestamo.fecha_devolucion);

        let diferencia = Math.ceil((fechaDevolucion - hoy) / (1000 * 60 * 60 * 24));

        let situacion = "";

        if (prestamo.estado === "devuelto") {
            situacion = "Devuelto";
        } else if (diferencia < 0) {
            situacion = "Retraso " + Math.abs(diferencia) + " días";
            fila.classList.add("prestamo-retrasado");
        } else {
            situacion = "Quedan " + diferencia + " días";
        }

        if (prestamo.estado === "devuelto") {
            situacion = "Devuelto";
        } else if (prestamo.fecha_devolucion && prestamo.fecha_devolucion < hoy) {
            situacion = "Retrasado";
            fila.classList.add("prestamo-retrasado");
        }

        let botones = "-";

        if (usuarioRol === "admin") {
            botones = `
                <button onclick="editarPrestamo(${prestamo.id}, ${prestamo.id_libro}, '${(prestamo.usuario || "").replace(/'/g, "\\'")}', '${(prestamo.correo || "").replace(/'/g, "\\'")}', '${(prestamo.dni || "").replace(/'/g, "\\'")}', '${prestamo.fecha}')">Editar</button>
                <button onclick="eliminarPrestamo(${prestamo.id})">Eliminar</button>
            `;

            if (prestamo.estado === "prestado") {
                botones += ` <button onclick="devolverLibro(${prestamo.id})">Devolver</button>`;

                if (prestamo.ampliado == 0) {
                    botones += ` <button onclick="ampliarLibro(${prestamo.id})">Ampliar 15 días</button>`;
                }
            }
        }

        fila.innerHTML = `
            <td>${prestamo.id}</td>
            <td>${prestamo.titulo}</td>
            <td>${prestamo.usuario}</td>
            <td>${prestamo.correo ?? ""}</td>
            <td>${prestamo.dni ?? ""}</td>
            <td>${prestamo.fecha}</td>
            <td>${prestamo.fecha_devolucion ?? "-"}</td>
            <td>${prestamo.ampliado == 1 ? "Sí" : "No"}</td>
            <td>${prestamo.estado}</td>
            <td>${situacion}</td>
            <td>${botones}</td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}

function cargarPrestamos() {
    getPrestamos(function (prestamos) {
        todosLosPrestamos = prestamos;
        renderizarTablaPrestamos(prestamos);
    });
}

function filtrarPrestamos() {
    let texto = document.getElementById("busquedaPrestamo").value.toLowerCase();

    let filtrados = todosLosPrestamos.filter(function (prestamo) {
        return prestamo.usuario.toLowerCase().includes(texto);
    });

    renderizarTablaPrestamos(filtrados);
}

function limpiarFormularioPrestamo() {
    document.getElementById("prestamo_id").value = "";
    document.getElementById("id_libro").value = "";
    document.getElementById("fecha").value = "";

    let selectUsuario = document.getElementById("id_usuario");
    if (selectUsuario) {
        selectUsuario.value = "";
    }
}

function obtenerDatosUsuarioPrestamo() {
    if (usuarioRol === "admin") {
        let selectUsuario = document.getElementById("id_usuario");

        if (!selectUsuario || selectUsuario.value === "") {
            return null;
        }

        let opcion = selectUsuario.options[selectUsuario.selectedIndex];

        return {
            id_usuario: selectUsuario.value,
            usuario: opcion.dataset.nombre || "",
            correo: opcion.dataset.email || "",
            dni: opcion.dataset.dni || ""
        };
    }

    return {
        id_usuario: "",
        usuario: document.getElementById("usuario_sesion").value,
        correo: document.getElementById("correo_sesion").value,
        dni: document.getElementById("dni_sesion").value
    };
}

function guardarPrestamo() {
    let id = document.getElementById("prestamo_id").value;
    let id_libro = document.getElementById("id_libro").value;
    let fecha = document.getElementById("fecha").value;

    let datosUsuario = obtenerDatosUsuarioPrestamo();

    if (!datosUsuario) {
        mostrarMensajePrestamo("Selecciona un usuario", "error");
        return;
    }

    if (id_libro === "" || datosUsuario.usuario === "" || datosUsuario.correo === "" || datosUsuario.dni === "" || fecha === "") {
        mostrarMensajePrestamo("Completa todos los campos", "error");
        return;
    }

    let datos = "";

    if (id) {
        datos = "editar_id=" + encodeURIComponent(id) +
            "&id_usuario=" + encodeURIComponent(datosUsuario.id_usuario) +
            "&id_libro=" + encodeURIComponent(id_libro) +
            "&usuario=" + encodeURIComponent(datosUsuario.usuario) +
            "&correo=" + encodeURIComponent(datosUsuario.correo) +
            "&dni=" + encodeURIComponent(datosUsuario.dni) +
            "&fecha=" + encodeURIComponent(fecha);
    } else {
        datos = "id_usuario=" + encodeURIComponent(datosUsuario.id_usuario) +
            "&id_libro=" + encodeURIComponent(id_libro) +
            "&usuario=" + encodeURIComponent(datosUsuario.usuario) +
            "&correo=" + encodeURIComponent(datosUsuario.correo) +
            "&dni=" + encodeURIComponent(datosUsuario.dni) +
            "&fecha=" + encodeURIComponent(fecha);
    }

    savePrestamo(datos, function (resultado) {
        if (resultado && resultado.includes("ERROR")) {
            mostrarMensajePrestamo("Este libro ya está prestado o no se puede guardar", "error");
            return;
        }

        limpiarFormularioPrestamo();
        cargarLibrosEnSelect();
        cargarPrestamos();

        if (id) {
            mostrarMensajePrestamo("Préstamo actualizado correctamente");
        } else {
            mostrarMensajePrestamo("Préstamo guardado correctamente");
        }
    });
}

function editarPrestamo(id, id_libro, usuario, correo, dni, fecha) {
    document.getElementById("prestamo_id").value = id;
    document.getElementById("id_libro").value = id_libro;
    document.getElementById("fecha").value = fecha;

    mostrarMensajePrestamo("Editando préstamo seleccionado");
}

function eliminarPrestamo(id) {

    if (!confirm("¿Seguro que quieres eliminar este préstamo?")) {
        return;
    }

    deletePrestamo(id, function(resultado) {
        limpiarFormularioPrestamo();
        cargarLibrosEnSelect();
        cargarPrestamos();
        mostrarMensajePrestamo("Préstamo eliminado correctamente");
    });
}

function devolverLibro(id) {
    devolverPrestamo(id, function (resultado) {
        if (!resultado) {
            mostrarMensajePrestamo("No se pudo devolver el libro", "error");
            return;
        }

        limpiarFormularioPrestamo();
        cargarLibrosEnSelect();
        cargarPrestamos();
        mostrarMensajePrestamo("Libro devuelto correctamente");
    });
}

function ampliarLibro(id) {
    ampliarPrestamo(id, function (resultado) {
        if (resultado && resultado.includes("ERROR")) {
            mostrarMensajePrestamo("Este préstamo no se puede ampliar", "error");
            return;
        }

        limpiarFormularioPrestamo();
        cargarPrestamos();
        mostrarMensajePrestamo("Préstamo ampliado 15 días correctamente");
    });
}

cargarUsuariosEnSelect();
cargarLibrosEnSelect();
cargarPrestamos();