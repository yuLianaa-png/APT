# PrácticasHub
Seguimiento de prácticas laborales y profesionales, en un solo lugar.

**Versión publicada:** https://practicashub-front.onrender.com
> Corre en el plan gratuito de Render: si nadie la ha usado en los últimos 15 minutos, los servicios tardan 1 a 2 minutos en despertar. Mientras tanto la interfaz muestra «El servidor está iniciando».

## Descripción
**PrácticasHub** resuelve la falta de trazabilidad y comunicación operativa durante el desarrollo de prácticas estudiantiles. Diseñado para estudiantes y docentes guía (especialmente para instituciones como DUOC UC), el sistema centraliza la vinculación de grupos mediante códigos únicos, el registro de jornadas trabajadas (con cálculo automático de horas), la subida de evidencias y la gestión de documentos y entregas con control de versiones. Detecta a tiempo a los estudiantes que se atrasan mediante **alertas de seguimiento**, que el docente gestiona con acciones, planes o prórrogas y mensajes directos. Además, incorpora al **supervisor del centro de práctica**, que valida las jornadas y evalúa al estudiante con la pauta de la institución desde un enlace, sin crear una cuenta. Todo bajo las reglas académicas establecidas para correcciones y plazos.

## Innovación y valor agregado
***¿Qué problema resuelve?***

Muchos docentes que supervisan prácticas trabajan en más de una institución (la realidad del "docente taxi") y deben lidiar con plataformas institucionales rígidas o que no incluyen las herramientas necesarias para facilitar su día a día. Como resultado, el seguimiento de horas, tareas y correcciones termina convertido en un caos de correos, mensajes de WhatsApp y planillas de Excel propensas a errores.

***¿Qué lo hace diferente?***

PrácticasHub adopta un modelo de adopción directa (B2C) y se posiciona como una herramienta personal, ágil e independiente para el docente. Se diferencia por:

- **Fricción cero y autogestión:** el profesor no depende de soporte técnico ni de coordinación académica para configurar sus cursos o asignar alumnos. Genera un **código de vinculación único** y los estudiantes se inscriben solos en segundos.
- **Portabilidad multisede:** el docente reúne en un solo dashboard a sus grupos de distintos institutos o universidades, sin saltar entre varias intranets.
- **Flujos especializados:** a diferencia de Moodle o Canvas, PrácticasHub no es genérico. Calcula automáticamente las horas efectivas, maneja un flujo de corrección estricto (las jornadas se bloquean pasadas 24 horas) y conserva un historial de documentos y entregas sin sobrescribir versiones.
- **Seguimiento proactivo:** el sistema clasifica a cada estudiante como *Al día*, *Requiere atención* o *En riesgo* según su inactividad, su ritmo frente a la meta y la fecha de término. Primero le avisa al propio estudiante cuántas horas por semana necesita para llegar a tiempo, y escala al docente solo los casos en riesgo. Cada alerta tiene un ciclo (*Sin gestionar*, *En seguimiento*, *Resuelta*), y el docente puede registrar contactos y acuerdos, definir un plan o una prórroga, y escribirle al estudiante sin salir de la plataforma.
- **El centro de práctica dentro del proceso:** el supervisor de la empresa valida las horas y evalúa al estudiante desde un enlace personal, sin crear una cuenta. La pauta se arma subiendo la plantilla que ya usa la institución (Excel, Word o PDF), y la evaluación se envía sola cuando el estudiante llega al 50 % o al 100 % de sus horas.

***¿Qué valor agrega?***

Independencia, tranquilidad y tiempo recuperado. El docente usa PrácticasHub para su control operativo diario, sin fricciones y con total trazabilidad. Al terminar el semestre solo traspasa el resultado final (aprobación o reprobación) al sistema oficial de la institución, ahorrándose meses de carga administrativa.

