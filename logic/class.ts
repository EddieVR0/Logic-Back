import { animal } from './inter';

export class mascota implements  animal {
    constructor(public nombre:string, public raza:string, public edad:number){}
    
    pasear():void{
        console.log('----------------------------------------------------- ')
        console.log(` ========> paseando a ${this.nombre} <==========`)
    }
    
    informacion(): void {
         console.log('----------------------------------------------------- ')
        console.log(`Por cierto, tu mascota se llama ${this.nombre}, raza ${this.raza} y tiene ${this.edad} años, mal dueño/a si no sabias esto... `)
    }
}
