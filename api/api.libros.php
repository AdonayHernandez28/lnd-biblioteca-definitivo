<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include "../db.php";
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    if (!isset($_SESSION["usuario_rol"]) || $_SESSION["usuario_rol"] != "admin") {
        echo "ERROR: no tienes permisos";
        exit;
    }

    if (isset($_POST["eliminar_id"])) {
        $id = $_POST["eliminar_id"];
        $sql = "DELETE FROM libros WHERE id = $id";
        $conexion->query($sql);
        echo "Libro eliminado";

    } elseif (isset($_POST["editar_id"])) {
        $id = $_POST["editar_id"];
        $titulo = $_POST["titulo"];
        $autor = $_POST["autor"];

        $sql = "UPDATE libros SET titulo='$titulo', autor='$autor' WHERE id=$id";
        $conexion->query($sql);
        echo "Libro actualizado";

    } else {
        $titulo = $_POST["titulo"];
        $autor = $_POST["autor"];

        $sql = "INSERT INTO libros (titulo, autor) VALUES ('$titulo', '$autor')";
        $conexion->query($sql);
        echo "Libro guardado";
    }

} else {
    $sql = "SELECT 
                libros.id,
                libros.titulo,
                libros.autor,
                CASE 
                    WHEN prestamos.id IS NULL THEN 'disponible'
                    ELSE 'prestado'
                END AS estado_libro
            FROM libros
            LEFT JOIN prestamos 
                ON libros.id = prestamos.id_libro 
                AND prestamos.estado = 'prestado'";

    $resultado = $conexion->query($sql);

    $libros = [];

    while ($fila = $resultado->fetch_assoc()) {
        $libros[] = $fila;
    }

    echo json_encode($libros);
}
?>