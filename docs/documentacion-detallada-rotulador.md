# Documentacion detallada - Rotulador

## 1. Identificacion del software

Nombre del software: Rotulador

Version funcional actual: 2.0.0 con mejoras locales posteriores

Tipo de software: aplicacion de escritorio empaquetada con Electron y aplicacion web local basada en React.

Finalidad: rotular secuencias de video para crear datasets, asignando etiquetas mediante teclas configurables y exportando anotaciones en JSON o CSV.

Repositorio remoto configurado:

```text
https://github.com/Derom-rm27/Rotulador.git
```

Carpeta principal del codigo fuente:

```text
C:\Users\derom\Documents\Codex\2026-06-26\an
```

Ejecutable portable generado:

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\outputs\Rotulador-win32-x64\Rotulador.exe
```

Archivo ZIP portable generado:

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\outputs\Rotulador-win32-x64.zip
```

## 2. Tecnologia utilizada

| Elemento | Tecnologia |
| --- | --- |
| Lenguaje principal | JavaScript ECMAScript 2024 |
| Interfaz | React 18 |
| Build frontend | Vite 6 |
| Estilos | CSS3 |
| Iconos | lucide-react |
| Persistencia local | localStorage |
| Exportacion | JSON y CSV |
| Empaquetado escritorio | Electron |
| Empaquetador portable | electron-packager |
| Plataforma empaquetada | Windows x64 |
| Gestor de paquetes | npm |
| Control de versiones | Git |

## 3. Ubicacion del codigo fuente

### Archivos principales

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\package.json
C:\Users\derom\Documents\Codex\2026-06-26\an\vite.config.js
C:\Users\derom\Documents\Codex\2026-06-26\an\index.html
C:\Users\derom\Documents\Codex\2026-06-26\an\src\main.jsx
C:\Users\derom\Documents\Codex\2026-06-26\an\src\App.jsx
C:\Users\derom\Documents\Codex\2026-06-26\an\src\styles.css
```

### Componentes de interfaz

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\src\components\AppShell.jsx
C:\Users\derom\Documents\Codex\2026-06-26\an\src\components\VideoAnnotator.jsx
C:\Users\derom\Documents\Codex\2026-06-26\an\src\components\LabelEditor.jsx
C:\Users\derom\Documents\Codex\2026-06-26\an\src\components\LabelTable.jsx
C:\Users\derom\Documents\Codex\2026-06-26\an\src\components\ExportPanel.jsx
```

### Estado, datos y utilidades

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\src\data\defaultLabels.js
C:\Users\derom\Documents\Codex\2026-06-26\an\src\hooks\usePersistentLabels.js
C:\Users\derom\Documents\Codex\2026-06-26\an\src\hooks\usePersistentAnnotations.js
C:\Users\derom\Documents\Codex\2026-06-26\an\src\utils\keyboard.js
```

### Documentacion interna existente

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\docs\arquitectura.md
C:\Users\derom\Documents\Codex\2026-06-26\an\docs\manual-usuario.md
C:\Users\derom\Documents\Codex\2026-06-26\an\docs\registro-software-peru.md
```