## Funcionalidades
| Estudiante | Docente |
|---|---|
| Vincularse a uno o varios grupos con un código | Crear grupos (código generado automáticamente, meta de horas y fecha de término opcional) |
| Registrar jornadas con cálculo automático de horas; no se permiten fechas futuras ni repetidas | Desactivar, reactivar o eliminar grupos (con confirmación) |
| Editar una jornada durante 24 h y, después, solicitar corrección | Habilitar o rechazar correcciones de jornada |
| Adjuntar evidencias opcionales a cada jornada | Ver estudiantes con progreso y alertas, y abrir el detalle de cada uno |
| Descargar documentos y enviar entregas con versiones | Publicar documentos o solicitudes de entrega, cambiar archivos y pedir correcciones |
| Notificaciones generales y por grupo, con contador de no leídas | Notificaciones de cada acción del estudiante y aviso diario de alertas |
| Aviso temprano con las horas por semana que necesita para llegar a la meta | Gestionar cada alerta: registrar contactos y acuerdos, definir un plan o una prórroga y marcarla como resuelta |
| Mensajes con el docente de cada práctica | Mensajes con cada estudiante, desde la bandeja del grupo o con «Escribirle» |
| Registrar a su supervisor del centro de práctica | Corregir al supervisor, enviarle el correo o copiar su enlace |
| Ver su evaluación del supervisor cuando el docente la publica | Configurar la evaluación (una o dos, al 50 % y/o al 100 %), subir la plantilla de la pauta, revisarla en el editor y publicar los resultados |
| Vista previa de los archivos antes y después de subirlos | Vista previa de documentos, entregas y evidencias, incluidos Word, Excel y PowerPoint |

**Supervisor del centro de práctica (sin cuenta):** recibe por correo un enlace personal, con vencimiento de 7 días, para validar u observar las jornadas y para completar la pauta de evaluación. El formulario no permite enviar campos vacíos.

Los grupos inactivos quedan en **modo solo lectura** para todos los perfiles.

## Tecnologías
- **Frontend:**
  - React 19 + JavaScript + Vite
  - React Router (navegación por perfil y por grupo)
  - Axios (cliente HTTP con token JWT)
  - Vitest y ESLint (pruebas y calidad de código)
- **Backend:**
  - Java 17 (Spring Boot)
  - Spring Cloud Gateway (API Gateway)
  - Spring Cloud OpenFeign (comunicación entre microservicios)
  - Spring Security, JWT y BCrypt (seguridad y autenticación)
  - Spring Data JPA / Hibernate
  - Apache POI y PDFBox (lectura de plantillas de evaluación en Excel, Word y PDF)
  - AES-256-GCM (cifrado de los mensajes entre docente y estudiante)
- **Base de datos:**
  - PostgreSQL alojada en Supabase (un esquema por microservicio)
- **Infraestructura / herramientas:**
  - Docker y Docker Compose (ejecución local)
  - Supabase Storage (archivos, evidencias y entregas)
  - Render (despliegue, definido en `render.yaml` en la raíz del repositorio)
  - Brevo (envío de correos al supervisor por API HTTP)
  - cron-job.org (despierta los servicios antes de las tareas programadas)
  - Git y GitHub

## Estructura del repositorio
```
APT/
├── Fase 1/ · Fase 2/ · Fase 3/   Evidencias del proyecto (documentación, diagramas y código)
├── render.yaml                     Blueprint de despliegue en Render
└── README.md
```

El código de la aplicación está en `Fase 2/Evidencias Proyecto/Evidencias de sistema/Aplicacion/practicasHUB/`:
```
practicasHUB/
├── api-gateway/            Punto de entrada: valida JWT, enruta y agrega la clave interna
├── auth-service/           Usuarios, registro, login y emisión de tokens
├── practice-service/       Grupos, vinculaciones, jornadas, correcciones, alertas y seguimiento,
│                           mensajes, supervisor, pautas y evaluaciones
├── document-service/       Documentos, entregas, versiones, evidencias (Supabase Storage) y
│                           lector de plantillas de evaluación
├── notification-service/   Notificaciones generales, por grupo y no leídas, y envío de correos (Brevo)
├── Frontend/
│   └── practicasHUB-front/ Aplicación React (SPA)
├── docker-compose.yml      Levanta el backend en local
├── .env.example            Variables de entorno necesarias
├── INTEGRACION.md          Detalle de la integración frontend ↔ backend, seguridad y alertas
└── DESPLIEGUE.md           Guía de despliegue en Render
```

