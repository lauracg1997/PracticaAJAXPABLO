window.addEventListener("load", function() {
    const botones = document.querySelectorAll(".resumen-btn"); // todos los botones se me guardan en esta variable 
    
    for (let i = 0; i < botones.length; i++) {
       botones[i].addEventListener("click", cargarResumen); // el for me esta asignando a cada uno de los botones para cuando se hace click en el, la funcióin cargarResumen.
    } 
    
    function cargarResumen() {
        var pelicula = this.closest(".pelicula"); // la pelicula mas cercana, this es este boton closest cercano. 
        var idPelicula = pelicula.getAttribute("id"); // guardo en vari idelicula el id de la pelicula que  he hecho click
        console.log(idPelicula);
        var resumen = pelicula.querySelector(".resumen"); 
        if (resumen.innerHTML.trim() !== "") { // esto es para si ya hay un resumen lo borro y salgo
        resumen.innerHTML = "";
        return;
    }
        var xhr = new XMLHttpRequest(); // XMLHTTTPP es la clase q me permite hacer comunicaciones asincronas
        xhr.onreadystatechange = function() { // cuando el estado de la petición cambie, se ejecuta esta función
            if (xhr.readyState == 4 && xhr.status == 200) { // si la peticion en fase 4,es que se ha completado la peticion y no hay errores codigo 200.
                pintarResumen(resumen, this.responseText); // se lo paso a la funcion pintar resumen, el campo de texto del resumen y el texto que me ha llegado de la peticion, que es el resumen de la pelicula.
            }
        }
        // abro comunicacion cojo informacion de la carpeta con resumenespeliculas, y el archivo de la pelicula que corresponda
        xhr.open("GET", "resumenesPeliculas/" + idPelicula + ".txt", true); // archivo q voy a mandar es uno que esta en la carpeta resumenesPeliculas y se llama igual que el id de la pelicula pero con extension .txt, el true es para indicar que la peticion es asincrona
        xhr.send(); // enviar
    }

    function pintarResumen(sitioDondeEscribir, textoAEscribir){
        sitioDondeEscribir.innerHTML = 
        '<p class="resumenPelicula"></p>' + // el p donde se va a escribir el resumen
        '<div class="formComentario">' + // el div del formulario de comentarios
            '<input class="comentarioInput" type="text" placeholder="Escribe tu comentario"/>' +
            '<button class="comentarioBoton" type="button">Comentar</button>' +
        '</div>' +
        '<div class="comentario"></div>';
        
        sitioDondeEscribir.querySelector(".resumenPelicula").innerHTML = textoAEscribir; // aqui ya se me muestra el resumen del txt
        var botonComentar = sitioDondeEscribir.querySelector(".comentarioBoton");
        botonComentar.addEventListener("click", function(){
            comentar(sitioDondeEscribir);
        }); // al hacer click en el boton de comentar, se ejecuta esta func

        function comentar(sitioDondeEscribir){
            var comentarioInput = sitioDondeEscribir.querySelector(".comentarioInput"); // guardo el campo de texto del comentario
            var comentario = comentarioInput.value.trim(); // trim me reduce los espacios para q solo sea 1
            var comentarioDiv = sitioDondeEscribir.querySelector(".comentario");
             if (comentario === "") {
        return; // no hago nada si está vacío
    }

            comentarioDiv.innerHTML += '<p class="comentarioUsuario">' + comentario + '</p>';// comentarioDiv + el nuevo comentario
            comentarioInput.value = ""; // limpiar el valor para que cuando otro usuario quiera comentar, el campo de texto este vacio
        }
    }
    
    
})

