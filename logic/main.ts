import { elMenu } from './menu';
import { crearMascota} from './factory';

// creamos nuestras mascotas de nuestra fabrica, y ponemos un menu

let mimi = crearMascota('mimi', 'gato', 5)
let pinky = crearMascota('pinky', 'chihuahua', 3)
let roky = crearMascota('roky', 'pitbull', 2)
elMenu(mimi,pinky,roky)
