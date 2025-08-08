fetch(window.rutaServicio + "doctores.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)

    let contenidoCards= ""

    data.map(item => {
        // Generamos la fila para cada item
        let card = "<div class='col'>"
        card += "<div class='card'>"
        card += "<img src='"+ window.rutaServicio + "fotos.doctores/"+ item.foto +"' class='card-img-top' alt='...''>"
        card += " <div class='card-body'>"
        card += "<h5 class='card-title'>" + item.nombres +" "+ item.apellidos +"</h5>"
        card += "<p class='card-text'>" + item.cargo +"</p>"
        
        card+= "</div></div></div>"
        contenidoCards += card;
        
        // Acumulamos las filas generadas
        //contenidoCards += card;
    });

    // Actualizamos el contenido del tbody de la tabla
    document.getElementById("cards-empleados").innerHTML = contenidoCards;
})