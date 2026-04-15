// Ejemplo 1 - Notificaciones Multicanal

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Clase abstracta
abstract class Notificacion {
  constructor(protected destinatario: string) {}

  abstract enviar(mensaje: string): void;
}

// Hijas
class MensajeSMS extends Notificacion {
  enviar(mensaje: string): void {
    console.log(`[SMS] Enviado a ${this.destinatario}: ${mensaje}`);
  }
}

class CorreoElectronico extends Notificacion {
  enviar(mensaje: string): void {
    console.log(`[Email] Enviado a ${this.destinatario}: ${mensaje}`);
  }
}

// Programa
console.log("=== SISTEMA DE NOTIFICACIONES ===");
console.log("1. SMS");
console.log("2. Email");

rl.question("Elija canal: ", (opcion) => {
  rl.question("Escriba su mensaje: ", (texto) => {
    let miAlerta: Notificacion;

    if (opcion === "1") {
      miAlerta = new MensajeSMS("7788-9909");
    } else {
      miAlerta = new CorreoElectronico("soporte@empresa.com");
    }

    miAlerta.enviar(texto);
    rl.close();
  });
});