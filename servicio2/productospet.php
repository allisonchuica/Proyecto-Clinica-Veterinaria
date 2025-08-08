
<?php
 include 'dbconnect.php'; 
 $categoria = $_GET ["categoria"]; // De la expresion $_GET["idcategoria"]
 //idcategoria es el nombre del parámetro URL que se envía desde el cliente
    $sql= "SELECT id,nombre,descripcion,precio,categoria,ruta_imagen
     FROM productos_petshop 
     WHERE categoria = '$categoria'";
    $rs=$cn->prepare($sql);
    $rs->execute();
    $rows=$rs->fetchall(PDO::FETCH_ASSOC);
    echo json_encode($rows);
    //http://localhost/servicio2/productoscategoria.php?idcategoria=5

?>