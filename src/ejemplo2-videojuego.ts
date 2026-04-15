// Ejemplo 2 - Videojuego con Habilidades

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Clase abstracta
abstract class Personaje {
  constructor(
    protected nombre: string,
    protected vida: number
  ) {}

  mostrarEstado(): void {
    console.log(`Personaje: ${this.nombre} | Vida: ${this.vida}`);
  }

  abstract usarHabilidad(): void;
}

// Hijas
class Guerrero extends Personaje {
  usarHabilidad(): void {
    console.log(`${this.nombre} usa Espadazo Mortal ⚔️`);
  }
}

class Mago extends Personaje {
  usarHabilidad(): void {
    console.log(`${this.nombre} lanza Bola de Fuego 🔥`);
  }
}

class Sanador extends Personaje {
  usarHabilidad(): void {
    console.log(`${this.nombre} usa Curación Total ✨`);
  }
}

// Programa
console.log("=== SELECCIÓN DE HÉROE ===");
console.log("1. Guerrero");
console.log("2. Mago");
console.log("3. Sanador");

rl.question("Elija su clase: ", (opcion) => {
  let heroe: Personaje;

  if (opcion === "1") {
    heroe = new Guerrero("Ragnar", 150);
  } else if (opcion === "2") {
    heroe = new Mago("Gandalf", 80);
  } else if (opcion === "3") {
    heroe = new Sanador("Lifeline", 100);
  } else {
    console.log("Opción inválida");
    rl.close();
    return;
  }

  heroe.mostrarEstado();
  heroe.usarHabilidad();

  rl.close();
});