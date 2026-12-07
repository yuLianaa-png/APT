# Pruebas de la API (Postman)

Colección de pruebas automáticas de la API de PrácticasHub. Todas las peticiones pasan por el API Gateway, igual que el frontend.

| Archivo | Para qué sirve |
| --- | --- |
| `PracticasHub.postman_collection.json` | 29 peticiones con 43 pruebas automáticas |
| `PracticasHub_Local.postman_environment.json` | Ejecutar contra Docker en local (`http://localhost:8080`) |
| `PracticasHub_Render.postman_environment.json` | Ejecutar contra el despliegue en Render |
| `reportes/` | Resultados de cada ejecución, con su fecha |

## Qué se prueba

| Carpeta | Reglas que comprueba |
| --- | --- |
| 01 Autenticación | Registro de docente y estudiante, correo repetido, rol inválido, inicio de sesión y contraseña incorrecta |
| 02 Seguridad del API Gateway | Sin token o con un token falso no se accede a nada (401) |
| 03 Grupos | Solo el docente crea grupos, nombre obligatorio, fecha de término no pasada, código de 8 caracteres |
| 04 Vinculación | Vista previa por código, código inexistente, no vincularse dos veces |
| 05 Jornadas y horas | Cálculo de horas efectivas, una jornada por día, sin fechas futuras, término después del inicio, solo el estudiante registra |
| 06 Seguimiento del docente | El docente ve a sus estudiantes; un estudiante no ve la lista del grupo |
| 07 Notificaciones | El docente recibe avisos; nadie ve notificaciones ajenas |
| 08 Limpieza | Borra el grupo creado por la prueba |

Cada ejecución crea sus propios usuarios (con un correo único) y borra su grupo al final, así que se puede correr las veces que se quiera.

## Cómo ejecutarla

**En Postman:** *Import* → los tres archivos → elegir el entorno (Local o Render) arriba a la derecha → clic derecho en la colección → *Run collection* → *Run*. Al terminar, *Export results* y guardar el archivo en `reportes/`.

**Por consola (Newman):**

```
npx newman run PracticasHub.postman_collection.json -e PracticasHub_Local.postman_environment.json --reporters cli,json --reporter-json-export reportes/reporte-local-AAAA-MM-DD.json
```

En Render, ejecutar primero una vez para despertar los servicios (o esperar 1 a 2 minutos): la primera petición puede responder 429 o tardar mientras arrancan.
