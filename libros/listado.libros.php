<?php include "../comprobar_login.php"; ?>

<?php 
$rutaCss = "../css/estilos.css";
$paginaActiva = "libros";
$prefijoRuta = "../";
?>
<?php include "../lib/header.php"; ?>

<?php include "../menu/menu.principal.php"; ?>

<div class="contenedor">
    <h1>Listado de Libros</h1>

    <div id="mensaje-libros"></div>

    <input type="hidden" id="usuario_sesion" value="<?php echo $_SESSION['usuario_nombre']; ?>">
    <input type="hidden" id="correo_sesion" value="<?php echo $_SESSION['usuario_email']; ?>">
    <input type="hidden" id="dni_sesion" value="<?php echo isset($_SESSION['usuario_dni']) ? $_SESSION['usuario_dni'] : ''; ?>">

    <?php if ($_SESSION["usuario_rol"] == "admin"): ?>
        <h2>Añadir o editar libro</h2>

        <input type="hidden" id="libro_id">

        <input type="text" id="titulo" placeholder="Título del libro">
        <input type="text" id="autor" placeholder="Autor del libro">
        <button onclick="guardarLibro()">Guardar</button>
        <button onclick="limpiarFormulario()">Limpiar</button>

        <hr>
    <?php endif; ?>

    <h2>Buscar libros</h2>
    <input type="text" id="busqueda" placeholder="Escribe un título..." onkeyup="filtrarLibros()">

    <h2>Tabla de libros</h2>

    <table id="tabla-libros">
        <thead>
            <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody id="cuerpo-tabla-libros"></tbody>
    </table>
</div>

<script>
    const usuarioRol = "<?php echo $_SESSION['usuario_rol']; ?>";
</script>

<script src="js/libros.api.js"></script>
<script src="../prestamos/js/prestamos.api.js"></script>
<script src="js/libros.ui.js"></script>

<?php include "../lib/footer.php"; ?>