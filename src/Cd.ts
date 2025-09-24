import { Disco } from "./Disco.js";

export class Cd extends Disco {
  constructor(nombre: string, capacidad: number, contenido: string, brand: string) {
    super(nombre, capacidad, contenido, "CD", brand);
  }

  girarDisco(): void {
    console.log("CD girando a velocidad de 200x...");
  }

  almacenarDatos(datos: string): void {
    console.log("Escribiendo datos en el CD con láser... got you!");
    super.almacenarDatos(datos);
  }

  leerDatos(): void {
    console.log("Leyendo datos del CD con láser...");
    super.leerDatos();
  }
}