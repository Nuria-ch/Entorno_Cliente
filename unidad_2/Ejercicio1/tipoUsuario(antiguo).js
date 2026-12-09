/*SOLUCION DE EJERCICIO TIPO USUARIO*/

'use strict';

//Mensajes que utilizan los tests, creacion de un objeto mensajes
/*Un objeto que esta formado por clave-valor */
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
	} /*Comprobamos que sea un num , typeof (conocer el tipo de dato
	que tenemos) y isNaN (not is a number) nos da true o false */

    if(edad < 0){
		throw MENSAJES.NO_POSITIVA;
	}

   if(!Number.isInteger(edad)){
		throw MENSAJES.CON_DECIMALES;
	} /*Comprueba que sea un número entero */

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
	/*Elimina los espacios que hay al principio y al final de un texto 
	-Aqui estamos igualando una cadena vacia si es que el usuario nos pone
	un cadena vacia y si es igual a "" lanzamos el error 
	-Para asegurarnos de que estamos clasificando una edad y no un espacio
	vacio*/

	if(valor.trim() === "" || isNaN(valor)){
		throw MENSAJES.NO_NUMERO;
	}
	let edad = Number(valor);
	
	clasificarEdad(edad);
	
	return edad;
}

//exportamos los elementos para que Vitest pueda utilizarlos
/*Esta lines permite que otros archivos puedan usar los elementos que
se han creado */
export {MENSAJES, clasificarEdad, parseEdad };
