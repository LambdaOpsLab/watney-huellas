# WATNEY · Huellas en Marte

Experimento 001 de LambdaOpsLab. Un juego de tres sectores, una partida humana reconstruida y siete escenarios alternativos. El sitio reúne la pregunta, el alcance, el método, el experimento interactivo, los resultados y la siguiente hipótesis.

[**Jugar y explorar el experimento →**](https://lambdaopslab.github.io/watney-huellas/)

## Guía de un minuto

¿Qué ocurre si un astronauta ahorra cuatro pasos al principio y le falta uno al final?

1. En el laboratorio, elige el atajo del sector 1. La última esclusa queda a un paso.
2. Mantén el atajo y cambia el tanque del sector 2 por el cristal. Se recupera el paso que faltaba.
3. Restaura la partida y prueba el botón Jugar. Usa las flechas, WASD, los botones o un deslizamiento sobre el mapa.

## Ejecución local y despliegue

Abre `docs/index.html` en un navegador moderno con JavaScript. La ilustración, el juego y el comparador están integrados en el HTML. GitHub Pages sirve la carpeta `/docs` de la rama `main`. Los enlaces bibliográficos requieren conexión.

## Prueba local opcional

Con Node.js 22 o posterior, ejecuta desde la raíz del proyecto

```sh
node tests/check.cjs
```

La prueba comprueba enlaces internos, resultados tabulados, 351 posiciones entre ocho combinaciones, ocho partidas completas o agotadas y eventos de entrada simulados. Utiliza un DOM y un lienzo simulados. La comprobación visual en navegadores reales es independiente.

## Resultados y límites

La partida original completó los 46 pasos, recogió dos cristales y llegó sin reserva. En el mismo mapa, otra combinación de 46 pasos obtiene tres cristales y conserva una unidad de oxígeno. Los cambios se evalúan repitiendo el resto de acciones mientras haya recursos. Las rutas alternativas proceden de una búsqueda con el mapa visible. El conjunto no estima una tasa de éxito poblacional ni demuestra aprendizaje automático.

## Datos publicados

El código contiene las direcciones de movimiento que permiten reproducir el recorrido de referencia. Se excluyeron los tiempos individuales, identificadores, testimonio, registro original y ficheros de investigación. El juego del sitio maneja el estado en memoria y no almacena ni envía las acciones de los visitantes. El alojamiento tiene sus propias condiciones de servicio.

Proyecto de [LambdaOpsLab](https://github.com/LambdaOpsLab).