### Empaquetado Electron

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\work\electron-rotulador\package.json
C:\Users\derom\Documents\Codex\2026-06-26\an\work\electron-rotulador\main.cjs
C:\Users\derom\Documents\Codex\2026-06-26\an\work\electron-rotulador\dist
```

La carpeta `work\electron-rotulador` se uso como area auxiliar para crear el ejecutable. El entregable final esta en `outputs`.

## 4. Arquitectura general

Rotulador esta dividido en tres capas simples:

1. Interfaz visual.
2. Estado local de etiquetas/anotaciones.
3. Exportacion y empaquetado.

### App.jsx

Archivo principal de composicion. Controla:

- etiquetas disponibles
- anotaciones del video
- video seleccionado
- carpeta local de videos
- FPS referencial
- modo de rotulado
- tecla para borrar la ultima anotacion
- exportacion JSON/CSV

### AppShell.jsx

Define el marco principal de la aplicacion:

- barra lateral izquierda
- proyecto local
- dataset activo
- seleccion de carpeta de videos
- lista de videos cargados
- area central de trabajo

### VideoAnnotator.jsx

Contiene el flujo principal de rotulado:

- visor de video
- tiempo actual
- FPS referencial
- modos de rotulado
- controles de reproduccion
- linea de tiempo
- segmentos anotados
- borrado de ultimo segmento
- tecla configurable para deshacer

### LabelEditor.jsx

Permite crear o editar una etiqueta:

- nombre
- tecla asignada
- color
- estado activo/inactivo
- eliminacion de etiqueta

### LabelTable.jsx

Tabla de etiquetas del dataset:

- nombre
- tecla
- color
- estado
- acciones de editar/eliminar

### ExportPanel.jsx

Panel de exportacion:

- exportar JSON
- exportar CSV
- estado de autoguardado
- chips editables de etiquetas

## 5. Funcionalidades implementadas

### Seleccion de carpeta local

La aplicacion permite seleccionar una carpeta local con videos. El navegador/Electron recibe los archivos permitidos y crea URLs temporales con `URL.createObjectURL`.

Formatos aceptados por filtro:

```text
mp4, mov, avi, mkv, webm
```

Limitacion importante: por seguridad del navegador y de Electron, la aplicacion no conserva acceso permanente a la carpeta despues de cerrar o recargar. El usuario puede volver a seleccionar la carpeta. Las anotaciones se conservan localmente.

### Rotulado por tecla

Cada etiqueta tiene una tecla asignada. Cuando el usuario presiona esa tecla, la aplicacion crea una anotacion temporal en el punto actual del video.

### Modos de rotulado

La aplicacion permite tres modos:

```text
1 fotograma
5 fotogramas
1 segundo
```

El modo elegido define la duracion del segmento creado al presionar una tecla.

### FPS referencial

El usuario puede indicar el FPS del video. Este valor es referencial y operativo. La aplicacion no extrae automaticamente el FPS interno del archivo de video.

El FPS ingresado se usa para:

- calcular cuanto dura 1 fotograma
- calcular cuanto duran 5 fotogramas
- calcular `start_frame`
- calcular `end_frame`
- documentar el dataset exportado

Formula:

```text
frame = tiempo_en_segundos * FPS
tiempo_en_segundos = frame / FPS
```

Ejemplo con 30 FPS:

```text
1 fotograma = 0.033333 segundos
5 fotogramas = 0.166667 segundos
1 segundo = 30 fotogramas
```

### Borrar ultimo rotulado

Se agrego una accion para borrar la ultima anotacion. La tecla por defecto es:

```text
Delete
```

El usuario puede cambiar esta tecla desde la interfaz.

Cuando se elimina la ultima anotacion, el cabezal del video vuelve al inicio de esa anotacion.

### Autoguardado local

Las anotaciones se guardan automaticamente en `localStorage`.

Clave usada:

```text
rotulador.video.annotations.v2
```

Tambien se guarda la hora del ultimo autoguardado.

Limitacion: `localStorage` pertenece al navegador/app y al dispositivo. No es una base de datos centralizada. Para llevar anotaciones a otro equipo, se debe exportar JSON o CSV.

## 6. Modelo de datos

### Etiqueta

```json
{
  "id": "label-vehiculo",
  "name": "Vehiculo",
  "key": "1",
  "color": "#14b8a6",
  "active": true
}
```

### Anotacion

```json
{
  "id": "uuid",
  "labelId": "label-vehiculo",
  "labelName": "Vehiculo",
  "key": "1",
  "mode": "fiveFrames",
  "fps": 30,
  "start": 0,
  "end": 0.167,
  "startFrame": 0,
  "endFrame": 5
}
```

## 7. Exportacion

### CSV

Columnas exportadas:

```csv
label_id,label_name,key,mode,fps,start,end,start_frame,end_frame
```

Ejemplo:

```csv
"label-vehiculo","Vehiculo","1","fiveFrames","30","0","0.167","0","5"
```

Interpretacion:

- `label_id`: identificador interno de la etiqueta
- `label_name`: nombre visible de la etiqueta
- `key`: tecla usada para rotular
- `mode`: modo de rotulado usado
- `fps`: FPS referencial ingresado por el usuario
- `start`: inicio en segundos
- `end`: fin en segundos
- `start_frame`: fotograma inicial calculado
- `end_frame`: fotograma final calculado

### JSON

Estructura exportada:

```json
{
  "version": "2.0.0",
  "fps": 30,
  "annotations": [
    {
      "label_id": "label-vehiculo",
      "label_name": "Vehiculo",
      "key": "1",
      "mode": "fiveFrames",
      "fps": 30,
      "start": 0,
      "end": 0.167,
      "start_frame": 0,
      "end_frame": 5
    }
  ]
}
```

## 8. Proceso de elaboracion

### Etapa 1: inicializacion

Se creo un archivo `INIT` para marcar el inicio del proyecto.

Se inicializo Git en:

```text
C:\Users\derom\Documents\Codex\2026-06-26\an
```

Se conecto el repositorio remoto:

```text
origin https://github.com/Derom-rm27/Rotulador.git
```

Se subio la version inicial:

```text
commit f26e062 version 1
tag v1
```

### Etapa 2: creacion de la version 2

Se implemento una aplicacion React + Vite con:

- visor de video
- etiquetas personalizables
- teclas asignables
- timeline
- exportacion JSON/CSV
- documentacion base

Se subio:

```text
commit 4ca0ad2 version 2
tag v2
```

### Etapa 3: correccion de layout

Se corrigio el layout para que el video conserve proporcion 16:9 y que la pantalla principal quepa mejor en una sola vista.

Commit subido:

```text
757f6b9 fix single screen video layout
```

### Etapa 4: modos de rotulado y eliminacion

Se agregaron:

- modo 1 fotograma
- modo 5 fotogramas
- modo 1 segundo
- borrado de etiquetas
- borrado de ultima anotacion

Commit subido:

```text
d4b9b3d improve label deletion and frame annotation modes
```

### Etapa 5: mejoras locales posteriores

Despues del ultimo commit remoto se trabajaron cambios locales:

- panel lateral tipo herramienta profesional
- seleccion de carpeta local
- lista de videos locales
- chips editables en exportacion
- autoguardado local
- proteccion contra borrado accidental con Enter/Espacio
- FPS referencial
- exportacion de frames
- empaquetado Electron

Estos cambios estan en la carpeta local, pero no necesariamente estan subidos a GitHub.

## 9. Comandos utilizados

### Desarrollo local

```powershell
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

