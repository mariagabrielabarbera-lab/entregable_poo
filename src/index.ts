import { Cd } from "./Cd.js";
import { DiscoDuro } from "./DiscoDuro.js";

const miCd = new Cd("Mi CD de música", 0.7, "Canciones", "Sony");
const miDiscoDuro = new DiscoDuro("Disco de respaldo", 500, "Archivos importantes", "Seagate");

console.log("\n--- Probando CD ---");
miCd.girarDisco();
miCd.almacenarDatos("Nueva música");
miCd.leerDatos();
miCd.reportarInformacion();

console.log("\n--- Probando Disco Duro ---");
miDiscoDuro.girarDisco();
miDiscoDuro.almacenarDatos("Documentos de trabajo");
miDiscoDuro.leerDatos();
miDiscoDuro.reportarInformacion();