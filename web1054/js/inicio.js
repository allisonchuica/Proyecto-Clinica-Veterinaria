
(()=>{


let oficinaAmsterdam = document.getElementById("oficina-amsterdam")
let oficinaLosangeles = document.getElementById("oficina-losangeles")
let oficinaSydney = document.getElementById("oficina-sydney")
let oficinaTokyo = document.getElementById("oficina-tokyo")
let oficinaViena = document.getElementById("oficina-viena")

let contenedorOficinas=document.getElementById ("contenedor-oficinas")
//que se ejecute la siguiente función
oficinaAmsterdam.addEventListener("click",()=> mostrarAmsterdam())
oficinaLosangeles.addEventListener("click",()=> mostrarLosangeles())
oficinaSydney.addEventListener("click",()=> mostrarSydney())
oficinaTokyo.addEventListener("click",()=> mostrarTokyo())
oficinaViena.addEventListener("click",()=> mostrarViena())

const quitarItemListaActive= () =>{
let listaOficinas= document.querySelectorAll ('#lista-oficinas li')
listaOficinas.forEach(item=>{
    item.classList.remove("active")
})
}

const mostrarAmsterdam =() =>{
fetch("locales/amsterdam.html")
    // nos devuelva el contenido
    .then((response) => response.text())
    .then ((data)=>{
        contenedorOficinas.innerHTML=data
        quitarItemListaActive ()
        oficinaAmsterdam.classList.add("active")
    })
}

const mostrarLosangeles =() =>{
    fetch("locales/losangeles.html")
    // nos devuelva el contenido
    .then((response) => response.text())
    .then ((data)=>{
         contenedorOficinas.innerHTML=data
         quitarItemListaActive ()
         oficinaLosangeles.classList.add("active")    
    })
}
const mostrarSydney =() =>{
    fetch("locales/sydney.html")
    // nos devuelva el contenido
    .then((response) => response.text())
    .then ((data)=>{
        contenedorOficinas.innerHTML=data
        quitarItemListaActive ()
        oficinaSydney.classList.add("active")
    })
}
const mostrarTokyo =() =>{
    fetch("locales/tokyo.html")
    // nos devuelva el contenido
    .then((response) => response.text())
    .then ((data)=>{
        contenedorOficinas.innerHTML=data
        quitarItemListaActive ()
        oficinaTokyo.classList.add("active")
    })
}
 const mostrarViena =() =>{
    fetch("locales/viena.html")
    // nos devuelva el contenido
    .then((response) => response.text())
    .then ((data)=>{
        contenedorOficinas.innerHTML=data
        quitarItemListaActive ()
        oficinaViena.classList.add("active")
    })
}
mostrarAmsterdam()
fetch(window.rutaServicio + "envios.php")
.then((response) => response.json())
.then((data) => {
    //console.log(data)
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
})()