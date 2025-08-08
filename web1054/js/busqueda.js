(()=>{
    let btnBuscar = document.getElementById("btn-buscar")
    let textoBuscar = document.getElementById ("texto-buscar")
    let columnaOrden=""
    let textoBusqueda=""
    let orden="ASC"
    let columnaAnterior=""
    btnBuscar.addEventListener ("click", ()=>{
        let textBusqueda = textoBuscar.value;
        console. log (textBusqueda);
        mostrarCategorias(textBusqueda);
    });
    textoBuscar.addEventListener("keydown", (event) => {
        if (event.key === "Enter") { 
            let textBusqueda = textoBuscar.value;
            console.log(textBusqueda);
            mostrarCategorias(textBusqueda); 
        }
    });
    const mostrarCategorias = (textoB)=>{
    fetch( window.rutaServicio+"serviciosorden.php?busqueda=" +textoBusqueda + "&columna="+ columnaOrden +"&tipoOrden="+ orden)
    .then((response) => response.json())
    .then((data) => {
        console.log(data)
        let contenidoTabla = ""
    
        data.map(item => {
            let fila = "<tr>"
            fila += "<td>" + item.idcategoria + "</td>"
            fila += "<td>" + item.nombre + "</td>"
            fila += "<td>" + item.descripcion+ "</td>"
            fila += "</tr>"
            contenidoTabla += fila;
            
        })
                document.getElementById("tbody-categorias").innerHTML = contenidoTabla;
            })
        }
        mostrarCategorias()
        let columnasOrden= document.querySelectorAll("#thead-categorias th")
        columnasOrden.forEach(itemth =>{
            itemth.addEventListener("click", ()=>{
                columnasOrden.forEach(itemth=>{
                    let iElement =itemth.querySelector("i")
                    if(iElement){
                        iElement.remove()
                    }
                })
                columnaOrden=itemth.getAttribute ("data-columna")
                console.log(columnaOrden)
                if (columnaAnterior != columnaOrden){
                    orden="ASC"
                    itemth.innerHTML +="<i class='bi bi-caret-up-fill'></i>"
                }
                else{
                    orden = (orden=="ASC")? "DESC":"ASC"
                    if(orden == "ASC"){
                        itemth.innerHTML +="<i class='bi bi-caret-up-fill'></i>"
                    }
                    else{
                        itemth.innerHTML +="<i class='bi bi-caret-down-fill'></i>"
                    }
                }
                mostrarCategorias()
                columnaAnterior =columnaOrden
            })
        })
    })()