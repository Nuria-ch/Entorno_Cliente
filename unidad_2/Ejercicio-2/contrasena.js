'use strict';



function comprobarContrasenia(contrasenia){
    let fallos = 0;
    let tieneMayuscula = false;
    let tieneMinuscula = false;
    let longitudCorrecta = false;

    if(contrasenia.length >= 8){ 
        longitudCorrecta = true;
    }else{ 
        fallos ++; 
    }

    if(contrasenia !== contrasenia.toLowerCase()){ 
        tieneMayuscula = true;
    }else{
        fallos++;
    } 

    if(contrasenia !== contrasenia.toUpperCase()){ 
        tieneMinuscula = true;
    }else{
        fallos++;
    }
        
    let tieneNumero = false;
    for(let i=0; i<=9; i++){
        if(contrasenia.includes(i.toString())){
            tieneNumero = true;
        }
    }
    if(!tieneNumero){ fallos++;}

    let simbolos = "-_=*+$@#";
    let tieneSimbolos = false;
    for(let i=0; i< simbolos.length; i++){
        if(contrasenia.includes(simbolos[i])){
            tieneSimbolos = true;
        }
    }
    if(!tieneSimbolos){ fallos++; }


    if(tieneMayuscula && tieneMinuscula && longitudCorrecta && tieneNumero && 
    tieneSimbolos){ return "Contraseña segura";}

    if(fallos == 1 || fallos == 2){ return "Contraseña poco segura";}

    if(fallos>2){ return "Contraseña débil";}

    
}

