<?php
session_start();
include "db.php";

$error = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST["email"];
    $password = $_POST["password"];

    $sql = "SELECT * FROM usuarios WHERE email = '$email'";
    $resultado = $conexion->query($sql);

    if ($resultado->num_rows > 0) {
        $usuario = $resultado->fetch_assoc();

        if (password_verify($password, $usuario["password"])) {
            $_SESSION["usuario_id"] = $usuario["id"];
            $_SESSION["usuario_nombre"] = $usuario["nombre"];
            $_SESSION["usuario_email"] = $usuario["email"];
            $_SESSION["usuario_dni"] = $usuario["dni"];
            $_SESSION["usuario_rol"] = $usuario["rol"];


            header("Location: index.php");
            exit;
        } else {
            $error = "Correo o contraseña incorrectos";
        }
    } else {
        $error = "Correo o contraseña incorrectos";
    }
}
?>

<?php 
$rutaCss = "css/estilos.css";
?>
<?php include "lib/header.php"; ?>

<div class="contenedor">
    <h1>Iniciar sesión</h1>
    <p class="subtitulo">Accede al sistema de gestión de la biblioteca</p>

    <?php if ($error != ""): ?>
        <div class="mensaje error"><?php echo $error; ?></div>
    <?php endif; ?>

    <form method="POST" action="login.php">
        <input type="email" name="email" placeholder="Correo electrónico" required>
        <input type="password" name="password" placeholder="Contraseña" required>

        <button type="submit">Entrar</button>
    </form>

 <p style="margin-top:20px;">
    ¿No tienes cuenta? <a href="registro.php">Regístrate aquí</a>
</p>

<p style="margin-top:20px;">
    Usuario de prueba: <strong>admin@biblioteca.com</strong><br>
    Contraseña de prueba: <strong>1234</strong>
</p>
</div>

<?php include "lib/footer.php"; ?>