<?php
include 'dbconnect.php';
$tipoOrden = "ASC";
if(isset($_GET["tipoOrden"]) && $_GET["tipoOrden"] != ""){
    $tipoOrden = $_GET["tipoOrden"];
}

$busqueda = ""; 
if(isset($_GET["busqueda"])){
    $busqueda = $_GET["busqueda"]; 
}


$columna = "idcategoria"; 
if(isset($_GET["columna"]) && $_GET["columna"] != ""){
    $columna = $_GET["columna"];
}


$sql = "SELECT idcategoria,nombre, descripcion
FROM categoria
WHERE nombre LIKE '%$busqueda%'
OR idcategoria LIKE '%$busqueda%'
OR descripcion LIKE '%$busqueda%'
ORDER BY $columna $tipoOrden";

$rs = $cn->prepare($sql); 
$rs->execute(); 
$rows = $rs->fetchAll(PDO::FETCH_ASSOC); 
echo json_encode($rows);
