# Arquitectura del software

## Nombre del software

Rotulador

## Objetivo

Permitir el rotulado de secuencias de video para generar datasets de entrenamiento o evaluacion. El usuario puede definir etiquetas, asignar atajos de teclado y marcar segmentos temporales dentro de un video.

## Tipo de aplicacion

Aplicacion web de una sola pagina, ejecutada en navegador.

## Lenguaje y tecnologias

| Elemento | Tecnologia |
| --- | --- |
| Lenguaje | JavaScript ECMAScript 2024 |
| Biblioteca de UI | React 18 |
| Empaquetador | Vite 6 |
| Estilos | CSS3 |
| Iconos | lucide-react |
| Persistencia | localStorage |
| Salida de datos | JSON, CSV |
| Runtime | Navegador web |
| Gestor | npm |

## Modulos principales

| Modulo | Ubicacion | Responsabilidad |
| --- | --- | --- |
| Composicion principal | `src/App.jsx` | Coordina video, etiquetas, atajos, anotaciones y exportacion. |
| Shell visual | `src/components/AppShell.jsx` | Define navegacion lateral y area principal. |
| Rotulador de video | `src/components/VideoAnnotator.jsx` | Presenta visor, controles, timeline y lista de segmentos. |
| Tabla de etiquetas | `src/components/LabelTable.jsx` | Lista clases del dataset, teclas, colores, estados y acciones. |
| Editor de etiquetas | `src/components/LabelEditor.jsx` | Permite editar nombre, tecla, color y estado activo. |
| Exportacion | `src/components/ExportPanel.jsx` | Descarga anotaciones en JSON o CSV. |
| Persistencia de etiquetas | `src/hooks/usePersistentLabels.js` | Lee y guarda etiquetas en `localStorage`. |
| Persistencia de anotaciones | `src/hooks/usePersistentAnnotations.js` | Lee y guarda segmentos anotados en `localStorage`. |
| Teclado | `src/utils/keyboard.js` | Normaliza teclas y evita capturas mientras se escribe en campos. |

## Flujo funcional

1. El sistema carga etiquetas y anotaciones guardadas localmente.
2. El usuario carga un archivo de video desde su equipo.
3. El usuario crea o edita etiquetas de dataset.
4. El usuario asigna una tecla o combinacion a cada etiqueta.
5. El usuario selecciona la unidad de rotulado: un fotograma, cinco fotogramas o un segundo.
6. Durante la revision del video, el usuario presiona una tecla configurada.
7. El sistema crea un segmento anotado desde el tiempo actual y avanza el cabezal al siguiente bloque.
8. La anotacion se muestra en la linea de tiempo.
9. El usuario exporta los segmentos en JSON o CSV.

## Datos principales

Etiqueta:

```json
{
  "id": "label-vehiculo",
  "name": "Vehiculo",
  "key": "1",
  "color": "#14b8a6",
  "active": true
}
```

Anotacion:

```json
{
  "id": "uuid",
  "labelId": "label-vehiculo",
  "labelName": "Vehiculo",
  "key": "1",
  "fps": 30,
  "start": 12.4,
  "end": 13.9,
  "startFrame": 372,
  "endFrame": 417
}
```

## Decisiones tecnicas

- Se usa React para separar visor, editor, tabla, timeline y exportacion.
- Se usa Vite para una estructura simple y compilacion rapida.
- Se usa `localStorage` para que la version inicial funcione sin servidor.
- La captura de teclado soporta teclas simples y combinaciones como `Ctrl+Shift+A`.
- La validacion evita que dos etiquetas compartan la misma tecla.
- El formato JSON conserva estructura y metadatos; CSV facilita uso en hojas de calculo o pipelines simples.
- El FPS configurado por el usuario se usa para exportar `start_frame` y `end_frame` junto con los tiempos en segundos.
