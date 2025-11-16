/*CAPTURA DEL FORMULARIO*/

/* Seleccionamos el formulario por su ID */
const formPedido = document.getElementById("formPedido"); // Captura el formulario completo

/* Seleccionamos el párrafo donde mostraremos el mensaje */
const mensaje = document.getElementById("mensaje"); // Aquí se mostrará el resultado

/*EVENTO PARA CAPTURAR CUANDO SE ENVÍA EL FORM */

formPedido.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita que el formulario se envíe o recargue la página

    /* OBTENEMOS LOS VALORES QUE ESCRIBE EL USUARIO */

    const nombre = document.getElementById("nombre").value; // Guarda el texto que escribió el usuario
    const email = document.getElementById("email").value;   // Guarda el correo que escribió
    const bicicleta = document.getElementById("bicicleta").value; // Guarda la bici seleccionada

    /*VALIDACIÓN BÁSICA */
   
    if (nombre === "" || email === "" || bicicleta === "") { 
        // Si algún campo está vacío

        mensaje.textContent = "Por favor completa todos los campos."; // Mensaje de error
        mensaje.style.color = "red"; // Color rojo para indicar error
        return; // Se detiene el código aquí
    }

    /*SI TODO ESTÁ CORRECTO, MOSTRAMOS MENSAJE FINAL */

    mensaje.textContent = `Gracias ${nombre}! Tu pedido de una bicicleta ${bicicleta} ha sido recibido.`;  
    // Mensaje de confirmación con los datos del usuario

    mensaje.style.color = "green"; // Cambiamos el color a verde para indicar éxito


    /*LIMPIAMOS EL FORMULARIO DESPUÉS */
    
    formPedido.reset(); // Vacia todos los campos del formulario
});
