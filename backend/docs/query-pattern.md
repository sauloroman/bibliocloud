# Guía del Patrón de Consultas Dinámicas (`QueryOptions`) en BiblioCloud

Este documento describe cómo funciona el patrón genérico de **filtros dinámicos, selección de columnas (`columns`), ordenamiento (`sort`) y paginación (`pagination`)** en el backend de **BiblioCloud**, y cómo consumirlo desde el frontend.

---

## 1. Arquitectura y Flujo Desacoplado

El contrato de consultas vive en la capa de **Dominio** ([query.interface.ts](../src/domain/interfaces/query.interface.ts)), por lo que **ninguna capa (`domain`, `application`, `presentation`) conoce sintaxis de MongoDB** (`$regex`, `$gte`, `$in`, `_id`).

```text
Frontend (JSON / Query Params)
   │
   ▼
Presentation (Controller + Validación de campos permitidos / Allowlist)
   │  Construye QueryOptions<T>
   ▼
Application (Use Case)
   │  Llama a Repository.findMany(options)
   ▼
Domain (BaseRepository / BaseDatasource)
   │
   ▼
Infrastructure (MongoQueryMapper + BaseMongoDatasource)
      Traduce QueryOptions<T> → .find() .select() .sort() .skip() .limit()
```

Si en el futuro se cambia MongoDB Atlas por PostgreSQL o una API externa, solo cambia el traductor en `infrastructure/`.

---

## 2. Estructura del Contrato (`QueryOptions`)

### 2.1 Objeto de petición

```json
{
  "filters": {
    "campo": "valor_exacto",
    "otroCampo": { "operador": "valor" }
  },
  "columns": ["campo1", "campo2"],
  "sort": [
    { "field": "campo1", "direction": "asc" }
  ],
  "pagination": {
    "page": 1,
    "limit": 10
  }
}
```

Todas las propiedades son **opcionales**. Si se omiten:
* `filters`: devuelve todos los registros.
* `columns`: devuelve todos los campos del recurso.
* `sort`: orden por defecto de la base de datos.
* `pagination`: usa valores por defecto del servidor (por ejemplo `page: 1`, `limit: 20`).

### 2.2 Operadores de filtro soportados

Cada propiedad en `filters` acepta **un valor directo** (equivalente a igualdad exacta o coincidencia de elemento en un arreglo) o **un objeto con operadores**:

| Operador | Significado | Ejemplo | Traducción conceptual |
| :--- | :--- | :--- | :--- |
| *(valor directo)* | Igualdad exacta (o elemento contenido en arreglo) | `{ "status": "active" }` | `status = "active"` |
| `eq` | Igual a | `{ "publishedYear": { "eq": 2008 } }` | `publishedYear = 2008` |
| `ne` | Distinto de | `{ "status": { "ne": "returned" } }` | `status != "returned"` |
| `gt` | Mayor que | `{ "availableCopies": { "gt": 0 } }` | `availableCopies > 0` |
| `gte` | Mayor o igual que | `{ "publishedYear": { "gte": 2015 } }` | `publishedYear >= 2015` |
| `lt` | Menor que | `{ "dueDate": { "lt": "2026-11-22T00:00:00.000Z" } }` | `dueDate < fecha` |
| `lte` | Menor o igual que | `{ "publishedYear": { "lte": 2020 } }` | `publishedYear <= 2020` |
| `in` | Coincide con cualquiera de la lista | `{ "status": { "in": ["active", "partial", "overdue"] } }` | `status IN (...)` |
| `nin` | No coincide con ninguno de la lista | `{ "status": { "nin": ["returned"] } }` | `status NOT IN (...)` |
| `contains` | Búsqueda parcial de texto (insensible a mayúsculas) | `{ "fullName": { "contains": "Santillan" } }` | `LIKE %Santillan%` |

> **Nota sobre rangos:** Un mismo campo puede combinar operadores en un solo objeto, por ejemplo:
> `"publishedYear": { "gte": 2010, "lte": 2020 }`.

### 2.3 Formato estándar de respuesta (`PaginatedResult<T>`)

