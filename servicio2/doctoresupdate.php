<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $iddoctor = $_POST["iddoctor"];
    $nombres = $_POST["nombres"];
    $apellidos = $_POST["apellidos"];
    $cargo = $_POST["cargo"];
    $ciudad = $_POST["ciudad"];
    
    $sql = "UPDATE doctores
    SET nombres = '$nombres', apellidos = '$apellidos',cargo ='$cargo',
    ciudad ='$ciudad'

    WHERE iddoctor= $iddoctor";
    
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $rs ->rowCount();//devuelve la cant de registros afectados
?>