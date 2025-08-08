(()=>{ //funcion anonima que ayuda a ejecutar nuevamente

    fetch( window.rutaServicio +"serviciomaestro.php")
    .then((response) => response.json())
    .then((data) => {
        console.log(data) //arreglo data que muestra todo
        let contenidoLista = ""
    
        data.map(item => {
            let itemLista = "<li class='list-group-item' title='"+ item.idcategoria + "'>"
            itemLista +=  item.nombre
            itemLista +=  "</li>"
            contenidoLista += itemLista;
        });
    
        document.getElementById("lista-categorias").innerHTML = contenidoLista;
        let listaItems =document.querySelectorAll("#lista-categorias li")
        listaItems.forEach ((item,index)=>{

            item. addEventListener("click", ()=>{

                console.log(data[index].nombre)
                document.getElementById ("categoria-nombre"). innerHTML= data [index].nombre
                document.getElementById ("categoria-descripcion"). innerHTML= data [index].descripcion
        
                listaItems.forEach(itemLista =>{
                    itemLista.classList.remove("active")
    
                })
                item.classList.add("active")
                mostrarServicio (data [index].idcategoria)
    
            })
        }) 
        listaItems[0].click() //click automatico al primero de la lista en est caso bebidas
    })
    
    const mostrarServicio =(idcategoria)=>{            
        fetch(window.rutaServicio +"serviciodetalle.php?idcategoria="+ idcategoria)
        .then((response) => response.json())
        .then((dataservicios) => {
            console.log(dataservicios) 
    
            let contenidoCards= ""
            dataservicios.map(item => {
    
                let imagenServicio= window.rutaServicio+ "imagenes/nofoto.jpg"
                if (item.imagen !== null){
                    imagenServicio =window.rutaServicio +"imagenes/images/" +item.imagen
                }
                
    
    
                // Generamos la fila para cada item
                let card = "<div class='col'>"
                card += "<div class='card h-100' >"
                card += "<img src='"+ imagenServicio +"' class='card-img-top' alt='...''>"
                //card += "<i class='bi bi-eye-fill icono-vista-rapida' title='vista rápida'data-bs-toggle='modal' data-bs-target='#vistaRapidaModal'></i>"
                card += " <div class='card-body'>"
                card += "<h6 class='card-title text-center'>"+ item.nombre +"</h6>"
                card += "<p class='card-text text-center'>"  + item.descripcion +"</p>"
                card+= "</div></div></div>"
                contenidoCards += card;
            })
    
            document.getElementById("cards-servicios").innerHTML = contenidoCards;
    
        })
    }
    })()