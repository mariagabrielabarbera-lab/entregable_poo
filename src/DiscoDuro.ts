import { Disco } from "./Disco.js";

export class DiscoDuro extends Disco {
  constructor(nombre: string, capacidad: number, contenido: string, brand: string) {
    super(nombre, capacidad, contenido, "Disco Duro", brand);
  }

  girarDisco(): void {
    console.log("Disco duro girando a 7200 rpm...");
  }

  almacenarDatos(datos: string): void {
    console.log("Escribiendo datos en el disco duro con cabezal magnético...");
    super.almacenarDatos(datos);
  }

  leerDatos(): void {
    console.log("Leyendo datos del disco duro con cabezal magnético...");
    super.leerDatos();
  }
}