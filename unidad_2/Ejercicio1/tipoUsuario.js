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
	/*Convertir texto a numero ,
	comparamos si el dato de edad es string y después
	comprobamos que no este vacía la variable edad*/
    if(typeof edad === "string" && edad.trim() != ""){
		edad = Number(edad);

	}
	
	//Comprobar si es un numero
	if(typeof edad !== "number" || isNaN(edad)){
		console.error(MENSAJES.NO_NUMERO); 

	}else if(!Number.isInteger(edad)){
		console.error(MENSAJES.CON_DECIMALES);//Comprobar si tiene decimales

	}else if(edad < 0){
		console.error(MENSAJES.NO_POSITIVA); //numero menor que 0

	}else{

		//Clasificar la edad
		if(edad < 18){
			console.log(MENSAJES.MENOR);

		} else if(edad >= 18 && edad <= 65){
			console.log(MENSAJES.ACTIVO);
	
		}else if(edad>65){
			console.log(MENSAJES.JUBILADO);
		}
	}
	
	

	
} 

//exportamos los elementos para que Vitest pueda utilizarlos
/*Esta lines permite que otros archivos puedan usar los elementos que
se han creado */
export {MENSAJES, clasificarEdad};
