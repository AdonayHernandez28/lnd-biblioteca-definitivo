<?php
session_start();

if (!isset($_SESSION["usuario_id"])) {
    header("Location: /mi_proyecto_LND/login.php");
    exit;
}
?>