```json
{
  "data": [
    {
      "fullName": "Robert C. Martin",
      "nationality": "United States",
      "createdAt": "2026-11-21T12:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

---

## 3. Campos disponibles por recurso

Los nombres de campo son siempre los del **Dominio** (se usa `id`, nunca `_id`):

* **Authors (`authors`)**: `id`, `fullName`, `nationality`, `birthDate`, `biography`, `createdAt`
* **Books (`books`)**: `id`, `title`, `code`, `authorIds`, `categories`, `publishedYear`, `totalCopies`, `availableCopies`, `location`, `createdAt`
* **Students (`students`)**: `id`, `enrollmentCode`, `fullName`, `email`, `phone`, `program`, `term`, `status`, `registeredAt`
* **Loans (`loans`)**: `id`, `studentId`, `loanDate`, `dueDate`, `status`, `items`, `notes`

---

## 4. Cómo enviarlo desde el Frontend (2 modalidades)

Se recomienda soportar **ambas** formas en los controladores de `presentation/`:

1. **`POST /api/<recurso>/search`** *(Recomendado para filtros complejos)*:
   Envía el objeto `QueryOptions` limpio en el `body` JSON. Evita problemas de longitud de URL o codificación de llaves.
2. **`GET /api/<recurso>`** *(Útil para tablas con estado en la URL o filtros rápidos)*:
   Envía parámetros en la query string:
   * `filters`: JSON serializado (URL-encoded)
   * `columns`: lista separada por comas (`fullName,nationality,createdAt`)
   * `sort`: lista `campo:dirección` separada por comas (`fullName:asc,createdAt:desc`)
   * `page` y `limit`: números enteros

---

## 5. Ejemplos diversos desde el Frontend

### Caso 1: Búsqueda parcial por texto + selección de columnas (estilo GraphQL)
**Escenario:** El usuario escribe `"Martin"` en un buscador de autores y la tabla solo necesita mostrar nombre, nacionalidad y fecha de alta.

```ts
const response = await fetch('http://localhost:3000/api/authors/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      fullName: { contains: 'Martin' }
    },
    columns: ['fullName', 'nationality', 'createdAt'],
    sort: [{ field: 'fullName', direction: 'asc' }],
    pagination: { page: 1, limit: 10 }
  })
});

