<?php include "../comprobar_login.php"; ?>

<?php
if ($_SESSION["usuario_rol"] != "admin") {
    header("Location: ../index.php");
    exit;
}
?>

<?php 
$rutaCss = "../css/estilos.css";
$paginaActiva = "usuarios";
$prefijoRuta = "../";
?>
<?php include "../lib/header.php"; ?>

<?php include "../menu/menu.principal.php"; ?>

<div class="contenedor">
    <h1>Listado de Usuarios</h1>

    <div id="mensaje-usuarios"></div>

    <h2>Añadir o editar usuario</h2>

    <input type="hidden" id="usuario_id">

    <input type="text" id="nombre" placeholder="Nombre del usuario">
    <input type="email" id="email" placeholder="Correo electrónico">
    <input type="text" id="dni" placeholder="DNI">
    <input type="password" id="password" placeholder="Contraseña">

    <button onclick="guardarUsuario()">Guardar</button>
    <button onclick="limpiarFormularioUsuario()">Limpiar</button>

    <hr>

    <h2>Buscar usuarios</h2>
    <input type="text" id="busquedaUsuario" placeholder="Escribe un nombre..." onkeyup="filtrarUsuarios()">

    <h2>Tabla de usuarios</h2>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>DNI</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody id="cuerpo-tabla-usuarios">
            <tr>
                <td colspan="5">Sin datos aún</td>
            </tr>
        </tbody>
    </table>
</div>

<script src="js/usuarios.api.js"></script>
<script src="js/usuarios.ui.js"></script>

<?php include "../lib/footer.php"; ?>