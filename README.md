# Rotulador

Rotulador es una aplicacion web para rotular secuencias de video y construir datasets de entrenamiento. Permite cargar un video local, definir etiquetas personalizadas, asignar una tecla a cada etiqueta y registrar segmentos temporales mediante el teclado.

## Version

- Version del software: 2.0.0
- Estado: base funcional documentada
- Repositorio: `https://github.com/Derom-rm27/Rotulador.git`

## Tecnologia usada

- Lenguaje principal: JavaScript ECMAScript 2024
- Interfaz: React 18
- Herramienta de construccion: Vite 6
- Estilos: CSS3 nativo
- Iconografia: lucide-react
- Persistencia local: Web Storage API (`localStorage`)
- Formatos de salida: JSON y CSV
- Entorno de ejecucion: navegador web moderno
- Gestor de paquetes: npm

## Funcionalidades

- Carga local de archivos de video.
- Reproduccion, pausa y avance cuadro a cuadro aproximado.
- Registro de etiquetas de dataset.
- Personalizacion del nombre de cada etiqueta.
- Asignacion de tecla o combinacion de teclas por etiqueta.
- Asignacion de color por etiqueta.
- Validacion para evitar teclas duplicadas.
- Activacion o desactivacion individual de etiquetas.
- Creacion de segmentos anotados desde el teclado.
- Rotulado por `1 fotograma`, `5 fotogramas` o `1 segundo`.
- Avance automatico del cabezal despues de cada rotulado.
- Borrado de la ultima anotacion con tecla configurable, por defecto `Delete`.
- Configuracion del FPS del video para exportar rangos por tiempo y por fotograma.
- Visualizacion de segmentos en una linea de tiempo.
- Eliminacion de segmentos anotados.
- Exportacion de anotaciones en JSON y CSV.
- Persistencia local de etiquetas y anotaciones.

## Instalacion y ejecucion

```powershell
npm install
npm run dev
```

Para generar una version de produccion:

```powershell
npm run build
```

## Estructura

```text
docs/
  arquitectura.md
  manual-usuario.md
  registro-software-peru.md
public/
  sample-video-frame.png
src/
  components/
  data/
  hooks/
  utils/
  App.jsx
  main.jsx
  styles.css
```

## Alcance de la version 2

Esta version establece la base funcional y documental del sistema como herramienta de anotacion de video. Los datos se almacenan localmente en el navegador. No incluye servidor, base de datos remota, autenticacion ni entrenamiento de modelos.
