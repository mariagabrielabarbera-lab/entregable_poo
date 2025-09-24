export class Disco {
  private nombre: string;
  private capacidad: number; // en GB
  private contenido: string;
  private tipo: string;
  Brand: string; // atributo público sin getter ni setter

  constructor(nombre: string, capacidad: number, contenido: string, tipo: string, brand: string) {
    this.nombre = nombre;
    this.capacidad = capacidad;
    this.contenido = contenido;
    this.tipo = tipo;
    this.Brand = brand;
  }

  // Método común
  girarDisco(): void {
    console.log("El disco está girando...");
  }

  // Comportamientos generales
  almacenarDatos(datos: string): void {
    this.contenido = datos;
    console.log("Datos almacenados: ${datos}");
  }

  leerDatos(): void {
    console.log("Leyendo datos: ${this.contenido}");
  }

  reportarInformacion(): void {
    console.log("Nombre: ${this.nombre}, Capacidad: ${this.capacidad} GB, Contenido: ${this.contenido}, Tipo: ${this.tipo}, Marca: ${this.Brand}");
  }

  // Getters y setters
  getNombre(): string {
    return this.nombre;
  }

  setNombre(nombre: string): void {
    this.nombre = nombre;
  }

  getCapacidad(): number {
    return this.capacidad;
  }

  setCapacidad(capacidad: number): void {
    this.capacidad = capacidad;
  }

  getContenido(): string {
    return this.contenido;
  }

  setContenido(contenido: string): void {
    this.contenido = contenido;
  }

  getTipo(): string {
    return this.tipo;
  }

  setTipo(tipo: string): void {
    this.tipo = tipo;
  }
}