(()=>{
let btnBuscar = document.getElementById("btn-buscar")
let textoBuscar = document.getElementById ("texto-buscar")
btnBuscar.addEventListener ("click", ()=>{
    let textBusqueda = textoBuscar.value;
    console. log (textBusqueda);
    mostrarProveedores(textBusqueda);
});
textoBuscar.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {  // Verificar si la tecla presionada es "Enter"
        let textBusqueda = textoBuscar.value;
        console.log(textBusqueda);
        mostrarProveedores(textBusqueda);  // Llama a la función de búsqueda al presionar Enter
    }
});
const mostrarProveedores = (textoB)=>{
fetch( window.rutaServicio+"proveedoresbusqueda.php?busqueda="+ textoB)
.then((response) => response.json())
.then((data) => {
    console.log(data)
    let contenidoTabla = ""

    data.map(item => {
        // Generamos la fila para cada item
        let fila = "<tr>"
        fila += "<td>" + item.idproveedor + "</td>"
        fila += "<td>" + item.nombreempresa + "</td>"
        fila += "<td>" + item.nombrecontacto+ "</td>"
        fila += "<td>" + item.cargocontacto + "</td>"
        fila += "</tr>"
        // Acumulamos las filas generadas
        contenidoTabla += fila;
        
    });
            document.getElementById("tbody-proveedores").innerHTML = contenidoTabla;
            // Actualizamos el contenido del tbody de la tabla
        })
    }
})()