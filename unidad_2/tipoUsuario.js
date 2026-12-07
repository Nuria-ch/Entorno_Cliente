/*SOLUCION DE EJERCICIO TIPO USUARIO*/

'use strict';

//Mensajes que utilizan los tests, creacion de un objeto mensajes
const MENSAJES  = {
	MENOR: "Menor de edad",
	ACTIVO: "Trabajando o estudiando",
	JUBILADO: "Jubilado",
	NO_POSITIVA: "La edad debe ser positiva",
	CON_DECIMALES: "Introduce la edad sin decimales",
    	NO_NUMERO: "La edad introducida no es un número"
};

function clasificarEdad(edad){
    if(typeof edad != "number" || isNaN(edad)){
		throw MENSAJES.NO_NUMERO;
	}

    if(edad < 0){
		throw MENSAJES.NO_POSITIVA;
	}

   if(!Number.isInteger(edad)){
		throw MENSAJES.CON_DECIMALES;
	}

   if(edad < 18){
		return MENSAJES.MENOR;

	} else if(edad >= 18 && edad <= 65){
		return MENSAJES.ACTIVO;
	
	}else if(edad>65){
		return MENSAJES.JUBILADO;
	}
} 


//funcion para convertir texto a numero
function parseEdad(valor){
	if(valor.trim() === "" || isNaN(valor)){
		throw MENSAJES.NO_NUMERO;
	}
	let edad = Number(valor);
	
	clasificarEdad(edad);
	
	return edad;
}

//exportamos los elementos para que Vitest pueda utilizarlos
export {MENSAJES, clasificarEdad, parseEdad };
