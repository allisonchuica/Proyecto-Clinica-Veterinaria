<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $id_lugar = $_POST["id_lugar"];
    
    $sql = "DELETE FROM lugaresveterinaria
    WHERE id_lugar = $id_lugar";
    
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $rs ->rowCount();//devuelve la cant de registros afectados
?>