<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include "../db.php";
session_start();

if (!isset($_SESSION["usuario_rol"]) || $_SESSION["usuario_rol"] != "admin") {
    echo "ERROR: no tienes permisos";
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    if (isset($_POST["eliminar_id"])) {
        $id = $_POST["eliminar_id"];

        if ($id == $_SESSION["usuario_id"]) {
            echo "ERROR: no puedes eliminar tu propio usuario";
            exit;
        }

        $sql = "DELETE FROM usuarios WHERE id = $id";

        if ($conexion->query($sql)) {
            echo "Usuario eliminado";
        } else {
            echo "ERROR: no se pudo eliminar el usuario";
        }

    } elseif (isset($_POST["editar_id"])) {
        $id = $_POST["editar_id"];
        $nombre = $_POST["nombre"];
        $email = $_POST["email"];
        $dni = $_POST["dni"];

        $sql = "UPDATE usuarios 
                SET nombre='$nombre', email='$email', dni='$dni' 
                WHERE id=$id";

        if ($conexion->query($sql)) {
            echo "Usuario actualizado";
        } else {
            echo "ERROR: no se pudo actualizar el usuario";
        }

    } else {
        $nombre = $_POST["nombre"];
        $email = $_POST["email"];
        $dni = $_POST["dni"];
        $password = $_POST["password"];

        $passwordHash = password_hash($password, PASSWORD_DEFAULT);

        $sql = "INSERT INTO usuarios (nombre, email, dni, password, rol) 
                VALUES ('$nombre', '$email', '$dni', '$passwordHash', 'usuario')";

        if ($conexion->query($sql)) {
            echo "Usuario guardado";
        } else {
            echo "ERROR: no se pudo guardar el usuario";
        }
    }

} else {
    $resultado = $conexion->query("SELECT id, nombre, email, dni, rol FROM usuarios");

    $usuarios = [];

    while ($fila = $resultado->fetch_assoc()) {
        $usuarios[] = $fila;
    }

    echo json_encode($usuarios);
}
?>