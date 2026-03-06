import { User } from "../../modules/users/interfaces/users.interface";

/**
 * Listado de profesores del sistema.
 *
 * Esta constante representa un conjunto de datos de prueba (mock)
 * que simula la respuesta de un backend REST para docentes.
 *
 * Se utiliza principalmente para:
 * - Pruebas unitarias
 * - Prácticas de componentes
 * - Simulación de servicios de docentes
 *
 * @type {User[]}
 */
export const TEACHERS: User[] = [
  {
    id: 1,
    name: 'Ricardo',
    lastName: 'Herrera',
    age: 45,
    email: 'ricardo.herrera@example.com',
    engineering: 'Sistemas'
  },
  {
    id: 2,
    name: 'Patricia',
    lastName: 'Vargas',
    age: 39,
    email: 'patricia.vargas@example.com',
    engineering: 'Industrial'
  },
  {
    id: 3,
    name: 'Fernando',
    lastName: 'Cárdenas',
    age: 50,
    email: 'fernando.cardenas@example.com',
    engineering: 'Electronica'
  },
  {
    id: 4,
    name: 'Claudia',
    lastName: 'Salazar',
    age: 42,
    email: 'claudia.salazar@example.com',
    engineering: 'Ambiental'
  },
  {
    id: 5,
    name: 'Mauricio',
    lastName: 'Ortega',
    age: 47,
    email: 'mauricio.ortega@example.com',
    engineering: 'Sistemas'
  },
  {
    id: 6,
    name: 'Diana',
    lastName: 'Pineda',
    age: 38,
    email: 'diana.pineda@example.com',
    engineering: 'Biomedica'
  },
  {
    id: 7,
    name: 'Javier',
    lastName: 'Morales',
    age: 44,
    email: 'javier.morales@example.com',
    engineering: 'Electronica'
  },
  {
    id: 8,
    name: 'Sandra',
    lastName: 'Rojas',
    age: 41,
    email: 'sandra.rojas@example.com',
    engineering: 'Industrial'
  },
  {
    id: 9,
    name: 'Alejandro',
    lastName: 'Gutiérrez',
    age: 48,
    email: 'alejandro.gutierrez@example.com',
    engineering: 'Ambiental'
  },
  {
    id: 10,
    name: 'Natalia',
    lastName: 'Quintero',
    age: 37,
    email: 'natalia.quintero@example.com',
    engineering: 'Sistemas'
  }
];