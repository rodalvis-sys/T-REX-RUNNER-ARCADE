Introducción
¡Corre! ¡Salta! ¡No te choques! Y lo más importante: ¡graba tu nombre en la tabla de los 5 mejores jugadores!

Cómo Iniciar
Paso 1: Ejecuta el archivo de instalación .exe (T-Rex Arcade Setup 1.0.0.exe) o abre el juego directamente desde la carpeta win-unpacked.

Paso 2: Presiona la tecla ESPACIO o la FLECHA ARRIBA para iniciar. El juego comenzará con los colores invertidos para una experiencia nocturna.

Controles Básicos
ESPACIO / FLECHA ARRIBA: Salta. Mantén presionado para saltar más alto.

FLECHA ABAJO: Agáchate (para obstáculos aéreos). Suelta para levantarte.

OBJETIVO: Correr la mayor distancia posible esquivando los cactus y pterodáctilos. El juego se acelera progresivamente.

Sistema de Récords Arcade (¡Nuevo!)
¡Esta edición incluye un sistema de récords local!

Al final de cada partida, si tu puntuación está entre las 5 mejores de la lista local ("calificaTop5"), aparecerá una ventana emergente blanca con el título ¡NUEVO RÉCORD ARCADE!.

Ingreso de Nombre: Tu nombre actual aparecerá como A A A A A [A] A A A A A (el nombre por defecto o el último usado, con 10 caracteres).

FLECHAS (Arriba/Abajo): Cambian la letra seleccionada.

FLECHAS (Izquierda/Derecha): Mueven el cursor de selección de posición.

Modo de Navegación de Lista (Ctrl): Presiona la tecla Ctrl para activar el "Modo de Navegación". El borde de la caja de nombre cambiará de color para indicarlo (ej: de blanco a amarillo). Mientras este modo está activo, las flechas cambian de función:

FLECHAS (Arriba/Abajo): Navegan hacia arriba o abajo en la lista de los 5 mejores nombres guardados (leaderboardCursor). Al moverte, el nombre seleccionado se escribirá automáticamente en la caja. Presiona Ctrl nuevamente para salir de este modo y volver a la edición manual.

Guardar: Presiona ENTER para guardar tu récord. El nombre se limpiará de espacios sobrantes y se guardará en la tabla de posiciones local. Tu nombre se recordará para la próxima partida (localStorage.setItem('dino-ultimo-nombre', nombreLimpio)). Si el nombre ya existe, solo se actualiza si tu puntuación es mayor. Si dejas el nombre en blanco, se guardará como ANONIMO.

Pantalla de Game Over y Tabla de Liderazgo
Al guardar o si no clasificaste para el Top 5, verás la pantalla de GAME OVER.

Verás al dinosaurio T-Rex parado.

Aparecerá el texto GAME OVER sobrepuesto.

Verás el botón de reiniciar (RESTART icon).

A la izquierda, verás la tabla visual TOP 5 MEJORES con las puntuaciones de los 5 mejores jugadores.

Avanzado: Borrado de Récords
Los récords se guardan localmente en el navegador integrado de Electron. Para borrarlos de forma permanente, abre la consola de desarrollo de Electron (normalmente F12) y en la pestaña "Console", escribe: localStorage.removeItem('dino-arcade-top5').
