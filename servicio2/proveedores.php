<?php
 include 'dbconnect.php'; // se incluye la conexion

    $sql= "SELECT idproveedor,nombreempresa,nombrecontacto,cargocontacto 
           FROM `proveedores`";//instrucciòn SQL

    $rs=$cn->prepare($sql);

    $rs->execute();//sE EJECUTA LA INSTRUCCIÒN SQL

    $rows=$rs->fetchall(PDO::FETCH_ASSOC);//Se recuperan los datos en un arreglo
    //representado por la variable $rows

    echo json_encode($rows);//devolviendo el contenido del arreglo en formato JSON

?>