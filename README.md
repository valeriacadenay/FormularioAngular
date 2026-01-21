# Proyectos Formulario

Aplicacion Angular (standalone) para gestionar tareas con un formulario reactivo y una lista de busqueda. Usa una API simulada con json-server.

## Funcionalidades

- Listar y buscar tareas.
- Crear tareas con formulario reactivo.
- Validadores personalizados (sincronico y asincronico).
- API simulada con `db.json`.

## Rutas

- `/tareas`: listado + buscador.
- `/tareanueva`: formulario para crear tareas.

## Requisitos

- Node.js + npm.

## Instalacion

```bash
npm install
```

## Ejecutar

Terminal 1 (API simulada):

```bash
npm run api
```

Terminal 2 (Angular):

```bash
npm start
```

Luego abrir `http://localhost:4200/`.

## Scripts utiles

- `npm start`: ejecuta Angular en desarrollo.
- `npm run api`: levanta json-server con `db.json` en el puerto 3000.
- `npm test`: pruebas unitarias.
- `npm run build`: build de produccion.

## Estructura relevante

- `src/app/app.routes.ts`: definicion de rutas.
- `src/app/tarea-api.service.ts`: servicio HTTP.
- `src/app/tarea-tdf/*`: vista de listado y busqueda.
- `src/app/form-tarea/*`: formulario de creacion.
- `src/app/validators/*`: validadores personalizados.
- `db.json`: datos simulados para json-server.
