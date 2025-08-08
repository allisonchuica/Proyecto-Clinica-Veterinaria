<?php
header("Access-Control-Allow-Origin:*");
// Se indica que puede accedeer al servicio desde cualquier cominio (*)

$cn= new PDO('mysql:host=localhost;dbname=mundopet','root','');
    //sE ESPECIFICA la cadena de conexiòn a la base de datos
 ?>