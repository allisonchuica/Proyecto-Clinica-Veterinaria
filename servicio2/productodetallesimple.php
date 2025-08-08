<?php
 include 'dbconnect.php'; 
 $idproducto = $_GET ["idproducto"]; 
    $sql= "SELECT idproducto,nombre,precio, preciorebajado, detalle, imagengrande, unidadesenexistencia from productos WHERE idproducto= $idproducto";
    $rs=$cn->prepare($sql);
    $rs->execute();
    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);
   
?>


