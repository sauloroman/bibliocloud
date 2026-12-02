# BiblioCloud — Sistema de Gestión Bibliotecaria Escolar

Aplicación web *full-stack* para la administración integral de una biblioteca escolar (catálogo de libros, directorio de autores, padrón de alumnos y control de préstamos/devoluciones), conectada en tiempo real a la base de datos **`bibliocloud_db`** en **MongoDB Atlas**.

* **Asignatura:** Optativa I. Base de Datos en la Nube
* **Docente:** Elías Kaleb Arreola Aguilar
* **Estudiante:** Saulo Román Santillán Nava (`240642` · LITI – 7 – C)
* **Institución:** Universidad Tecnológica de Aguascalientes

---

## Tecnologías principales

* **Base de datos en la nube:** MongoDB Atlas (`bibliocloud_db`)
* **Backend:** Node.js, Express 5, TypeScript, Mongoose (`Clean Architecture` + Patrón Repositorio)
* **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, Redux Toolkit, React Hook Form, Axios

---

## Estructura del repositorio

```text
BiblioCloud/
├── backend/       # API REST en Node.js + Express + Mongoose (puerto 3000)
├── frontend/      # Aplicación web en React + Vite + Redux Toolkit (puerto 5173)
└── README.md      # Guía de instalación, ejecución y uso
```

---

## Requisitos previos

* **Node.js** `v20+` (probado en `v22.x`) y **npm**
* Acceso a un clúster de **MongoDB Atlas** con la base `bibliocloud_db` (o una cadena `MONGODB_URI` válida y tu IP autorizada en *Network Access* dentro de Atlas)

---

## 1. Configuración de variables de entorno

### Backend (`backend/.env`)

Crea un archivo `.env` dentro de `backend/` tomando como base [backend/.env.example](backend/.env.example):

```env
PORT=3000
NODE_ENV=development
MONGO_DB_NAME=bibliocloud_db
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/?appName=BiblioCloud
MONGODB_USERNAME=<usuario>
MONGODB_PASSWORD=<password>
```

> **Nota:** `MONGODB_URI` es obligatoria; si falta al iniciar, el servidor detiene el arranque. `PORT` toma `3000` por defecto y `MONGO_DB_NAME` toma `bibliocloud_db`.

### Frontend (`frontend/.env`, opcional)

Si el backend corre en un puerto o URL distinta a `http://localhost:3000/api`, crea `frontend/.env` tomando como base [frontend/.env.example](frontend/.env.example):

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 2. Cómo levantar el Backend

Abre una terminal en la raíz del proyecto:

```bash
cd backend
npm install
npm run dev
```

Si la conexión con **MongoDB Atlas** es correcta, verás en consola:

```text
MongoDB connected to database "bibliocloud_db"
Server running on port 3000
```

### Scripts disponibles en `backend/`

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor en modo desarrollo con recarga automática (`tsx watch`). |
| `npm run typecheck` | Verifica tipos de TypeScript sin generar archivos (`tsc --noEmit`). |
| `npm run build` | Compila el proyecto a JavaScript en `backend/dist/`. |
| `npm start` | Ejecuta el compilado de producción (`node dist/app.js`). |

Puedes comprobar rápidamente que la API responde entrando a: `http://localhost:3000/api/health`.

---

## 3. Cómo levantar el Frontend

En **otra terminal**, desde la raíz del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abre en tu navegador la URL que muestra Vite (por defecto **`http://localhost:5173`**). La ruta raíz redirige automáticamente a `/books`.

### Scripts disponibles en `frontend/`

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el servidor de desarrollo de Vite. |
| `npm run build` | Ejecuta verificación de tipos (`tsc -b`) y genera el bundle en `frontend/dist/`. |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto. |
| `npm run preview` | Previsualiza localmente el build de producción. |

---

## 4. Guía rápida de uso en la aplicación

La barra lateral izquierda permite navegar por los cuatro módulos conectados en vivo con MongoDB Atlas:

1. **Libros (`/books`):**
   * Visualiza el catálogo en tarjetas con autores resueltos, categorías, ubicación física (`aisle`, `shelf`) y existencias (`availableCopies / totalCopies`).
   * Permite buscar por título, filtrar por **"Solo disponibles"**, crear libros (**Nuevo libro**), editar y eliminar.
2. **Autores (`/authors`):**
   * Tabla ordenable con búsqueda por nombre, alta (**Nuevo autor**), edición y eliminación.
3. **Alumnos (`/students`):**
   * Tabla ordenable con búsqueda por nombre o matrícula, filtro por estado (`active` / `suspended`), registro (**Nuevo alumno**), edición y eliminación.
4. **Préstamos (`/loans`):**
   * Tabla ordenable con búsqueda por alumno o matrícula y filtro por estado (`active`, `partial`, `overdue`, `returned`).
   * **Nuevo préstamo:** solo permite seleccionar alumnos activos y libros con copias disponibles (`availableCopies > 0`), descontando automáticamente las existencias en Atlas.
   * **Registrar devolución:** permite devoluciones **parciales o totales** seleccionando qué ejemplares se entregan y su condición física (`good` / `damaged`), recalculando el estado del préstamo e incrementando las copias disponibles.
   * **Marcar vencidos:** sincroniza los préstamos pendientes cuya fecha límite ya fue superada.
   * **Editar / Eliminar:** permite modificar fecha límite, estado o notas, y eliminar préstamos ya cerrados.

### Reglas de integridad implementadas en el servidor

* **Validaciones previas:** los formularios bloquean campos obligatorios faltantes, formatos inválidos (correo, ISBN-13), copias incoherentes o fechas límite anteriores a la fecha de préstamo.
* **Protección referencial al eliminar:** no se permite eliminar un autor con libros asignados (`409 Conflict`), un libro o alumno con préstamos vigentes (`409 Conflict`), ni un préstamo con ejemplares pendientes por devolver (`422`).

---

## 5. Resumen de endpoints de la API (`/api`)

| Recurso | Rutas disponibles |
| :--- | :--- |
| **Salud** | `GET /api/health` |
| **Autores** | `GET /api/authors`, `GET /api/authors/:id`, `POST /api/authors`, `PATCH /api/authors/:id`, `DELETE /api/authors/:id` |
| **Libros** | `GET /api/books`, `GET /api/books/:id`, `POST /api/books`, `PATCH /api/books/:id`, `DELETE /api/books/:id` |
| **Alumnos** | `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PATCH /api/students/:id`, `DELETE /api/students/:id` |
| **Préstamos** | `GET /api/loans`, `GET /api/loans/:id`, `POST /api/loans`, `PATCH /api/loans/:id`, `PATCH /api/loans/:id/return`, `POST /api/loans/mark-overdue`, `DELETE /api/loans/:id` |

Las rutas `GET` de listado aceptan parámetros de consulta dinámica: `filters` (JSON), `columns`, `sort` (`campo:asc` / `campo:desc`), `page` y `limit` (máximo 100).
