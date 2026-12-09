//IMPORTACIONES
import { describe, it, expect, vi, afterEach } from 'vitest';
import { MENSAJES, clasificarEdad } from './tipoUsuario.js';

/*Restaurar los espías después de cada prueba
Espia permite observar que la funcion se ejecuta y que argumentos usa
Necesitamos hacer una restauracion porque se utilizan varios datos 
y para que no se sobrepongan se debe "limpiar" */

afterEach(() => {
  vi.restoreAllMocks();
});

//describe -> agrupa las pruebas
describe('clasificarEdad', () => {

  // Edades menores de 18
  it.each([0, 1, 5, 17])('con %i muestra "Menor de edad"', (edad) => {
    //creación del espía vi.spyOn(objeto a observar, que queremos observar)
    const mensaje = vi.spyOn(console, 'log').mockImplementation(() => {});

    //ejecución de la función
    clasificarEdad(edad);

    //comprobación del resultado
    expect(mensaje).toHaveBeenCalledWith(MENSAJES.MENOR);
  });

  // Edades entre 18 y 65
  it.each([18, 40, 65])('con %i muestra "Trabajando o estudiando"', (edad) => {
    const mensaje = vi.spyOn(console, 'log').mockImplementation(() => {});

    clasificarEdad(edad);

    expect(mensaje).toHaveBeenCalledWith(MENSAJES.ACTIVO);
  });

  // Edades mayores de 65
  it.each([66, 80, 120])('con %i muestra "Jubilado"', (edad) => {
    const mensaje = vi.spyOn(console, 'log').mockImplementation(() => {});

    clasificarEdad(edad);

    expect(mensaje).toHaveBeenCalledWith(MENSAJES.JUBILADO);
  });

  // Edades negativas
  it.each([-1, -5])('con %i muestra error de positivo', (edad) => {
    const mensaje = vi.spyOn(console, 'error').mockImplementation(() => {});

    clasificarEdad(edad);

    expect(mensaje).toHaveBeenCalledWith(MENSAJES.NO_POSITIVA);
  });

  // Edades con decimales
  it.each([0.5, 18.5])('con %f muestra error de decimales', (edad) => {
    const mensaje = vi.spyOn(console, 'error').mockImplementation(() => {});

    clasificarEdad(edad);

    expect(mensaje).toHaveBeenCalledWith(MENSAJES.CON_DECIMALES);
  });

  // Valores que no son números
  it.each([NaN, null, undefined, true, {}])(
    'con %s muestra error de no número',
    (edad) => {
      const mensaje = vi.spyOn(console, 'error').mockImplementation(() => {});

      clasificarEdad(edad);

      expect(mensaje).toHaveBeenCalledWith(MENSAJES.NO_NUMERO);
    },
  );

  // Conversión de texto numérico
  it.each(['20', '  33 '])('convierte texto numérico: %s', (edad) => {
    const mensaje = vi.spyOn(console, 'log').mockImplementation(() => {});

    clasificarEdad(edad);

    expect(mensaje).toHaveBeenCalledWith(MENSAJES.ACTIVO);
  });

  // Texto no numérico
  it.each(['hola', ''])('muestra error con texto no numérico: %s', (edad) => {
    const mensaje = vi.spyOn(console, 'error').mockImplementation(() => {});

    clasificarEdad(edad);

    expect(mensaje).toHaveBeenCalledWith(MENSAJES.NO_NUMERO);
  });

});
