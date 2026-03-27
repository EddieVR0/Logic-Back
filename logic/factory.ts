import { animal } from './inter';
import { mascota } from './class';

// ! mi fabrica

export function crearMascota(nombre:string, raza:string, edad:number): animal {
    return new mascota(nombre, raza, edad);
}