## Ramas del repositorio
La rama principal es `main`: contiene la versión desplegada en Render. Cada funcionalidad del backend se desarrolló en su propia rama y se integró a `main` con un merge.

**Integradas a `main` (merge)**

| Rama | Contenido | Último commit | Responsable |
| --- | --- | --- | --- |
| `backend` | Base de los microservicios y el API Gateway | 30-09-2026 | Yuliana Román |
| `feature/system-core` | Grupos, vinculación y jornadas | 03-11-2026 | Yuliana Román |
| `feature/notification` | Servicio de notificaciones | 13-11-2026 | Yuliana Román |
| `deploy-render` | Configuración del despliegue en Render | 16-11-2026 | Yuliana Román |
| `feature/seguimiento` | Alertas, seguimiento, mensajes, supervisor y pautas | 25-11-2026 | Yuliana Román |
| `feature/vista-previa` | Vista previa de archivos y ajustes finales | 03-12-2026 | Yuliana Román |

**Frontend (incorporado a `main` sin merge)**

Las ramas del frontend (`Frontend`, `Frontend-completado`, `fix/vinculacion-docente` y las `feature/` de vistas: `U-01`, `V-01`, `V-02`, `A-1`, `A-02`, `A-03`, `R-1/R-2`, `Vista-inicio-docente`) las desarrolló Nicolás Fernández entre el 22-09 y el 14-11-2026. Su versión final (`Frontend-completado`) se copió a `main` el 14-11-2026 en el commit «feat: conexión entre el backend y el frontend», por eso esas ramas no aparecen como integradas.

**Sin integrar**

| Rama | Motivo |
| --- | --- |
| `feature/authentication` | Configuración inicial del auth-service y Docker Compose; el auth-service de `main` llegó por las ramas integradas |
| `conexion-backend-frontend` | Solo contiene limpieza de archivos ya resuelta en `main` |

## Ejecución local
1. **Requisitos previos:**
   - Java 17 o superior.
   - Node.js 20 o superior (para el frontend).
   - Docker y Docker Compose.
   - Maven (solo si deseas compilar los microservicios fuera de Docker).
2. Clona el repositorio:
   ```bash
   git clone https://github.com/yuLianaa-png/APT.git
   cd "APT/Fase 2/Evidencias Proyecto/Evidencias de sistema/Aplicacion/practicasHUB"
   ```
3. Entra a la carpeta de la aplicación y copia `.env.example` a `.env` y completa las variables:
   - `JWT_SECRET`: mínimo 32 caracteres.
   - `INTERNAL_SECRET`: puede quedar vacío en local.
   - `SUPABASE_PASSWORD`, `SUPABASE_URL` y `SUPABASE_KEY`: la `SUPABASE_KEY` es la clave *service_role* legacy, que empieza con `eyJ`.
   - `SUPABASE_BUCKET`.
   - `MESSAGE_KEY`: clave para cifrar los mensajes. Vacía usa una clave de desarrollo, solo en local. Si se cambia, los mensajes antiguos ya no se pueden leer.
   - `BREVO_API_KEY` y `EMAIL_FROM`: API key de Brevo (permiso *Transactional email*) y remitente verificado en Brevo. Vacías, los correos no se envían y el enlace del supervisor aparece en el log de notification-service.
   - `FRONTEND_URL`: dirección del frontend, con la que se arma el enlace que recibe el supervisor (`http://localhost:5173` en local).

   Los cambios en `.env` se aplican al recrear los contenedores (`docker-compose up -d --force-recreate`).
4. Levanta el backend:
   ```bash
   docker-compose up -d --build
   ```
