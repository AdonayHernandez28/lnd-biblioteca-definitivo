<?php include "../comprobar_login.php"; ?>

<?php 
$rutaCss = "../css/estilos.css";
$paginaActiva = "prestamos";
$prefijoRuta = "../";
?>
<?php include "../lib/header.php"; ?>

<?php include "../menu/menu.principal.php"; ?>

<div class="contenedor">
    <h1>Listado de Préstamos</h1>

    <div id="mensaje-prestamos"></div>

    <h2>Añadir préstamo</h2>

    <input type="hidden" id="prestamo_id">
    <input type="hidden" id="usuario_sesion" value="<?php echo $_SESSION['usuario_nombre']; ?>">
    <input type="hidden" id="correo_sesion" value="<?php echo $_SESSION['usuario_email']; ?>">
    <input type="hidden" id="dni_sesion" value="<?php echo isset($_SESSION['usuario_dni']) ? $_SESSION['usuario_dni'] : ''; ?>">

    <?php if ($_SESSION["usuario_rol"] == "admin"): ?>
        <label>Usuario:</label>
        <select id="id_usuario">
            <option value="">Cargando usuarios...</option>
        </select>
    <?php else: ?>
        <p><strong>Usuario:</strong> <?php echo $_SESSION["usuario_nombre"]; ?></p>
        <p><strong>Correo:</strong> <?php echo $_SESSION["usuario_email"]; ?></p>
        <p><strong>DNI:</strong> <?php echo isset($_SESSION["usuario_dni"]) ? $_SESSION["usuario_dni"] : ""; ?></p>
    <?php endif; ?>

    <label>Libro:</label>
    <select id="id_libro">
        <option value="">Cargando libros...</option>
    </select>

    <input type="date" id="fecha">

    <button onclick="guardarPrestamo()">Guardar</button>
    <button onclick="limpiarFormularioPrestamo()">Limpiar</button>

    <hr>

    <h2>Buscar préstamos</h2>
    <input type="text" id="busquedaPrestamo" placeholder="Escribe un usuario..." onkeyup="filtrarPrestamos()">

    <h2>Tabla de préstamos</h2>

    <div class="tabla-scroll">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Libro</th>
                    <th>Usuario</th>
                    <th>Correo</th>
                    <th>DNI</th>
                    <th>Fecha préstamo</th>
                    <th>Fecha devolución</th>
                    <th>Ampliado</th>
                    <th>Estado</th>
                    <th>Situación</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="cuerpo-tabla-prestamos">
                <tr>
                    <td colspan="11">Sin datos aún</td>
                </tr>
            </tbody>
        </table>
    </div>
</div>

<script>
    const usuarioRol = "<?php echo $_SESSION['usuario_rol']; ?>";
</script>

<script src="js/prestamos.api.js"></script>
<script src="js/prestamos.ui.js"></script>

<?php include "../lib/footer.php"; ?>