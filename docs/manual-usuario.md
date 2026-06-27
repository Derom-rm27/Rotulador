# Manual de usuario

## Proposito

Rotulador permite cargar un video, definir etiquetas y marcar segmentos temporales para construir un dataset.

## Cargar un video

1. Presione `Cargar video`.
2. Seleccione un archivo de video desde su equipo.
3. Use los controles de reproduccion para revisar el material.

## Crear una etiqueta

1. Presione `Nuevo`.
2. Escriba el nombre de la etiqueta.
3. Presione `Capturar tecla`.
4. Presione la tecla o combinacion que desea usar.
5. Seleccione un color de segmento.
6. Mantenga la etiqueta como `Activo` si desea usarla en el rotulado.
7. Presione `Guardar`.

## Marcar una secuencia

1. Indique el FPS del video en el campo `FPS`.
2. Seleccione la unidad de rotulado: `1 fotograma`, `5 fotogramas` o `1 segundo`.
3. Ubique el video en el instante que desea anotar.
4. Presione la tecla configurada para una etiqueta activa.
5. El sistema registrara un segmento temporal con la unidad seleccionada.
6. El cabezal avanzara automaticamente al siguiente bloque.
7. El segmento aparecera en la linea de tiempo.

El exportador incluye segundos y fotogramas. Por ejemplo, si el video esta a 30 FPS, el segundo `1.000` corresponde al fotograma `30`.

## Corregir el ultimo rotulado

Presione `Delete` para borrar la ultima anotacion registrada. Tambien puede usar el boton `Borrar ultimo` y cambiar la tecla asignada desde el control `Tecla: Delete`.

## Editar una etiqueta

1. Seleccione la etiqueta desde la tabla.
2. Cambie el nombre, la tecla, el color o el estado.
3. Presione `Guardar`.

## Eliminar una etiqueta

1. Seleccione la etiqueta desde la tabla.
2. Presione `Eliminar` en el editor o use el icono de papelera en la tabla.
3. Las anotaciones asociadas a esa etiqueta se retiraran del proyecto local.

## Exportar anotaciones

Use los botones `JSON` o `CSV` en el panel `Exportar dataset`. El archivo descargado contiene la etiqueta, tecla, inicio y fin de cada segmento anotado.

## Reglas

- Cada etiqueta debe tener un nombre.
- Cada etiqueta debe tener una tecla asignada.
- No se permite usar la misma tecla en dos etiquetas distintas.
- Las etiquetas inactivas quedan guardadas, pero no generan anotaciones al presionar su tecla.