5. Levanta el frontend:
   ```bash
   cd Frontend/practicasHUB-front
   npm install
   npm run dev
   ```
   El frontend lee la URL del backend desde `Frontend/practicasHUB-front/.env`:
   ```
   VITE_API_URL=http://localhost:8080/api
   VITE_USAR_MOCKS=false
   ```
   Con `VITE_USAR_MOCKS=true` funciona sin backend, usando datos simulados en el navegador. Ese modo es solo para desarrollo.

**URLs de acceso (por defecto):**
- Frontend: `http://localhost:5173`
- API Gateway: `http://localhost:8080`. Es el único puerto publicado; los microservicios solo son accesibles dentro de la red de Docker.

**Comandos útiles del frontend:** `npm run lint` · `npm test` · `npm run build`

## Despliegue
La aplicación está desplegada en **Render** mediante un *Blueprint* (`render.yaml`):
- 5 servicios web Docker (gateway y microservicios).
- 1 sitio estático para el frontend.
- Grupos de variables para los secretos (`JWT_SECRET`, `INTERNAL_SECRET`, `MESSAGE_KEY`), Supabase y el correo (`practicashub-correo`: `BREVO_API_KEY` y `EMAIL_FROM`, que se ingresan a mano).

**Plan gratuito, dos cuidados:**
- **Render** duerme los servicios tras 15 minutos sin uso. Para que las tareas programadas de días hábiles se ejecuten (alertas a las 9:00, validación del supervisor los lunes a las 9:30 y evaluaciones a las 9:45), un cronjob de **cron-job.org** visita `/health` de practice-service y notification-service cada 10 minutos entre las 8:00 y las 9:50.
- **Supabase** pausa el proyecto tras 7 días sin actividad, y hay que reanudarlo a mano desde su panel. Conviene revisarlo antes de cada presentación.
- **Brevo:** desactivar el bloqueo de IPs desconocidas para las API keys (*Settings → Security → Authorized IPs*), porque Render cambia de IP.

Los pasos, los ajustes de memoria para el plan gratuito y los problemas comunes están en [`DESPLIEGUE.md`](Fase%202/Evidencias%20Proyecto/Evidencias%20de%20sistema/Aplicacion/practicasHUB/DESPLIEGUE.md).

## Integrantes y roles
| Integrante | Rol |
|---|---|
| Yuliana Román Briceño | Desarrolladora backend, base de datos y seguridad |
| Nicolás Fernández Gallardo | Desarrollador frontend |
| Jonatán Barrios | Gestor de documentación y analista QA |

## Metodología
Se utilizó una adaptación de **Scrum** con un enfoque ágil e iterativo, porque permite ajustar las reglas de negocio del MVP de forma incremental y entregar valor funcional en ciclos cortos. La documentación (requerimientos, Product Backlog, Definition of Done, manual funcional, retrospectivas y diagramas) se encuentra en `Fase 2/Evidencias Proyecto/Evidencias de documentación`.

El registro de sprints, con fechas, tareas por integrante y los commits que respaldan cada una, está en [`Fase 3/Evidencias Grupales/Registro_de_Sprints_PracticasHub.md`](Fase%203/Evidencias%20Grupales/Registro_de_Sprints_PracticasHub.md).

## Arquitectura
El sistema separa el frontend del backend, y el backend está construido con **microservicios** para separar dominios.

