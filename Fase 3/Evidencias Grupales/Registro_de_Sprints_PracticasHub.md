# Registro de sprints – PrácticasHub

**Equipo:** Yuliana Román Briceño (backend) · Nicolás Fernández Gallardo (frontend) · Jonatán Barrios Henríquez (análisis, documentación y QA)

## Cómo se construyó este registro

Durante las Fases 1 y 2 el equipo trabajó con una adaptación de Scrum en ciclos de duración variable y **no llevó un registro formal de cada sprint** (así lo declara el documento *Retrospectivas Ágiles*). A partir de la retroalimentación recibida, este registro **se reconstruyó el 07-12-2026** con evidencia verificable:

- el historial de commits del repositorio (fechas, autor y mensaje de cada cambio);
- el *Product Backlog V1.3* (historias US-01 a US-22);
- las seis retrospectivas del documento *Retrospectivas Ágiles*.

Los sprints 1 a 7 son una **reconstrucción**: sus fechas son las de la actividad real del repositorio, por eso no tienen todos la misma duración. El **sprint 8 es el primero registrado mientras ocurre**, con duración fija de una semana.

## Resumen

| Sprint | Periodo | Fase | Objetivo | Retrospectiva |
| --- | --- | --- | --- | --- |
| 1 | 24-08 al 06-09 | 1 | Definir el proyecto, su alcance y la estructura del repositorio | Retrospectiva 1 |
| — | 07-09 al 21-09 | 1 | Sin commits en el repositorio | — |
| 2 | 22-09 al 05-10 | 2 | Base técnica del frontend y del backend | Retrospectiva 4 |
| 3 | 06-10 al 25-10 | 2 | Autenticación y servicio de prácticas | Retrospectiva 4 |
| 4 | 26-10 al 08-11 | 2 | Vistas principales y núcleo del sistema | Retrospectiva 3 |
| 5 | 09-11 al 16-11 | 2 | Integración, seguridad, alertas y despliegue | Retrospectiva 6 |
| 6 | 17-11 al 30-11 | 3 | Seguimiento, supervisor y evaluación | Retrospectiva 7 |
| 7 | 01-12 al 06-12 | 3 | Correcciones de las pruebas del equipo | Pendiente (ver sprint 8) |
| 8 | 07-12 al 14-12 | 3 | Cierre: evidencias, pruebas y presentación final | Al cierre del sprint |

## Detalle por sprint

### Sprint 1 · 24-08 al 06-09 · Definición del proyecto

**Objetivo:** seleccionar el proyecto, definir su alcance inicial y preparar el repositorio.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Estructura del repositorio por fases (`b452227`) y evidencias de avance (`ff0225c`) |
| Nicolás | Carga de evidencias de la Fase 1 |
| Jonatán | Autoevaluación, diario de reflexión e informe preliminar de la Fase 1 |

**Revisión:** Retrospectiva 1 (*Selección del proyecto y definición inicial del alcance*). Acuerdo principal: priorizar un MVP y revisar el alcance periódicamente.

### Periodo sin registro · 07-09 al 21-09

No hay commits en el repositorio en estas dos semanas.

### Sprint 2 · 22-09 al 05-10 · Base técnica

**Objetivo:** crear la base del frontend y del backend y la primera vista.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Estructura inicial del backend (`a61017d`), avance en auth-service y Docker Compose (`5dc89bc`) |
| Nicolás | Estructura inicial del frontend (`9d0a3cb`), vista de inicio de sesión U-01 (`bc2b87f`) |
| Jonatán | Informe de avance de la Fase 2 |

**Historias relacionadas:** US-01 Acceso.
**Revisión:** Retrospectiva 4 (*Arquitectura, datos e integración técnica*).

### Sprint 3 · 06-10 al 25-10 · Autenticación y servicio de prácticas

**Objetivo:** dejar operativo el servicio de autenticación y crear el servicio de prácticas.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Configuración de auth-service y Docker Compose (`25b411a`), módulo practice-service (`c30f5cf`), orden de evidencias |
| Jonatán | Corrección de nombres de sus evidencias de la Fase 1 |

**Historias relacionadas:** US-01 Acceso, US-02 Perfiles y navegación.
**Revisión:** Retrospectiva 4.

### Sprint 4 · 26-10 al 08-11 · Vistas principales y núcleo del sistema

