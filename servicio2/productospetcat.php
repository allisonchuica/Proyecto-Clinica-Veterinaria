<?php
 include 'dbconnect.php'; 
    $sql= "SELECT distinct categoria FROM productos_petshop;";
    $rs=$cn->prepare($sql);

    $rs->execute();

    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);

?>