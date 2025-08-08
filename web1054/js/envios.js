fetch("http://localhost/servicio2/envios.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)
    let contenidoTabla = ""

    data.map(item => {
        // Generamos la fila para cada item
        let fila = "<tr>"
        fila += "<td>" + item.idempresaenvio + "</td>"
        fila += "<td>" + item.nombre + "</td>"
        fila += "<td>" + item.telefono+ "</td>"
        fila += "<td>" + item.latitud + "</td>"
        fila += "<td>" + item.longitud + "</td>"
        fila += "</tr>"
        
        // Acumulamos las filas generadas
        contenidoTabla += fila;
    });

    // Actualizamos el contenido del tbody de la tabla
    document.getElementById("tbody-envios").innerHTML = contenidoTabla;
})
