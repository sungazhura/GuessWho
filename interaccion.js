/* Función que se llama al hacer clic en el botón.
   'boton' es el botón que se hizo clic.
*/
function alternarDescarte(boton) {
    // Busca la tarjeta padre (el div con clase 'tarjeta-personaje')
    const tarjeta = boton.closest('.tarjeta-personaje');

    // Si encuentra la tarjeta, alterna la clase 'descartado'
    if (tarjeta) {
        tarjeta.classList.toggle('descartado');
    }
}