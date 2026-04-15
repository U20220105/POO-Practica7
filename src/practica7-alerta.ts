// Practica 7 - Polimorfismo
// Sistema de Alerta de Emergencia

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Clase abstracta (Contrato)
abstract class DispositivoSeguridad {
  constructor(protected nombre: string) {}

  abstract activar(): void;
}

// Clases hijas
class Alarma extends DispositivoSeguridad {
  activar(): void {
    console.log(`🔔 Alarma ${this.nombre} activada: Sonando fuerte...`);
  }
}

class Aspersor extends DispositivoSeguridad {
  activar(): void {
    console.log(`💧 Aspersor ${this.nombre} activado: Lanzando agua...`);
  }
}

class LuzEmergencia extends DispositivoSeguridad {
  activar(): void {
    console.log(`💡 Luz ${this.nombre} activada: Iluminando salida...`);
  }
}

// Sistema principal
console.log("=== SISTEMA DE ALERTA DE EMERGENCIA ===");

rl.question("¿Desea activar la emergencia? (si/no): ", (respuesta) => {
  if (respuesta.toLowerCase() === "si") {
    
    // Arreglo polimórfico
    let dispositivos: DispositivoSeguridad[] = [
      new Alarma("Principal"),
      new Aspersor("Pasillo"),
      new LuzEmergencia("Escalera"),
      new Alarma("Secundaria"),
      new LuzEmergencia("Parqueo")
    ];

    console.log("\n🚨 Emergencia detectada...\n");

    for (let dispositivo of dispositivos) {
      dispositivo.activar();
    }

  } else {
    console.log("Sistema en espera...");
  }

  rl.close();
});