- **Frontend (SPA):** aplicación React con dos niveles de navegación por perfil: un dashboard general y un contexto por grupo. Toda la comunicación pasa por una capa de servicios (`src/services/http`) que adapta las respuestas del backend a lo que muestran las pantallas. `api.js` agrega el token JWT y traduce los errores a mensajes claros.
- **API Gateway:** único punto de entrada. Valida el JWT, agrega las cabeceras `X-User-Id` y `X-User-Role` a partir del token (descarta las que envía el cliente), añade la clave interna `X-Internal-Secret` y enruta a cada servicio. Las rutas `/api/public/**`, que usa el supervisor sin cuenta, pasan sin JWT y sin cabeceras de usuario: ahí el acceso lo da el token del enlace.
- **Auth Service:** gestiona usuarios, registro, login y generación de tokens JWT. Solo permite los roles Estudiante y Docente.
- **Practice Service:**
  - Administra grupos, códigos, vinculaciones, jornadas y el flujo de corrección.
  - Valida las reglas: fecha única y no futura, plazo de 24 h y grupo activo.
  - Calcula las **alertas de seguimiento** (`PracticeRiskService`). De lunes a viernes a las 09:00 hora de Chile, avisa primero al estudiante y escala al docente los casos en riesgo (`RiskAlertService`).
  - Gestiona el **ciclo de cada alerta**, con acciones, planes y prórrogas (`RiskFollowUpService`), y los **mensajes** docente-estudiante, cifrados con AES-256-GCM (`PracticeMessageService`).
  - **Supervisor del centro de práctica:** sus datos, sus enlaces de acceso (token de 256 bits del que solo se guarda el hash, con vencimiento a los 7 días) y la validación de jornadas (`SupervisorService`, `SupervisorLinkService`).
  - **Evaluación:** pautas configurables con versiones (`EvaluationTemplateService`), envío automático al llegar al 50 % o al 100 % de las horas con recordatorios, cálculo de la nota y publicación al estudiante (`SupervisorEvaluationService`, `EvaluationGradeCalculator`).
- **Document Service:**
  - Gestiona documentos del docente, entregas de estudiantes y evidencias, con versionado.
  - Valida tamaño (40 MB) y tipo de archivo, y guarda los archivos en Supabase Storage.
  - Antes de entregar un archivo, consulta a Practice Service si el usuario tiene acceso.
  - Lee las plantillas de evaluación (Excel, Word o PDF con texto) y devuelve un borrador de pauta. El archivo no se guarda (`TemplateParserService`).
- **Notification Service:** recibe eventos de los demás servicios (Feign) y guarda las notificaciones de cada usuario, generales y por grupo, con contador de no leídas. También envía los correos al supervisor mediante la API HTTP de Brevo (`EmailService`); se usa HTTP y no SMTP porque Render bloquea los puertos SMTP en el plan gratuito.

**Seguridad entre servicios:** cada microservicio rechaza las solicitudes que no traen la clave interna, y cada usuario solo accede a sus propios datos y a los de sus grupos. Además, las respuestas incluyen solo los datos personales necesarios. Los detalles están en [`INTEGRACION.md`](Fase%202/Evidencias%20Proyecto/Evidencias%20de%20sistema/Aplicacion/practicasHUB/INTEGRACION.md).

Los diagramas de arquitectura, componentes, clases, secuencia, casos de uso y los modelos de datos (ME y MRE) están en `Fase 2/Evidencias Proyecto/Evidencias de documentación`.

---

## Documentación de la API (Endpoints)
Rutas públicas expuestas a través del **API Gateway**. Todas, excepto las de `/api/auth` y `/api/public`, requieren `Authorization: Bearer <token>`. El rol entre paréntesis indica quién puede usarla; el backend verifica además que el recurso pertenezca al usuario o a sus grupos.

### Auth Service (`/api/auth` y `/api/users`)
* **`POST /api/auth/register`**: registra un usuario (Estudiante o Docente), cifra su contraseña con BCrypt y devuelve un token JWT.
* **`POST /api/auth/login`**: autentica con correo y contraseña. Devuelve el token JWT y el rol.
* **`GET /api/users/{id}`**: devuelve el perfil del usuario autenticado (solo el propio).

