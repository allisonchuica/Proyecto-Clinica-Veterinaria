<?php
 include 'dbconnect.php'; 
    $sql= "SELECT * FROM lugaresveterinaria;";

    $rs=$cn->prepare($sql);

    $rs->execute();
    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);

?>