### Validacion

```powershell
npm run lint
npm run build
```

### Build con rutas relativas para Electron

```powershell
npm run build -- --base=./
```

### Empaquetado Electron

Dentro de:

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\work\electron-rotulador
```

se uso:

```powershell
npm install
npm run package
```

El resultado se genero en:

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\outputs\Rotulador-win32-x64
```

## 10. Entregables generados

### Codigo fuente

```text
C:\Users\derom\Documents\Codex\2026-06-26\an
```

### Ejecutable portable

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\outputs\Rotulador-win32-x64\Rotulador.exe
```

### ZIP portable

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\outputs\Rotulador-win32-x64.zip
```

### Documentacion detallada

```text
C:\Users\derom\Documents\Codex\2026-06-26\an\outputs\documentacion-detallada-rotulador.md
```

## 11. Limitaciones conocidas

1. El FPS es ingresado por el usuario. La aplicacion no detecta automaticamente el FPS real del video.
2. El acceso a carpetas locales depende de permisos del sistema/navegador/Electron.
3. El autoguardado usa `localStorage`; para respaldar o mover datos se debe exportar JSON/CSV.
4. El ejecutable portable no esta firmado digitalmente, por lo que Windows puede mostrar una advertencia.
5. El paquete Electron es portable, no instalador.
6. El rotulado por frame se calcula con base en el FPS referencial, no leyendo frames reales del archivo.

## 12. Recomendaciones para siguiente version

1. Agregar un archivo de proyecto `.rotulador.json` para guardar y abrir sesiones completas.
2. Permitir importar un JSON previamente exportado.
3. Agregar lectura tecnica de metadata del video usando una libreria o proceso local.
4. Agregar instalador de Windows.
5. Firmar digitalmente el ejecutable.
6. Agregar versionado interno del dataset.
7. Permitir multiples videos con anotaciones separadas por archivo.

