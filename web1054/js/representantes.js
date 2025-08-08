fetch("http://localhost/servicio2/representantes.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)
    let contenidoTabla = ""

    data.map(item => {
        // Generamos la fila para cada item
        let fila = "<tr>"
        fila += "<td>" + item.idrepresentante + "</td>"
        fila += "<td>" + item.nombres + "</td>"
        fila += "<td>" + item.apellidos+ "</td>"
        fila += "<td>" + item.pais+ "</td>"
        fila += "<td>" + item.ciudad + "</td>"
        fila += "<td>" + item.telefono + "</td>"
        fila += "<td>" + item.correo + "</td>"
        fila += "<td>" + item.edad + "</td>"
        fila += "<td>" + item.direccion + "</td>"
        fila += "<td>" + item.dni + "</td>"
        fila += "</tr>"
        
        // Acumulamos las filas generadas
        contenidoTabla += fila;
    });

    // Actualizamos el contenido del tbody de la tabla
    document.getElementById("tbody-representantes").innerHTML = contenidoTabla;
})
