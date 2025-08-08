<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $iddoctor = $_POST["iddoctor"];
    
    $sql = "DELETE FROM doctores
    WHERE iddoctor = $iddoctor";
    
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $rs ->rowCount();//devuelve la cant de registros afectados
?>