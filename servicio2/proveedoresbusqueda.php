<?php
    include 'dbconnect.php';
    $busqueda = $_GET ["busqueda"]; //se recibe el parametro busqueda

    /*$sql=  "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto 
    FROM proveedores 
    WHERE nombreempresa LIKE '%$busqueda%'";//Instrucción SQL*/
    $sql = "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto 
            FROM proveedores 
            WHERE nombreempresa LIKE '%$busqueda%'
            OR nombrecontacto LIKE '%$busqueda%'
            OR cargocontacto LIKE '%$busqueda%' LIMIT 0,5";//Instrucción SQL

    $rs=$cn->prepare($sql);

    $rs->execute();//sE EJECUTA LA INSTRUCCIÒN SQL

    $rows=$rs->fetchall(PDO::FETCH_ASSOC);//Se recuperan los datos en un arreglo
    //representado por la variable $rows

    echo json_encode($rows);//devolviendo el contenido del arreglo en formato JSON

?>