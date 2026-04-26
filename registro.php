<?php
include "db.php";

$mensaje = "";
$tipoMensaje = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = trim($_POST["nombre"]);
    $email = trim($_POST["email"]);
    $dni = trim($_POST["dni"]);
    $password = trim($_POST["password"]);

    if ($nombre == "" || $email == "" || $dni == "" || $password == "") {
        $mensaje = "Completa todos los campos";
        $tipoMensaje = "error";
    } else {
        $check = "SELECT * FROM usuarios WHERE email = '$email'";
        $resultadoCheck = $conexion->query($check);

        if ($resultadoCheck->num_rows > 0) {
            $mensaje = "Ya existe un usuario con ese correo";
            $tipoMensaje = "error";
        } else {
            $passwordHash = password_hash($password, PASSWORD_DEFAULT);

            $sql = "INSERT INTO usuarios (nombre, email, dni, password)
                    VALUES ('$nombre', '$email', '$dni', '$passwordHash')";

            if ($conexion->query($sql)) {
                $mensaje = "Usuario registrado correctamente";
                $tipoMensaje = "ok";
            } else {
                $mensaje = "No se pudo registrar el usuario";
                $tipoMensaje = "error";
            }
        }
    }
}
?>

<?php 
$rutaCss = "css/estilos.css";
?>
<?php include "lib/header.php"; ?>

<div class="contenedor">
    <h1>Registro de usuario</h1>
    <p class="subtitulo">Crea una cuenta para acceder a la biblioteca</p>

    <?php if ($mensaje != ""): ?>
        <div class="mensaje <?php echo $tipoMensaje; ?>">
            <?php echo $mensaje; ?>
        </div>
    <?php endif; ?>

    <form method="POST" action="registro.php">
        <input type="text" name="nombre" placeholder="Nombre completo" required>
        <input type="email" name="email" placeholder="Correo electrónico" required>
        <input type="text" name="dni" placeholder="DNI" required>
        <input type="password" name="password" placeholder="Contraseña" required>

        <button type="submit">Registrarse</button>
    </form>

    <p style="margin-top:20px;">
        ¿Ya tienes cuenta? <a href="login.php">Inicia sesión aquí</a>
    </p>
</div>

<?php include "lib/footer.php"; ?>