### Practice Service (`/api/groups`, `/api/enrollments`, `/api/logs`)
**Grupos de práctica**
* **`POST /api/groups/create`**: (Docente) crea un grupo con meta de horas y fecha de término opcional, y genera su código único.
* **`GET /api/groups/my-groups`**: (Docente) lista los grupos del profesor.
* **`GET /api/groups/{groupId}`**: detalle de un grupo (docente propietario o estudiante vinculado).
* **`PUT /api/groups/{groupId}/toggle-status`**: (Docente) alterna entre Activo e Inactivo (solo lectura).
* **`PUT /api/groups/{groupId}/end-date`**: (Docente) define o cambia la fecha de término.
* **`DELETE /api/groups/{groupId}`**: (Docente) elimina el grupo junto con sus vinculaciones y jornadas.

**Vinculaciones**
* **`GET /api/enrollments/preview/{groupCode}`**: (Estudiante) muestra los datos del grupo antes de confirmar la vinculación.
* **`POST /api/enrollments/join/{groupCode}`**: (Estudiante) se vincula al grupo con el código.
* **`GET /api/enrollments/my-enrollments`**: (Estudiante) lista sus prácticas con horas, jornadas y solicitudes pendientes.
* **`GET /api/enrollments/group/{groupId}/students`**: (Docente) lista los estudiantes del grupo con progreso, última jornada y nivel de alerta.

**Jornadas (logs)**
* **`POST /api/logs/enrollment/{enrollmentId}`**: (Estudiante) registra una jornada y calcula las horas efectivas.
* **`GET /api/logs/enrollment/{enrollmentId}`**: lista las jornadas de una vinculación (el estudiante dueño o su docente).
* **`GET /api/logs/enrollment/{enrollmentId}/dashboard`**: (Estudiante) horas registradas frente a la meta.
* **`GET /api/logs/{logId}`**: detalle de una jornada.
* **`PUT /api/logs/{logId}`**: (Estudiante) edita una jornada durante las primeras 24 h o cuando la corrección está habilitada.
* **`PUT /api/logs/{logId}/request-correction`**: (Estudiante) solicita corregir una jornada bloqueada.
* **`PUT /api/logs/{logId}/enable-correction`**: (Docente) habilita la corrección con una observación.
* **`PUT /api/logs/{logId}/reject-correction`**: (Docente) rechaza la solicitud con un comentario.

**Seguimiento de alertas y mensajes**
* **`GET /api/enrollments/{id}/follow-up`**: (Docente) estado de la alerta del estudiante, ritmo necesario, plan e historial de acciones.
* **`POST /api/enrollments/{id}/follow-up/actions`**: (Docente) registra un contacto, un acuerdo o una nota.
* **`PUT /api/enrollments/{id}/follow-up/resolve`**: (Docente) marca la alerta como resuelta.
* **`PUT /api/enrollments/{id}/plan`**: (Docente) define una prórroga individual y/o un compromiso de horas semanales.
* **`GET` y `POST /api/enrollments/{id}/messages`**: conversación entre el estudiante y su docente (solo los dos participantes).
* **`GET /api/enrollments/group/{groupId}/conversations`**: (Docente) bandeja de mensajes del grupo.

**Supervisor del centro de práctica**
* **`GET` y `PUT /api/enrollments/{id}/supervisor`**: datos del supervisor (el estudiante o su docente). El supervisor no puede ser el estudiante ni el docente.
* **`POST /api/enrollments/{id}/supervisor/send`**: (Docente) envía ahora el correo de validación de jornadas.
* **`POST /api/enrollments/{id}/supervisor/link`**: (Docente) genera un enlace para enviarlo por otro medio.

**Evaluación del centro de práctica**
* **`GET /api/groups/{groupId}/evaluation`**: (Docente) modo de evaluación y pautas (publicada y borrador).
* **`PUT /api/groups/{groupId}/evaluation/mode`**: (Docente) una evaluación (al 50 % o al 100 %) o dos (con la misma pauta o con pautas distintas).
* **`PUT /api/groups/{groupId}/evaluation/templates/{slot}`**: (Docente) guarda el borrador de una pauta.
* **`POST /api/groups/{groupId}/evaluation/templates/{slot}/publish`** y **`DELETE .../draft`**: (Docente) publica o descarta el borrador.
* **`GET /api/enrollments/{id}/evaluations`**: evaluaciones del estudiante (el docente las ve todas; el estudiante, solo las publicadas).
* **`POST /api/enrollments/{id}/evaluations/{momento}/send`**, **`/link`** y **`/publish`**: (Docente) envía o reenvía la evaluación, copia el enlace o la publica al estudiante.
* **`GET /api/groups/{groupId}/evaluation/results`** y **`POST .../results/{momento}/publish`**: (Docente) resumen del grupo y publicación de todas las respondidas.

