"use strict";
// Ejemplo 2 - Videojuego con Habilidades
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Clase abstracta
class Personaje {
    constructor(nombre, vida) {
        this.nombre = nombre;
        this.vida = vida;
    }
    mostrarEstado() {
        console.log(`Personaje: ${this.nombre} | Vida: ${this.vida}`);
    }
}
// Hijas
class Guerrero extends Personaje {
    usarHabilidad() {
        console.log(`${this.nombre} usa Espadazo Mortal ⚔️`);
    }
}
class Mago extends Personaje {
    usarHabilidad() {
        console.log(`${this.nombre} lanza Bola de Fuego 🔥`);
    }
}
class Sanador extends Personaje {
    usarHabilidad() {
        console.log(`${this.nombre} usa Curación Total ✨`);
    }
}
// Programa
console.log("=== SELECCIÓN DE HÉROE ===");
console.log("1. Guerrero");
console.log("2. Mago");
console.log("3. Sanador");
rl.question("Elija su clase: ", (opcion) => {
    let heroe;
    if (opcion === "1") {
        heroe = new Guerrero("Ragnar", 150);
    }
    else if (opcion === "2") {
        heroe = new Mago("Gandalf", 80);
    }
    else if (opcion === "3") {
        heroe = new Sanador("Lifeline", 100);
    }
    else {
        console.log("Opción inválida");
        rl.close();
        return;
    }
    heroe.mostrarEstado();
    heroe.usarHabilidad();
    rl.close();
});
