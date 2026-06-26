# Registro documental del software

Este documento resume informacion tecnica y funcional del software Rotulador para fines de organizacion documental. No reemplaza asesoria legal ni requisitos formales de la autoridad competente en Peru.

## Identificacion

- Nombre: Rotulador
- Version: 2.0.0
- Tipo: aplicacion web
- Finalidad: rotulado de secuencias de video para creacion de datasets
- Titular o autor: por completar por el titular del repositorio
- Repositorio fuente: `https://github.com/Derom-rm27/Rotulador.git`

## Descripcion funcional

Rotulador permite al usuario cargar un video local, administrar etiquetas de dataset, asignar teclas a cada etiqueta y registrar segmentos temporales anotados. Las anotaciones pueden exportarse en JSON o CSV para su uso posterior en procesos de analisis, entrenamiento o validacion de modelos.

## Originalidad funcional implementada

- Configuracion libre del nombre de cada etiqueta.
- Asignacion personalizada de tecla por etiqueta.
- Captura directa de atajos desde la interfaz.
- Asignacion visual de color por clase.
- Marcado de segmentos temporales en una linea de tiempo.
- Persistencia local de etiquetas y anotaciones.
- Exportacion de anotaciones en formatos estructurados.

## Componentes entregables

- Codigo fuente de la aplicacion.
- Documentacion tecnica.
- Manual basico de usuario.
- Recurso visual de ejemplo para estado inicial.
- Registro de version en Git.

## Lenguaje y herramientas

- JavaScript ECMAScript 2024
- React 18
- Vite 6
- CSS3
- npm
- Git

## Limitaciones declaradas

- La version 2.0.0 no incorpora autenticacion.
- La version 2.0.0 no sincroniza informacion con un servidor remoto.
- La version 2.0.0 no entrena modelos de inteligencia artificial.
- Los datos se guardan en el navegador mediante `localStorage`.
- La carga de video se realiza desde archivos locales del usuario.

## Historial

| Version | Descripcion |
| --- | --- |
| 1.0.0 | Inicializacion del repositorio. |
| 2.0.0 | Implementacion de rotulado de video con etiquetas personalizables, atajos de teclado, timeline y exportacion. |