**Rutas públicas del supervisor (`/api/public`, sin cuenta: el acceso lo da el token del enlace)**
* **`GET /api/public/supervisor/{token}`** y **`POST .../logs`**: ver las jornadas y validarlas u observarlas.
* **`GET` y `POST /api/public/evaluation/{token}`**: ver la pauta y enviar la evaluación.

### Document Service (`/api/documents`)
* **`POST /api/documents/group`**: (Docente) publica un documento informativo o una solicitud de entrega.
* **`PUT /api/documents/group/{groupDocumentId}/replace`**: (Docente) reemplaza el archivo publicado y conserva la versión anterior.
* **`GET /api/documents/group/{groupId}`**: documentos vigentes del grupo.
* **`GET /api/documents/group/{groupId}/history`**: todas las versiones de los documentos del grupo.
* **`POST /api/documents/submission`**: (Estudiante) envía una entrega para un documento.
* **`GET /api/documents/submission/{enrollmentId}`**: entregas vigentes de una vinculación.
* **`GET /api/documents/submission/{enrollmentId}/history`**: historial de versiones de las entregas de una vinculación.
* **`GET /api/documents/submission/group/{groupId}/history`**: (Docente) todas las entregas del grupo.
* **`PUT /api/documents/submission/{submissionId}/request-correction`**: (Docente) solicita corregir una entrega.
* **`POST /api/documents/evidence`**: (Estudiante) adjunta una evidencia a una jornada propia.
* **`GET /api/documents/evidence/{logId}`**: evidencias de una jornada.
* **`GET /api/documents/evidence/enrollment/{enrollmentId}`**: evidencias de todas las jornadas de una vinculación.
* **`POST /api/documents/evaluation-templates/parse`**: (Docente) lee una plantilla de evaluación (Excel, Word o PDF con texto, hasta 5 MB) y devuelve un borrador de pauta. El archivo no se guarda.

### Notification Service (`/api/notifications`)
Cada usuario solo puede consultar sus propias notificaciones.
* **`GET /api/notifications/user/{userId}`**: notificaciones generales de todos sus grupos.
* **`GET /api/notifications/user/{userId}/group/{groupId}`**: notificaciones de un grupo.
* **`GET /api/notifications/user/{userId}/unread-count`**: cantidad de no leídas (contador del menú).
* **`GET /api/notifications/user/{userId}/group/{groupId}/unread-count`**: no leídas de un grupo.
* **`PUT /api/notifications/{notificationId}/read`**: marca como leída una sola notificación (al abrirla con «Ver»).
* **`PUT /api/notifications/user/{userId}/mark-read`**: marca todas como leídas.
* **`PUT /api/notifications/user/{userId}/group/{groupId}/mark-read`**: marca como leídas las de un grupo.

### Endpoints internos
Solo se usan entre microservicios mediante Feign y la clave interna: no se exponen para el frontend.
* **Notificaciones:** `POST /api/notifications/send` y `/send-bulk`.
* **Vinculaciones:** `/api/enrollments/group/{id}/student-ids`, `/api/enrollments/{id}/student-id` y `/api/enrollments/{id}/group-id`.
* **Jornadas:** `/api/logs/{id}/enrollment-id` y `/api/logs/enrollment/{id}/ids`.
* **Correo:** `POST /internal/emails` (notification-service, envío por Brevo). El gateway no tiene ruta hacia `/internal/**`.
* **Disponibilidad:** `GET /health` en practice-service y notification-service. Responde `ok` y no expone datos; lo usa cron-job.org.
