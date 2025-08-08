"use strict"
window.rutaServicio= "http://localhost/proyecto/servicio2/"
//asi se define una variable golabl para todo el proyecto

document.getElementById("menu-item-inicio").addEventListener ("click", () => mostrarInicio ())
document.getElementById("menu-item-quienessomos").addEventListener ("click", () => mostrarQuienessomos ())

document.getElementById("menu-item-blog").addEventListener ("click", () => mostrarBlog())
document.getElementById("menu-item-doctores").addEventListener ("click", () => mostrarDoctores())
document.getElementById("menu-item-proyectos").addEventListener ("click", () => mostrarProyectos ())
document.getElementById("menu-item-clientes").addEventListener ("click", () => mostrarClientes ())
document.getElementById("menu-item-doctores2").addEventListener ("click", () => mostrarDoctores2 ())
document.getElementById("menu-item-lugares").addEventListener ("click", () => mostrarLugares())
document.getElementById("menu-item-representantes").addEventListener ("click", () => mostrarRepresentantes ())
document.getElementById("menu-item-mapas").addEventListener ("click", () => mostrarMapas ())
document.getElementById("menu-item-productospet").addEventListener ("click", () => mostrarProductos ())
document.getElementById("menu-item-datos").addEventListener ("click", () => mostrarDatos ())
document.getElementById("menu-item-busqueda").addEventListener ("click", () => mostrarBusqueda ())

let mainContent = document.getElementById("main-content")


const mostrarInicio=() =>{
    fetch("pages/home.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
            let script=document.createElement("script")
            script.src= "js/inicio.js"
            mainContent.appendChild(script)
        })
    }

const mostrarQuienessomos =() =>{
    fetch("pages/quienessomos.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
        })
    }

const mostrarBlog =() =>{
    fetch("pages/blog.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
        })
    }

const mostrarDoctores =() =>{
    fetch("pages/doctores.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
            let script=document.createElement("script")
            script.src= "js/doctores.js"
            mainContent.appendChild(script)
        })
        }
const mostrarDoctores2 =() =>{
    fetch("pages/doctores2.html")
        // nos devuelva el contenido
            .then((response) => response.text())
            .then ((data)=>{
                mainContent.innerHTML=data
                let script=document.createElement("script")
                script.src= "js/doctores2.js"
                mainContent.appendChild(script)
            })
            }       
const mostrarLugares=() =>{
    fetch("pages/lugares.html")
            .then((response) => response.text())
            .then ((data)=>{
                mainContent.innerHTML=data
                let script=document.createElement("script")
                script.src= "js/lugares.js"
                mainContent.appendChild(script)
            })
            }       
const mostrarMapas=() =>{
    fetch("pages/mapa.html")
            .then((response) => response.text())
            .then ((data)=>{
                mainContent.innerHTML=data
                let script=document.createElement("script")
                script.src= "js/mapas.js"
                mainContent.appendChild(script)
            })
            }       
                
const mostrarProyectos =() =>{
    fetch("pages/proyectos.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
        })
    }
    
const mostrarClientes =() =>{
    fetch("pages/clientes.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
            let script=document.createElement("script")
            script.src= "js/clientes.js"
            mainContent.appendChild(script)
        })
    }
const mostrarRepresentantes =() =>{
    fetch("pages/representantes.html")
        // nos devuelva el contenido
        .then((response) => response.text())
        .then ((data)=>{
            mainContent.innerHTML=data
            let script=document.createElement("script")
            script.src= "js/representantes.js"
            mainContent.appendChild(script)
        })
    }

    const mostrarProductos =() =>{
        fetch("pages/productospet.html")
            // nos devuelva el contenido
            .then((response) => response.text())
            .then ((data)=>{
                mainContent.innerHTML=data
                let script=document.createElement("script")
                script.src= "js/productospet.js"
                mainContent.appendChild(script)
            })
        }            
        
        const mostrarDatos=() =>{
            fetch("pages/datos.html")
                // nos devuelva el contenido
                .then((response) => response.text())
                .then ((data)=>{
                    mainContent.innerHTML=data
                    let script=document.createElement("script")
                    script.src= "js/datos.js"
                    mainContent.appendChild(script)
                })
            }
        
        const mostrarBusqueda =() =>{
            fetch("pages/busqueda.html")
                // nos devuelva el contenido
                .then((response) => response.text())
                .then ((data)=>{
                    mainContent.innerHTML=data
                    let script=document.createElement("script")
                    script.src= "js/busqueda.js"
                    mainContent.appendChild(script)
        
                })
            }
        
mostrarInicio()

