<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Libros</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>

    <div class="contenedor">
        <h1>Lista de libros</h1>

        <p><a href="index.php">← Volver al inicio</a></p>

        <h2>Añadir o editar libro</h2>

        <input type="hidden" id="libro_id">

        <input type="text" id="titulo" placeholder="Título del libro">
        <input type="text" id="autor" placeholder="Autor del libro">
        <button onclick="guardarLibro()">Guardar</button>

        <hr>

        <ul id="lista-libros"></ul>
    </div>

    <script src="js/libros.js"></script>
</body>
</html>