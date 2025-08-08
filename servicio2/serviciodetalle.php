<?php
 include 'dbconnect.php'; 
 $categoria = $_GET ["idcategoria"]; 
    $sql= "SELECT * FROM servicios
     WHERE idcategoria = '$categoria'";
    $rs=$cn->prepare($sql);
    $rs->execute();
    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);


?>