**Objetivo:** construir las vistas de estudiante y docente con datos simulados y el núcleo del backend.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Funciones del sistema central: grupos, vinculación y jornadas (`297ba58`); diagramas UML (`6b0939b`) |
| Nicolás | Mi práctica V-02 (`582ac2d`), formulario de actividad A-02 (`a873d78`), bitácora (`b8a9245`), actividad asignada A-03 (`4638e8f`), revisión y corrección R-01/R-02 (`811b699`), inicio docente (`d64e9a4`) |
| Jonatán | Definition of Done y Retrospectivas Ágiles |

**Historias relacionadas:** US-03 a US-11.
**Revisión:** Retrospectiva 3 (*Desarrollo del frontend y validación de flujos*).

### Sprint 5 · 09-11 al 16-11 · Integración y despliegue

**Objetivo:** conectar frontend y backend, reforzar la seguridad, agregar alertas y desplegar en Render.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Notificaciones (`db65425`), conexión backend-frontend (`5302455`), integración, seguridad y alertas (`98c25fc`), ajuste de memoria para Render (`5e4981e`), informe final (`e6a36d8`) |
| Nicolás | Frontend completado según el manual funcional (`f6fd7ae`) |
| Jonatán | Versiones finales de Requerimientos V1.4, Product Backlog V1.3, Manual Funcional V1.4, Definition of Done V1.3, Análisis Interinstitucional y diagramas |

**Historias relacionadas:** US-12 a US-22.
**Revisión:** Retrospectiva 6 (*Integración, seguridad y despliegue*). Cierre de la Fase 2.

### Sprint 6 · 17-11 al 30-11 · Seguimiento, supervisor y evaluación

**Objetivo:** responder a la pregunta de la comisión sobre qué ocurre cuando un estudiante no cumple sus horas, e incorporar al supervisor del centro de práctica.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Seguimiento de alertas, plan/prórroga y mensajes (`4d9d96c`), validación del supervisor (`b3c5a2d`), cron-job (`eddc3fa`), pautas configurables y evaluación (`d384620`), filtro de notificaciones (`f501218`), ajustes de experiencia de usuario (`25c4bb3`) |

**Historias relacionadas:** nuevas (requerimientos RF-21 a RF-29, pendientes de incorporar al Product Backlog).
**Revisión:** Retrospectiva 7 (*Nuevas funciones y cierre del proyecto*), realizada el 07-12 por WhatsApp con los tres integrantes.

### Sprint 7 · 01-12 al 06-12 · Correcciones de las pruebas del equipo

**Objetivo:** corregir los problemas encontrados por el equipo al probar el sistema.

| Integrante | Trabajo registrado |
| --- | --- |
| Yuliana | Correcciones de traducción, filtros, notificaciones, vista previa y aviso de validación (`a56b3a5`, `db0ccdb`), README actualizado (`61b6f50`) |

**Revisión:** presentación de avance a la comisión y retroalimentación recibida el 07-12.

## Sprint 8 · 07-12 al 14-12 · Cierre (en curso)

**Objetivo:** atender la retroalimentación de la comisión y preparar la presentación final.

| Tarea | Responsable | Estado | Evidencia |
| --- | --- | --- | --- |
| Unificar autores con `.mailmap` y documentar ramas en el README | Yuliana | Hecho (07-12) | `575c3dd` |
| Colección de Postman y reporte de pruebas de la API (43/43) | Yuliana | Hecho (07-12) | `029842e` |
| Registro de sprints reconstruido | Yuliana | Hecho (07-12) | Este documento |
| Agregar RF-21 a RF-29 a Requerimientos y Product Backlog | Jonatán | Pendiente | |
| Retrospectiva de la Fase 3 (Retrospectiva 7) | Equipo | Hecho (07-12) | Retrospectivas_Agiles_PracticasHub.docx |
| Video de demostración (va dentro de la presentación, no en el repositorio) | Nicolás | Pendiente | Diapositiva 11 de la presentación final |
| Actualizar presentación y ensayar con tiempos | Equipo | Pendiente | |

**Seguimiento diario:**

| Fecha | Avance | Bloqueos |
| --- | --- | --- |
| 07-12 | `.mailmap`, ramas, pruebas de Postman, registro de sprints y Retrospectiva 7 (reunión del equipo por WhatsApp) | Jonatán sin disponibilidad el 07 y 08-12 |
| | | |

**Revisión del sprint (14-12):** *completar al cierre.*
