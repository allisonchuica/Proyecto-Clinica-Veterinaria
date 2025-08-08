<?php
    include 'dbconnect.php';
    $busqueda = $_GET ["busqueda"]; 
    $sql = "SELECT idcategoria,nombre, descripcion
            FROM categoria
            WHERE nombre LIKE '%$busqueda%'
            OR idcategoria LIKE '%$busqueda%'
            OR descripcion LIKE '%$busqueda%'";

    $rs=$cn->prepare($sql);
    $rs->execute();
    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);

?>