<?php
 include 'dbconnect.php'; 
    $sql= "SELECT idcategoria, nombre, descripcion FROM categoria;";
    $rs=$cn->prepare($sql);

    $rs->execute();

    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);

?>