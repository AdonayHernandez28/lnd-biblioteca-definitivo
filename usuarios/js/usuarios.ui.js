let todosLosUsuarios = [];

function mostrarMensajeUsuario(texto, tipo = "ok") {
    let caja = document.getElementById("mensaje-usuarios");

    if (!caja) return;

    caja.textContent = texto;
    caja.className = tipo === "error" ? "mensaje error" : "mensaje ok";

    setTimeout(() => {
        caja.textContent = "";
        caja.className = "";
    }, 3000);
}

function renderizarTablaUsuarios(usuarios) {
    let cuerpoTabla = document.getElementById("cuerpo-tabla-usuarios");
    cuerpoTabla.innerHTML = "";

    if (!Array.isArray(usuarios) || usuarios.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="5">No se encontraron usuarios</td>
            </tr>
        `;
        return;
    }

    usuarios.forEach(function(usuario) {
        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${usuario.id}</td>
            <td>${usuario.nombre}</td>
            <td>${usuario.email}</td>
            <td>${usuario.dni ?? ""}</td>
            <td>
                <button onclick="editarUsuario(${usuario.id}, '${usuario.nombre.replace(/'/g, "\\'")}', '${usuario.email.replace(/'/g, "\\'")}', '${(usuario.dni || "").replace(/'/g, "\\'")}')">Editar</button>
                <button onclick="eliminarUsuario(${usuario.id})">Eliminar</button>
            </td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}

function cargarUsuarios() {
    getUsuarios(function(usuarios) {
        todosLosUsuarios = usuarios;
        renderizarTablaUsuarios(usuarios);
    });
}

function filtrarUsuarios() {
    let texto = document.getElementById("busquedaUsuario").value.toLowerCase();

    let filtrados = todosLosUsuarios.filter(function(usuario) {
        return usuario.nombre.toLowerCase().includes(texto);
    });

    renderizarTablaUsuarios(filtrados);
}

function guardarUsuario() {
    let id = document.getElementById("usuario_id").value;
    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let dni = document.getElementById("dni").value.trim();
    let password = document.getElementById("password").value.trim();

    if (nombre === "" || email === "" || dni === "") {
        mostrarMensajeUsuario("Completa nombre, email y DNI", "error");
        return;
    }

    let datos = "";

    if (id) {
        datos = "editar_id=" + encodeURIComponent(id) +
                "&nombre=" + encodeURIComponent(nombre) +
                "&email=" + encodeURIComponent(email) +
                "&dni=" + encodeURIComponent(dni);
    } else {
        if (password === "") {
            mostrarMensajeUsuario("Completa la contraseña", "error");
            return;
        }

        datos = "nombre=" + encodeURIComponent(nombre) +
                "&email=" + encodeURIComponent(email) +
                "&dni=" + encodeURIComponent(dni) +
                "&password=" + encodeURIComponent(password);
    }

    saveUsuario(datos, function(resultado) {
        if (resultado && resultado.includes("ERROR")) {
            mostrarMensajeUsuario("No se pudo guardar el usuario", "error");
            return;
        }

        limpiarFormularioUsuario();
        cargarUsuarios();

        if (id) {
            mostrarMensajeUsuario("Usuario actualizado correctamente");
        } else {
            mostrarMensajeUsuario("Usuario guardado correctamente");
        }
    });
}

function editarUsuario(id, nombre, email, dni) {
    document.getElementById("usuario_id").value = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("email").value = email;
    document.getElementById("dni").value = dni;
    document.getElementById("password").value = "";

    mostrarMensajeUsuario("Editando usuario seleccionado");
}

function eliminarUsuario(id) {
    deleteUsuario(id, function(resultado) {
        if (resultado && resultado.includes("ERROR")) {
            mostrarMensajeUsuario("No puedes eliminar tu propio usuario", "error");
            return;
        }

        limpiarFormularioUsuario();
        cargarUsuarios();
        mostrarMensajeUsuario("Usuario eliminado correctamente");
    });
}

function limpiarFormularioUsuario() {
    document.getElementById("usuario_id").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
    document.getElementById("dni").value = "";
    document.getElementById("password").value = "";
}

cargarUsuarios();