
function corrida_de_colores(nuevo_fondo, nuevo_color_de_titulo) {
    const carpeta = 'recursos_graficos' ;
    let direccion_nueva = `${carpeta}/${nuevo_fondo}`; 
    document.body.style.backgroundImage = `url('${direccion_nueva}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundPosition = "center";
    document.querySelector('h1').style.color = nuevo_color_de_titulo;
};

let botones = document.querySelectorAll('.elementos_CALC, .elementos_CALC_operador');
let RESP = document.getElementById('RESP'); 

botones.forEach(function(elm) {
    elm.addEventListener('click', function() {
        let valorBoton = elm.innerHTML;

        // 1. Botón de Limpiar
        if (valorBoton === 'C') {
            RESP.value = '';
        } 
        // 2. Botón de Calcular
        else if (valorBoton === '=') {
            try {
                // Evaluamos lo que hay en pantalla
                // Si RESP.innerHTML es "5+5", eval lo convierte en 10
                RESP.value = eval(RESP.value);
            } catch (error) {
                RESP.value = "Error";
            }
        } 
        // 3. Botones de números y operadores (+, -, *, /)
        else {
            if (RESP.value === "Error") RESP.value = "";
            RESP.value += valorBoton;
        }
    });
});
