<?php
 include 'dbconnect.php'; 
    $sql= "SELECT * 
            FROM categorias";

    $rs=$cn->prepare($sql);

    $rs->execute();

    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);

?>