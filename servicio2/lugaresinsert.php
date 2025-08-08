<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $nombre = $_POST["nombre"];
    $descripcion = $_POST["descripcion"];
    $latitud = $_POST["latitud"];
    $longitud = $_POST["longitud"];
    $tipo= $_POST["tipo"];

    $sql = "INSERT INTO lugaresveterinaria (nombre, descripcion, 
    latitud, longitud, tipo)
    VALUES ('$nombre','$descripcion','$latitud','$longitud','$tipo')";
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $cn ->lastInsertId();//devuelve el autonomerico generado
?>