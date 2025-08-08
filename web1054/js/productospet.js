(()=>{ //funcion anonima que ayuda a ejecutar nuevamente

    fetch( window.rutaServicio +"productospetcat.php")
    .then((response) => response.json())
    .then((data) => {
        console.log(data) //arreglo data que muestra todo
        let contenidoLista = ""
    
        data.map(item => {
            let itemLista = "<li class='list-group-item' title='"+ item.categoria + "'>"
            itemLista +=  item.categoria
            itemLista +=  "</li>"
            contenidoLista += itemLista;
        });
    
        document.getElementById("lista-categorias").innerHTML = contenidoLista;
        let listaItems =document.querySelectorAll("#lista-categorias li")
        listaItems.forEach ((item,index)=>{
            //foreach es una estructura de repeticion que recorrre cada uno de los elementos
            //del arreglo de objetos lista de items que tiene la variable listaItems
            //item es una variabla objeto que representa cada li
            item. addEventListener("click", ()=>{
            //console.log (item.innerHTML+"-"+ index +"-"+ item.title)
                //console.log(data[index].idcategoria)
                console.log(data[index].categoria)
                //console.log(data[index].descripcion)
                //console.log(data[index].foto)
                //jalamos el arreglo data con el indice correspondiente de cada elemento
                document.getElementById ("categoria-nombre"). innerHTML= data [index].categoria
                document.getElementById ("categoria-descripcion"). innerHTML= data [index].categoria
        
                listaItems.forEach(itemLista =>{
                    itemLista.classList.remove("active")
    
                })
                item.classList.add("active")
                mostrarProductos (data [index].categoria)
    
            })
        }) 
        listaItems[0].click() //click automatico al primero de la lista en est caso bebidas
    })
    
    const mostrarProductos =(categoria)=>{            
        fetch(window.rutaServicio +"productospet.php?categoria="+ categoria)
        .then((response) => response.json())
        .then((dataproductos) => {
            console.log(dataproductos) 
    
            let contenidoCards= ""
            dataproductos.map(item => {
                let precioMostrar = 0
                let mostrarPrecioAnterior =""
               // let porcentajeDescuentoMostrar=""
                if (Number(item.precio)=== 0){
                    precioMostrar=Number(item.precio)
                }
    
                else{
                    precioMostrar=Number(item.precio)
                    mostrarPrecioAnterior= "<span class='precio-anterior'> S/" + Number(item.precio).toFixed (2)+ "</span>"
                }
                
    
                let imagenProducto= window.rutaServicio+ "imagenes/nofoto.jpg"
                if (item.ruta_imagen !== null){
                    imagenProducto =window.rutaServicio +"imagenes/" +item.ruta_imagen
                }
                
    
    
                // Generamos la fila para cada item
                let card = "<div class='col'>"
                card += "<div class='card h-100' >"
                card += "<img src='"+ imagenProducto +"' class='card-img-top' alt='...''>"
                //card += porcentajeDescuentoMostrar
                card += "<i class='bi bi-eye-fill icono-vista-rapida' title='vista rápida'data-bs-toggle='modal' data-bs-target='#vistaRapidaModal'></i>"
                card += " <div class='card-body'>"
                card += "<h6 class='card-title text-center'>"+ item.nombre +"</h6>"
                card += "<p class='card-text text-center'> S/" +
                        precioMostrar.toFixed(2) + "</p>"
                card+= "</div></div></div>"
                contenidoCards += card;
            })
    
            document.getElementById("cards-productospet").innerHTML = contenidoCards;
    
            // let iconosvistarapida =document.querySelectorAll("#cards-productos .icono-vista-rapida")
            // iconosvistarapida.forEach ((itemIcono,index)=>{
            //     itemIcono.addEventListener("click", ()=>{
            //         console.log(dataproductos[index].idproducto)
            //         fetch(window.rutaServicio +"productodetallesimple.php?idproducto="+ dataproductos [index].idproducto)
            //         .then((response) => response.json())
            //         .then((dataproductosolo) => {
            //             console.log (dataproductosolo)
            //             document.getElementById("producto-detalle-nombre").innerHTML =dataproductosolo[0].nombre
            //             document.getElementById("producto-detalle-detalle").innerHTML =dataproductosolo[0].detalle
            //             document.getElementById("producto-detalle-stock").innerHTML = dataproductosolo[0].unidadesenexistencia
            //             document.getElementById("producto-detalle-imagen").src= window.rutaServicio +dataproductosolo [0].imagengrande
    
    
            //             let precioMostrar = 0
            //     let mostrarPrecioAnterior =""
            //     let porcentajeDescuentoMostrar=""
            //     if (Number(dataproductosolo[0].preciorebajado)=== 0){
            //         precioMostrar=Number(dataproductosolo[0].precio)
            //     }
    
            //     else{
            //         precioMostrar=Number(dataproductosolo[0].preciorebajado)
            //         mostrarPrecioAnterior= "<span class='precio-anterior'> S/" + Number(dataproductosolo[0].precio).toFixed (2)+ "</span>"
                    
            //     }
            //     document.getElementById("producto-detalle-precio").innerHTML = "S/"+ precioMostrar.toFixed(2)+ mostrarPrecioAnterior
            //         })
            //     })
            // })
        })
    }
    })()