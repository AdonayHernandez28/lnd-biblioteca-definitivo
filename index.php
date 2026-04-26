<?php include "comprobar_login.php"; ?>
<?php 
$rutaCss = "css/estilos.css";
$paginaActiva = "inicio";
$prefijoRuta = "";
?>
<?php include "lib/header.php"; ?>

<?php include "menu/menu.principal.php"; ?>

<div class="contenedor">
    <h1>Proyecto Biblioteca</h1>
    <p class="subtitulo">Sistema de gestión de libros y préstamos</p>

    <div class="panel-inicio">
        <div class="tarjeta-inicio">
            <h2>📚 Gestión de libros</h2>
            <p>Administra los libros de la biblioteca. Puedes añadir, editar, eliminar y buscar libros.</p>
            <a class="boton-enlace" href="libros/listado.libros.php">Ir a libros</a>
        </div>

        <div class="tarjeta-inicio">
            <h2>🔄 Gestión de préstamos</h2>
            <p>Controla los préstamos de libros, guarda usuario, correo, DNI, fecha y estado del préstamo.</p>
            <a class="boton-enlace" href="prestamos/listado.prestamos.php">Ir a préstamos</a>
        </div>
    </div>
</div>

<?php include "lib/footer.php"; ?>