Aquí tienes el contenido para tu archivo **README.md**. Lo he organizado con una estructura clara y profesional, usando iconos y bloques de código para que se vea genial en GitHub o en cualquier visor de Markdown.

---

# T-Rex Arcade: Nocturnal Edition 🦖🌑

### ¡Corre! ¡Salta! ¡No te choques!
Y lo más importante: **¡inmortaliza tu nombre en el Top 5 de los mejores jugadores!**

---

## 🚀 Cómo Iniciar

* **Paso 1:** Ejecuta el instalador `.exe` (`T-Rex Arcade Setup 1.0.0.exe`) o abre el juego directamente desde la carpeta `win-unpacked`.
* **Paso 2:** Presiona la tecla **ESPACIO** o la **FLECHA ARRIBA** para iniciar. 
* **Nota:** El juego inicia automáticamente con los colores invertidos para ofrecer una experiencia visual nocturna optimizada.

---

## 🎮 Controles Básicos

* **ESPACIO / FLECHA ARRIBA:** Saltar. Mantén presionado para un salto más alto.
* **FLECHA ABAJO:** Agacharse (útil para esquivar obstáculos aéreos). Suelta para levantarte.
* **OBJETIVO:** Recorrer la mayor distancia posible. Ten cuidado: ¡la velocidad aumenta progresivamente!

---

## 🏆 Sistema de Récords Arcade (¡Nuevo!)

Esta edición cuenta con un sistema de persistencia local para guardar tus mejores puntuaciones. Si logras entrar en el **Top 5**, aparecerá una ventana emergente: `¡NUEVO RÉCORD ARCADE!`.

### ⌨️ Ingreso de Nombre
El sistema permite nombres de hasta **10 caracteres**.
* **FLECHAS (Arriba/Abajo):** Cambian la letra seleccionada.
* **FLECHAS (Izquierda/Derecha):** Mueven el cursor de posición.
* **ENTER:** Guarda el récord. El nombre se limpia de espacios sobrantes y se almacena en el `localStorage`. Si el campo queda vacío, se guardará como `ANONIMO`.

### 🧭 Modo de Navegación de Lista (Ctrl)
Para agilizar el proceso, puedes usar nombres ya registrados:
1.  Presiona la tecla **Ctrl** para activar el **Modo de Navegación**. El borde de la caja de texto cambiará de color (de blanco a amarillo).
2.  **FLECHAS (Arriba/Abajo):** Navegan por la lista de los 5 nombres guardados. El nombre se escribirá automáticamente.
3.  Presiona **Ctrl** nuevamente para volver a la edición manual.

---

## 💀 Pantalla de Game Over y Tabla de Liderazgo

Al finalizar la partida o guardar tu récord:
* Verás al T-Rex estático con el mensaje de **GAME OVER**.
* Aparecerá un botón de **REINICIAR** (icono de flecha circular).
* A la izquierda, se desplegará visualmente la tabla **TOP 5 MEJORES** con los nombres y puntuaciones históricas.

---

## 🛠️ Avanzado: Borrado de Récords

Los datos se guardan en el motor interno de Electron. Si deseas resetear la tabla de posiciones por completo:

1.  Abre la consola de desarrollo (presiona **F12**).
2.  En la pestaña **Console**, escribe el siguiente comando y presiona Enter:

```javascript
localStorage.removeItem('dino-arcade-top5');
```

---
> **Desarrollado por Atoky.** > *Basado en el corredor de Chrome, rediseñado para la noche.*
