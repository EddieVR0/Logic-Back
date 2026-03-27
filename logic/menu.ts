import * as readline from 'readline';
import { mascota } from './class';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


export function elMenu(mascota1:mascota, mascota2:mascota, mascota3:mascota) {
  console.log('\n----------------------------');
  console.log('=== ¿Qué mascota quieres pasear? ===');
  console.log('1 = ' + mascota1.nombre);
  console.log('2 = ' + mascota2.nombre);
  console.log('3 = ' + mascota3.nombre);
  console.log('4 = Salir');
  console.log('----------------------------');

  rl.question('¿A quién sacamos? =>  ', (respuesta: string) => {
    switch (respuesta) {
      case '1':
        mascota1.informacion();
        mascota1.pasear();
        break;
        case '2':
        mascota2.informacion();
        mascota2.pasear();
        break;
        case '3':
        mascota3.informacion();
        mascota3.pasear();
        break;
      case '4':
        console.log('Saliendo del programa...');
        console.log('tu mascota te lo agradecerá');
        rl.close();
        return;
      default:
        console.log('Opción no válida.');
        break;
    }

    elMenu(mascota1, mascota2, mascota3);
  });
}
