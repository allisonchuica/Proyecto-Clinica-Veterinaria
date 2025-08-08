<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $nombres = $_POST["nombres"];
    $apellidos = $_POST["apellidos"];
    $cargo = $_POST["cargo"];
    $ciudad = $_POST["ciudad"];

    $sql = "INSERT INTO doctores (nombres, apellidos, cargo, ciudad)
    VALUES ('$nombres','$apellidos','$cargo','$ciudad')";
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $cn ->lastInsertId();//devuelve el autonomerico generado
?>