const result = await response.json();
```

**Respuesta esperada:**
```json
{
  "data": [
    {
      "fullName": "Martin Kleppmann",
      "nationality": "Germany",
      "createdAt": "2026-11-21T12:00:00.000Z"
    },
    {
      "fullName": "Robert C. Martin",
      "nationality": "United States",
      "createdAt": "2026-11-21T12:00:00.000Z"
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

---

### Caso 2: Libros disponibles filtrados por categoría (campo arreglo) + orden descendente
**Escenario:** Mostrar en catálogo únicamente libros de `"Software Engineering"` que tengan al menos 1 copia disponible, del más reciente al más antiguo.

```ts
await fetch('http://localhost:3000/api/books/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      categories: 'Software Engineering',
      availableCopies: { gt: 0 }
    },
    columns: ['id', 'title', 'code', 'publishedYear', 'availableCopies', 'location'],
    sort: [{ field: 'publishedYear', direction: 'desc' }],
    pagination: { page: 1, limit: 12 }
  })
});
```

---

### Caso 3: Filtrar por múltiples valores con `in` (varias materias o varios autores)
**Escenario:** Buscar material académico que pertenezca a `"Databases"` **o** `"Distributed Systems"`.

```ts
await fetch('http://localhost:3000/api/books/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      categories: { in: ['Databases', 'Distributed Systems'] }
    },
    columns: ['id', 'title', 'categories', 'availableCopies'],
    sort: [{ field: 'title', direction: 'asc' }]
  })
});
```

---

### Caso 4: Rango numérico o de fechas (`gte` + `lte`)
**Escenario:** Listar libros publicados entre `2008` y `2018` inclusive.

```ts
await fetch('http://localhost:3000/api/books/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      publishedYear: { gte: 2008, lte: 2018 }
    },
    columns: ['title', 'publishedYear', 'totalCopies'],
    sort: [{ field: 'publishedYear', direction: 'asc' }]
  })
});
```

---

### Caso 5: Búsqueda exacta por matrícula escolar (`Students`)
**Escenario:** El bibliotecario escanea o teclea la matrícula `"240642"` para ver si el alumno puede pedir libros.

```ts
await fetch('http://localhost:3000/api/students/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      enrollmentCode: '240642'
    },
    columns: ['id', 'enrollmentCode', 'fullName', 'program', 'term', 'status']
  })
});
```

---

### Caso 6: Revisar préstamos pendientes o vencidos de un alumno (`Loans`)
**Escenario:** Un estudiante solicita constancia de no adeudo. El frontend consulta todos los préstamos de ese alumno cuyo estado **no** sea `"returned"`, ordenados por fecha límite más próxima.

```ts
await fetch('http://localhost:3000/api/loans/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      studentId: '673b00000000000000000201',
      status: { in: ['active', 'partial', 'overdue'] }
    },
    columns: ['id', 'loanDate', 'dueDate', 'status', 'items', 'notes'],
    sort: [{ field: 'dueDate', direction: 'asc' }]
  })
});
```

**Alternativa con `ne` y fecha vencida:** detectar préstamos sin devolver cuya `dueDate` ya pasó:

```json
{
  "filters": {
    "status": { "ne": "returned" },
    "dueDate": { "lt": "2026-11-22T00:00:00.000Z" }
  },
  "columns": ["id", "studentId", "dueDate", "status"],
  "sort": [{ "field": "dueDate", "direction": "asc" }]
}
```

---

### Caso 7: Ordenamiento múltiple + paginación (`Students`)
**Escenario:** Listado administrativo de alumnos activos, ordenados primero por carrera (`program` ascendente) y luego alfabéticamente por nombre (`fullName` ascendente), mostrando la página 2 de 15 registros.

```ts
await fetch('http://localhost:3000/api/students/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    filters: {
      status: 'active'
    },
    columns: ['enrollmentCode', 'fullName', 'program', 'term'],
    sort: [
      { field: 'program', direction: 'asc' },
      { field: 'fullName', direction: 'asc' }
    ],
    pagination: { page: 2, limit: 15 }
  })
});
```

---

### Caso 8: Uso mediante `GET` con Query Params (REST clásico)
**Escenario:** Tabla paginada que sincroniza sus filtros con la URL del navegador.

```ts
const params = new URLSearchParams({
  filters: JSON.stringify({
    nationality: 'United States',
    fullName: { contains: 'Robert' }
  }),
  columns: 'fullName,nationality,createdAt',
  sort: 'fullName:asc',
  page: '1',
  limit: '10'
});

const response = await fetch(`http://localhost:3000/api/authors?${params.toString()}`);
```

URL resultante:
```text
GET /api/authors?filters=%7B%22nationality%22%3A%22United+States%22%2C%22fullName%22%3A%7B%22contains%22%3A%22Robert%22%7D%7D&columns=fullName%2Cnationality%2CcreatedAt&sort=fullName%3Aasc&page=1&limit=10
```

---

## 6. Reglas de Seguridad y Validación en Backend

Para evitar inyección NoSQL o exposición indebida al recibir consultas dinámicas desde internet, el backend aplicará estas reglas antes de ejecutar la consulta:

1. **Lista blanca de campos (`allowlist`) por entidad:** si el cliente envía un campo en `filters`, `columns` o `sort` que no pertenece a la entidad, se rechaza con error `400 Bad Request`.
2. **Solo operadores permitidos:** únicamente se aceptan `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin` y `contains`. Cualquier llave que empiece con `$` (como `$where` o `$expr`) se rechaza.
3. **Escape de expresiones regulares:** en `contains`, los caracteres especiales de RegExp (`. * + ? ^ $ { } ( ) | [ ] \`) se escapan antes de enviarse a MongoDB para evitar ataques ReDoS.
4. **Límite máximo de paginación:** `limit` se acota (por ejemplo mínimo `1`, máximo `100`) para evitar consultas masivas que saturen la base de datos.
5. **Mapeo de `id` ↔ `_id`:**
   * Si el cliente filtra o ordena por `id`, la capa de infraestructura lo traduce internamente a `_id`.
   * Si el cliente pide `columns` **sin** incluir `"id"`, Mongoose recibe `-_id` en el `.select()` para no devolver campos no solicitados.

---

## 7. Cliente reutilizable sugerido para el Frontend

Con un helper genérico en tu frontend puedes consumir cualquier entidad con autocompletado y tipado:

```ts
export interface QueryPayload<T> {
  filters?: Record<string, unknown>;
  columns?: Array<keyof T>;
  sort?: Array<{ field: keyof T; direction: 'asc' | 'desc' }>;
  pagination?: { page?: number; limit?: number };
}

export async function queryResource<T>(
  resource: 'authors' | 'books' | 'students' | 'loans',
  query: QueryPayload<T> = {}
) {
  const res = await fetch(`http://localhost:3000/api/${resource}/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message ?? 'Error querying resource');
  }

  return res.json() as Promise<{
    data: Partial<T>[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }>;
}
```
