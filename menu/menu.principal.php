<nav class="menu-superior">
    <div class="menu-logo">
        <a href="<?php echo $prefijoRuta; ?>index.php">Biblioteca</a>
    </div>

    <div class="menu-enlaces">
        <a href="<?php echo $prefijoRuta; ?>libros/listado.libros.php" class="<?php echo ($paginaActiva == 'libros') ? 'activo' : ''; ?>">Libros</a>
        <a href="<?php echo $prefijoRuta; ?>prestamos/listado.prestamos.php" class="<?php echo ($paginaActiva == 'prestamos') ? 'activo' : ''; ?>">Préstamos</a>

        <?php if ($_SESSION["usuario_rol"] == "admin"): ?>
            <a href="<?php echo $prefijoRuta; ?>usuarios/listado.usuarios.php" class="<?php echo ($paginaActiva == 'usuarios') ? 'activo' : ''; ?>">Usuarios</a>
        <?php endif; ?>

        <span class="usuario-menu">
            Hola, <?php echo $_SESSION["usuario_nombre"]; ?>
        </span>

        <a href="<?php echo $prefijoRuta; ?>logout.php">Cerrar sesión</a>
    </div>
</nav>