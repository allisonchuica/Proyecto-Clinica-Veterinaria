<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $id_lugar = $_POST["id_lugar"];
    $nombre = $_POST["nombre"];
    $descripcion = $_POST["descripcion"];
    $latitud = $_POST["latitud"];
    $longitud = $_POST["longitud"];
    $tipo= $_POST["tipo"];
    $fecha_registro= $_POST["fecha_registro"];
    
    $sql = "UPDATE lugaresveterinaria
    SET id_lugar = '$id_lugar',nombre = '$nombre', descripcion = '$descripcion',
    latitud ='$latitud', longitud ='$longitud', tipo ='$tipo', 
    fecha_registro ='$fecha_registro'

    WHERE id_lugar= $id_lugar";
    
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $rs ->rowCount();//devuelve la cant de registros afectados
?>