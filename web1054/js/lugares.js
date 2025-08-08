(() =>  {
    let lugares = []
    const formInsert= document.getElementById("form-insert")
    const formUpdate= document.getElementById("form-update")
    const formDelete= document.getElementById("form-delete")
    
    const llenarTabla =()=>{
    fetch(window.rutaServicio + "lugares.php")
.then((response) => response.json())
.then((data) => {
    //console.log(data)
    let contenidoTabla = "" 
    data.map(item => {
        let fila = "<tr>"
        fila += "<td class='text-center'>" + item.ID_Lugar + "</td>"
        fila += "<td>" + item.Nombre + "</td>"
        fila += "<td>" + item.Descripcion + "</td>"
        fila += "<td>" + item.Latitud + "</td>"
        fila += "<td>" + item.Longitud + "</td>"
        fila += "<td>" + item.Tipo + "</td>"
        fila += "<td>" + item.Fecha_Registro + "</td>"
        fila += "<td><i class='bi bi-pencil icono-editar' title='Editar'data-bs-toggle='modal' data-bs-target='#update-modal'></i></td>"
        fila += "<td><i class='bi bi-x-lg icono-eliminar' title='Eliminar'data-bs-toggle='modal' data-bs-target='#delete-modal'></i></td>"
        fila += "<td><i id='menu-item-mapas' class='bi bi-geo-alt-fill title='Ver Mapa'></i></td>";
        fila += "</tr>"
        contenidoTabla += fila;
    })
    document.getElementById("tbody-lugares").innerHTML = contenidoTabla   
    
let iconosMapas = document.querySelectorAll("#tbody-lugares .bi-geo-alt-fill");

iconosMapas.forEach((icono, index) => {
    icono.addEventListener("click", () => {
        lugares.push(data[index])
        sessionStorage.setItem("lugares", JSON.stringify(lugares))
        mostrarMapas()
    });
});

const mostrarMapas=() =>{
    fetch("pages/mapa.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
            let script=document.createElement("script")
            script.src= "js/mapas.js"
            mainContent.appendChild(script)
        })
    }

    let iconosEditar =document.querySelectorAll("#tbody-lugares .icono-editar")
    iconosEditar.forEach((icono, index)=>{
        icono.addEventListener("click",()=>{
            console.log (data[index].nombre)
            document.getElementById("actualizar-id_lugar").value = data[index].ID_Lugar
            document.getElementById("actualizar-nombre").value = data[index].Nombre
            document.getElementById("actualizar-descripcion").value = data[index].Descripcion
            document.getElementById("actualizar-latitud").value = data[index].Latitud
            document.getElementById("actualizar-longitud").value = data[index].Longitud
            document.getElementById("actualizar-tipo").value = data[index].Tipo
            document.getElementById("actualizar-fecha_registro").value = data[index].Fecha_Registro
        })
    })
    let iconosEliminar =document.querySelectorAll("#tbody-lugares .icono-eliminar")
    iconosEliminar.forEach((icono, index)=>{
        icono.addEventListener("click",()=>{
            console.log (data[index].nombre)
            document.getElementById("eliminar-id_lugar").value = data[index].ID_Lugar
            document.getElementById("eliminar-nombre").value = data[index].Nombre
            document.getElementById("eliminar-descripcion").value = data[index].Descripcion
            document.getElementById("eliminar-latitud").value = data[index].Latitud
            document.getElementById("eliminar-longitud").value = data[index].Longitud
            document.getElementById("eliminar-tipo").value = data[index].Tipo
            document.getElementById("eliminar-fecha_registro").value = data[index].Fecha_Registro
        })
    })

    })
    }
    llenarTabla()

    const insertLugar =(event)=>{
        event.preventDefault()//evita que se recargue la pagina
        const Nombre =document.getElementById("lugar-nombre").value
        const Descripcion =document.getElementById("lugar-descripcion").value
        const Latitud =document.getElementById("lugar-latitud").value
        const Longitud =document.getElementById("lugar-longitud").value
        const Tipo=document.getElementById("lugar-tipo").value
        console.log(Nombre + " " + Descripcion + " " + Latitud + " " + Longitud+ " " + Tipo)

        let formData= new FormData()
        formData.append("nombre", Nombre)
        formData.append("descripcion", Descripcion)
        formData.append("latitud", Latitud)
        formData.append("longitud", Longitud)
        formData.append("tipo", Tipo)

        fetch(window.rutaServicio + "lugaresinsert.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha agregado un lugar con código " +  data)
            document.querySelector("#insert-modal .btn-close").click()
            formInsert.reset()
            llenarTabla()
        })
    }

    const updateLugar =(event)=>{
        event.preventDefault()
        const ID_Lugar =document.getElementById("actualizar-id_lugar").value
        const Nombre =document.getElementById("actualizar-nombre").value
        const Descripcion =document.getElementById("actualizar-descripcion").value
        const Latitud =document.getElementById("actualizar-latitud").value
        const Longitud =document.getElementById("actualizar-longitud").value
        const Tipo =document.getElementById("actualizar-tipo").value
        const Fecha_Registro =document.getElementById("actualizar-fecha_registro").value
        let formData= new FormData()
        formData.append("id_lugar", ID_Lugar)
        formData.append("nombre", Nombre)
        formData.append("descripcion", Descripcion)
        formData.append("latitud", Latitud)
        formData.append("longitud", Longitud)
        formData.append("tipo", Tipo)
        formData.append("fecha_registro", Fecha_Registro)

        fetch(window.rutaServicio + "lugaresupdate.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha actualizado el lugar " + ID_Lugar)
            document.querySelector("#update-modal .btn-close").click()
            formUpdate.reset()
            llenarTabla()
        })
    }

    const deleteLugar=(event)=>{
        event.preventDefault()
        const ID_Lugar =document.getElementById("eliminar-id_lugar").value
        const Nombre =document.getElementById("eliminar-nombre").value
        const Descripcion =document.getElementById("eliminar-descripcion").value
        const Latitud =document.getElementById("eliminar-latitud").value
        const Longitud =document.getElementById("eliminar-longitud").value
        const Tipo =document.getElementById("eliminar-tipo").value
        const Fecha_Registro =document.getElementById("eliminar-fecha_registro").value
        let formData= new FormData()
        formData.append("id_lugar", ID_Lugar)
        formData.append("nombre", Nombre)
        formData.append("descripcion", Descripcion)
        formData.append("latitud", Latitud)
        formData.append("longitud", Longitud)
        formData.append("tipo", Tipo)
        formData.append("fecha_registro", Fecha_Registro)
        
        fetch(window.rutaServicio + "lugaresdelete.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha eliminado el lugar " + ID_Lugar)
            document.querySelector("#delete-modal .btn-close").click()
            formUpdate.reset()
            llenarTabla()
        })
    }


    formInsert.addEventListener("submit",(event)=> insertLugar (event))
    formUpdate.addEventListener("submit",(event)=> updateLugar (event))
    formDelete.addEventListener("submit",(event)=> deleteLugar (event))
})()