(() =>  {
    const formInsert= document.getElementById("form-insert")
    const formUpdate= document.getElementById("form-update")
    const formDelete= document.getElementById("form-delete")
    
    const llenarTabla =()=>{
    fetch(window.rutaServicio + "doctores2.php")
.then((response) => response.json())
.then((data) => {
    console.log(data)
    let contenidoTabla = "" 
    data.map(item => {
        //console.log(item.nombrecontacto);
        let fila = "<tr>"
        fila += "<td class='text-center'>" + item.iddoctor + "</td>"
        fila += "<td>" + item.nombres + "</td>"
        fila += "<td>" + item.apellidos + "</td>"
        fila += "<td>" + item.cargo + "</td>"
        fila += "<td>" + item.ciudad + "</td>"
        fila += "<td><i class='bi bi-pencil icono-editar' title='Editar'data-bs-toggle='modal' data-bs-target='#update-modal'></i></td>"
        fila += "<td><i class='bi bi-x-lg icono-eliminar' title='Eliminar'data-bs-toggle='modal' data-bs-target='#delete-modal'></i></td>"
        fila += "</tr>"
        contenidoTabla += fila;
    })
    document.getElementById("tbody-doctores").innerHTML = contenidoTabla   
    let iconosEditar =document.querySelectorAll("#tbody-doctores .icono-editar")
    iconosEditar.forEach((icono, index)=>{
        icono.addEventListener("click",()=>{
            console.log (data[index].nombres)
            document.getElementById("actualizar-iddoctor").value = data[index].iddoctor
            document.getElementById("actualizar-nombres").value = data[index].nombres
            document.getElementById("actualizar-apellidos").value = data[index].apellidos
            document.getElementById("actualizar-cargo").value = data[index].cargo
            document.getElementById("actualizar-ciudad").value = data[index].ciudad
        })
    })
    let iconosEliminar =document.querySelectorAll("#tbody-doctores .icono-eliminar")
    iconosEliminar.forEach((icono, index)=>{
        icono.addEventListener("click",()=>{
            console.log (data[index].nombres)
            document.getElementById("eliminar-iddoctor").value = data[index].iddoctor
            document.getElementById("eliminar-nombres").value = data[index].nombres
            document.getElementById("eliminar-apellidos").value = data[index].apellidos
            document.getElementById("eliminar-cargo").value = data[index].cargo
            document.getElementById("eliminar-ciudad").value = data[index].ciudad
        })
    })

    })
    }
    llenarTabla()

    const insertDoctor =(event)=>{
        event.preventDefault()//evita que se recargue la pagina
        const nombres =document.getElementById("doctor-nombres").value
        const apellidos =document.getElementById("doctor-apellidos").value
        const cargo =document.getElementById("doctor-cargo").value
        const ciudad =document.getElementById("doctor-ciudad").value
        console.log(nombres + " " + apellidos + " " + cargo + " " + ciudad)

        let formData= new FormData()
        formData.append("nombres", nombres)
        formData.append("apellidos", apellidos)
        formData.append("cargo", cargo)
        formData.append("ciudad", ciudad)

        fetch(window.rutaServicio + "doctoresinsert.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha agregado un doctor con código " +  data)
            document.querySelector("#insert-modal .btn-close").click()
            formInsert.reset()
            llenarTabla()
        })
    }

    const updateDoctor =(event)=>{
        event.preventDefault()
        const iddoctor =document.getElementById("actualizar-iddoctor").value
        const nombres =document.getElementById("actualizar-nombres").value
        const apellidos =document.getElementById("actualizar-apellidos").value
        const cargo =document.getElementById("actualizar-cargo").value
        const ciudad =document.getElementById("actualizar-ciudad").value
        let formData= new FormData()
        formData.append("iddoctor", iddoctor)
        formData.append("nombres", nombres)
        formData.append("apellidos", apellidos)
        formData.append("cargo", cargo)
        formData.append("ciudad", ciudad)

        fetch(window.rutaServicio + "doctoresupdate.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha actualizado el doctor " + iddoctor)
            document.querySelector("#update-modal .btn-close").click()
            formUpdate.reset()
            llenarTabla()
        })
    }

    const deleteDoctor =(event)=>{
        event.preventDefault()
        const iddoctor =document.getElementById("eliminar-iddoctor").value
        const nombres =document.getElementById("eliminar-nombres").value
        const apellidos =document.getElementById("eliminar-apellidos").value
        const cargo =document.getElementById("eliminar-cargo").value
        const ciudad =document.getElementById("eliminar-ciudad").value
        let formData= new FormData()
        formData.append("iddoctor", iddoctor)
        formData.append("nombres", nombres)
        formData.append("apellidos", apellidos)
        formData.append("cargo", cargo)
        formData.append("ciudad", ciudad)

        fetch(window.rutaServicio + "doctoresdelete.php",{
            method:"POST",
            body: formData
        })

        .then((response) => response.text())
        .then((data) => {
            alert("Se ha eliminado el doctor " + iddoctor)
            document.querySelector("#delete-modal .btn-close").click()
            formUpdate.reset()
            llenarTabla()
        })
    }


    formInsert.addEventListener("submit",(event)=> insertDoctor (event))
    formUpdate.addEventListener("submit",(event)=> updateDoctor (event))
    formDelete.addEventListener("submit",(event)=> deleteDoctor (event))
})()