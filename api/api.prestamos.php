<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include "../db.php";
session_start();

$rol = $_SESSION["usuario_rol"];
$idUsuarioSesion = $_SESSION["usuario_id"];
$emailUsuarioSesion = $_SESSION["usuario_email"];

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    if (isset($_POST["eliminar_id"])) {

        if ($rol != "admin") {
            echo "ERROR: no tienes permisos";
            exit;
        }

        $id = $_POST["eliminar_id"];
        $sql = "DELETE FROM prestamos WHERE id = $id";
        $conexion->query($sql);
        echo "Préstamo eliminado";

    } elseif (isset($_POST["editar_id"])) {

        if ($rol != "admin") {
            echo "ERROR: no tienes permisos";
            exit;
        }

        $id = $_POST["editar_id"];
        $id_usuario = isset($_POST["id_usuario"]) && $_POST["id_usuario"] !== "" ? $_POST["id_usuario"] : "NULL";
        $id_libro = $_POST["id_libro"];
        $usuario = $_POST["usuario"];
        $correo = $_POST["correo"];
        $dni = $_POST["dni"];
        $fecha = $_POST["fecha"];

        $fecha_devolucion = date("Y-m-d", strtotime($fecha . " +15 days"));

        $check = "SELECT * FROM prestamos 
                  WHERE id_libro = '$id_libro' 
                  AND id != '$id' 
                  AND estado = 'prestado'";
        $resultadoCheck = $conexion->query($check);

        if ($resultadoCheck->num_rows > 0) {
            echo "ERROR: libro ya prestado";
            exit;
        }

        $sql = "UPDATE prestamos 
                SET id_usuario=$id_usuario, id_libro='$id_libro', usuario='$usuario', correo='$correo', dni='$dni', fecha='$fecha', fecha_devolucion='$fecha_devolucion'
                WHERE id=$id";
        $conexion->query($sql);
        echo "Préstamo actualizado";

    } elseif (isset($_POST["devolver_id"])) {

        if ($rol != "admin") {
            echo "ERROR: no tienes permisos";
            exit;
        }

        $id = $_POST["devolver_id"];

        $sql = "UPDATE prestamos 
                SET estado='devuelto' 
                WHERE id=$id";
        $conexion->query($sql);

        echo "Préstamo devuelto";

    } elseif (isset($_POST["ampliar_id"])) {

        if ($rol != "admin") {
            echo "ERROR: no tienes permisos";
            exit;
        }

        $id = $_POST["ampliar_id"];

        $check = "SELECT * FROM prestamos WHERE id = $id";
        $resultadoCheck = $conexion->query($check);
        $prestamo = $resultadoCheck->fetch_assoc();

        if ($prestamo["ampliado"] == 1) {
            echo "ERROR: préstamo ya ampliado";
            exit;
        }

        if ($prestamo["estado"] != "prestado") {
            echo "ERROR: préstamo no activo";
            exit;
        }

        $sql = "UPDATE prestamos
                SET fecha_devolucion = DATE_ADD(fecha_devolucion, INTERVAL 15 DAY),
                    ampliado = 1
                WHERE id = $id";
        $conexion->query($sql);

        echo "Préstamo ampliado";

    } else {

        $id_libro = $_POST["id_libro"];
        $fecha = $_POST["fecha"];

        if ($rol == "admin") {
            $id_usuario = isset($_POST["id_usuario"]) && $_POST["id_usuario"] !== "" ? $_POST["id_usuario"] : "NULL";
            $usuario = $_POST["usuario"];
            $correo = $_POST["correo"];
            $dni = $_POST["dni"];
        } else {
            $id_usuario = $idUsuarioSesion;
            $usuario = $_SESSION["usuario_nombre"];
            $correo = $_SESSION["usuario_email"];
            $dni = isset($_SESSION["usuario_dni"]) ? $_SESSION["usuario_dni"] : "";
        }

        $fecha_devolucion = date("Y-m-d", strtotime($fecha . " +15 days"));

        $check = "SELECT * FROM prestamos 
                  WHERE id_libro = '$id_libro' 
                  AND estado = 'prestado'";
        $resultadoCheck = $conexion->query($check);

        if ($resultadoCheck->num_rows > 0) {
            echo "ERROR: libro ya prestado";
            exit;
        }

        $sql = "INSERT INTO prestamos (id_usuario, id_libro, usuario, correo, dni, fecha, fecha_devolucion, ampliado, estado) 
                VALUES ($id_usuario, '$id_libro', '$usuario', '$correo', '$dni', '$fecha', '$fecha_devolucion', 0, 'prestado')";
        $conexion->query($sql);
        echo "Préstamo guardado";
    }

} else {
    if ($rol == "admin") {
        $sql = "SELECT prestamos.id, prestamos.id_usuario, prestamos.id_libro, libros.titulo, prestamos.usuario, prestamos.correo, prestamos.dni, prestamos.fecha, prestamos.fecha_devolucion, prestamos.ampliado, prestamos.estado
                FROM prestamos
                INNER JOIN libros ON prestamos.id_libro = libros.id";
    } else {
        $sql = "SELECT prestamos.id, prestamos.id_usuario, prestamos.id_libro, libros.titulo, prestamos.usuario, prestamos.correo, prestamos.dni, prestamos.fecha, prestamos.fecha_devolucion, prestamos.ampliado, prestamos.estado
                FROM prestamos
                INNER JOIN libros ON prestamos.id_libro = libros.id
                WHERE prestamos.id_usuario = '$idUsuarioSesion' 
                   OR prestamos.correo = '$emailUsuarioSesion'";
    }

    $resultado = $conexion->query($sql);

    $prestamos = [];

    while ($fila = $resultado->fetch_assoc()) {
        $prestamos[] = $fila;
    }

    echo json_encode($prestamos);
}
?>