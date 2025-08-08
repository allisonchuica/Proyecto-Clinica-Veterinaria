<?php
header("Access-Control-Allow-Origin:*");
// Se indica que puede accedeer al servicio desde cualquier cominio (*)

$cn= new PDO('mysql:host=localhost;dbname=representantes','root','');
    //sE ESPECIFICA la cadena de conexiòn a la base de datos

    $sql= "SELECT * FROM representantesinmo;";//instrucciòn SQL

    $rs=$cn->prepare($sql);

    $rs->execute();//sE EJECUTA LA INSTRUCCIÒN SQL

    $rows=$rs->fetchall(PDO::FETCH_ASSOC);//Se recuperan los datos en un arreglo
    //representado por la variable $rows

    echo json_encode($rows);//devolviendo el contenido del arreglo en formato JSON

?>