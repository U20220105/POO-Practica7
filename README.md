# Practica 7 - Polimorfismo

## Descripción

Esta práctica fue desarrollada en TypeScript con el objetivo de aplicar el concepto de **Polimorfismo** mediante clases abstractas, herencia y métodos sobrescritos.

El polimorfismo permite que una referencia de tipo padre pueda ejecutar comportamientos distintos según el objeto hijo que se utilice.

---

## Ejercicios Realizados

### 1. Sistema de Notificaciones

Simula el envío de mensajes por diferentes canales:

* SMS
* Correo Electrónico

Cada canal implementa su propia forma de enviar notificaciones.

---

### 2. Videojuego con Habilidades

Simula personajes de un videojuego con distintas clases:

* Guerrero
* Mago
* Sanador

Cada personaje utiliza una habilidad diferente.

---

### 3. Sistema de Alerta de Emergencia

Simula dispositivos de seguridad dentro de un edificio:

* Alarmas
* Aspersores
* Luces de emergencia

Cuando ocurre una emergencia, el sistema activa todos los dispositivos registrados sin importar su tipo.

---

## Tecnologías Utilizadas

* TypeScript
* Node.js
* Visual Studio Code

---

## Estructura del Proyecto

```text
POO-PRACTICA7
│ package.json
│ package-lock.json
│ tsconfig.json
│ README.md
│
├── src
│   ├── ejemplo1-notificaciones.ts
│   ├── ejemplo2-videojuego.ts
│   └── practica7-alerta.ts
│
├── dist
│   ├── ejemplo1-notificaciones.js
│   ├── ejemplo2-videojuego.js
│   └── practica7-alerta.js
```

---

## Compilación

```bash
tsc
```

## Ejecución

```bash
node dist/ejemplo1-notificaciones.js
node dist/ejemplo2-videojuego.js
node dist/practica7-alerta.js
```

---

## Autor

U202201025
