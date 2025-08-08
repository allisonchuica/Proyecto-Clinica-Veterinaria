(() => {
    (g=>{var h,a,k,p="The Google Maps JavaScript API",c="google",l="importLibrary",q="__ib__",m=document,b=window;b=b[c]||(b[c]={});var d=b.maps||(b.maps={}),r=new Set,e=new URLSearchParams,u=()=>h||(h=new Promise(async(f,n)=>{await (a=m.createElement("script"));e.set("libraries",[...r]+"");for(k in g)e.set(k.replace(/[A-Z]/g,t=>"_"+t[0].toLowerCase()),g[k]);e.set("callback",c+".maps."+q);a.src=`https://maps.${c}apis.com/maps/api/js?`+e;d[q]=f;a.onerror=()=>h=n(Error(p+" could not load."));a.nonce=m.querySelector("script[nonce]")?.nonce||"";m.head.append(a)}));d[l]?console.warn(p+" only loads once. Ignoring:",g):d[l]=(f,...n)=>r.add(f)&&u().then(()=>d[l](f,...n))})
        ({key: "AIzaSyC-asfkQBmJ2Y0s9KIlDfVXwxsfD4KyoOw", v: "weekly"});
    

    let lugares =[]
    lugares= JSON.parse(sessionStorage.getItem("lugares"))
    console.log(lugares)
    document.getElementById("nombre").innerHTML = lugares [0].Nombre;
    document.getElementById("descripcion").innerHTML = lugares [0].Descripcion;
    document.getElementById("latitud").innerHTML = lugares [0].Latitud;
    document.getElementById("longitud").innerHTML = lugares [0].Longitud;

    const latitud =  lugares [0].Latitud;
    const longitud = lugares [0].Longitud;

    let map;

    // Inicializar Google Maps
    async function initMap() {
        const { Map } = await google.maps.importLibrary("maps");
        const { Marker } = await google.maps.importLibrary("marker");

        // Verifica que latitud y longitud sean válidos
        if (latitud && longitud) {
            const ubicacion = { lat: parseFloat(latitud), lng: parseFloat(longitud) };

            map = new Map(document.getElementById("map"), {
                center: ubicacion,
                zoom: 18,
            });

            const marker = new Marker({
                position: ubicacion,
                map: map,
                icon: {
                    fillColor: '#0000FF', // Color de relleno
                    fillOpacity: 1, // Opacidad de relleno
                    strokeColor: '#0000FF', // Color del borde
                    strokeOpacity: 1, // Opacidad del borde
                    strokeWeight: 2, // Grosor del borde
                },
                title: "Ubicación",
            });
            const circle = new google.maps.Circle({
                strokeColor: '#0000FF', // Color del borde
                strokeOpacity: 0.8, // Opacidad del borde
                strokeWeight: 2, // Grosor del borde
                fillColor: '#0000FF', // Color de relleno
                fillOpacity: 0.35, // Opacidad de relleno
                map, // El mapa donde se dibuja el círculo
                center: ubicacion, // Centro del círculo
                radius: 100 // Radio del círculo en metros
                });

            marker.addListener('click', ({ domEvent, latLng }) => {
                const { target } = domEvent;
                alert("Ubicación seleccionada: " + target.getTitle());
            });
        } else {
            alert("La latitud y longitud no son válidas.");
        }
    }
    initMap();
    
})();
