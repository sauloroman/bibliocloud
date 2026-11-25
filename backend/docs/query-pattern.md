# Guía del Patrón de Consultas Dinámicas (`QueryOptions`) en BiblioCloud

Este documento describe cómo funciona el patrón genérico de **filtros dinámicos, selección de columnas (`columns`), ordenamiento (`sort`) y paginación (`pagination`)** en el backend de **BiblioCloud**, y cómo consumirlo desde el frontend mediante **Query Params (`GET`)**.

---

## 1. Arquitectura y Flujo Desacoplado

El contrato de consultas vive en la capa de **Dominio** ([query.interface.ts](../src/domain/interfaces/query.interface.ts)), por lo que **ninguna capa (`domain`, `application`, `presentation`) conoce sintaxis de MongoDB** (`$regex`, `$gte`, `$in`, `_id`).

```text
Frontend (GET ?filters=...&columns=...&sort=...&page=...&limit=...)
   │
   ▼
Presentation (Controller + QueryValidator con Allowlist)
   │  Construye QueryOptions<T>
   ▼
Application (Use Case)
   │  Llama a Repository.findMany(options)
   ▼
Domain (BaseRepository / BaseDatasource)
   │
   ▼
Infrastructure (MongoQueryMapper + Datasource)
      Traduce QueryOptions<T> → .find() .select() .sort() .skip() .limit()
```

---

## 2. Cómo se envía en la URL (`GET /api/<recurso>`)

Todas las consultas dinámicas se realizan por **Query Params** en `GET /api/<recurso>`:

| Parámetro | Formato | Ejemplo |
| :--- | :--- | :--- |
| `filters` | JSON serializado | `{"fullName":{"contains":"Martin"}}` |
| `columns` | Campos separados por coma | `fullName,nationality,createdAt` |
| `sort` | `campo:dirección` separados por coma (`asc` \| `desc`) | `fullName:asc,createdAt:desc` |
| `page` | Entero `>= 1` (default `1`) | `1` |
| `limit` | Entero `1..100` (default `20`) | `10` |

Todos los parámetros son **opcionales**. Si se omiten (`GET /api/authors`), devuelve todos los campos con la paginación por defecto.

---

## 3. Operadores de filtro soportados (dentro de `filters`)

Cada campo dentro del JSON de `filters` acepta **un valor directo** (igualdad exacta o coincidencia dentro de un arreglo) o **un objeto con operadores**:

| Operador | Significado | Ejemplo |
| :--- | :--- | :--- |
| *(valor directo)* | Igualdad exacta (o elemento en arreglo) | `{"status":"active"}` |
| `eq` | Igual a | `{"publishedYear":{"eq":2008}}` |
| `ne` | Distinto de | `{"status":{"ne":"returned"}}` |
| `gt` | Mayor que | `{"availableCopies":{"gt":0}}` |
| `gte` | Mayor o igual que | `{"publishedYear":{"gte":2015}}` |
| `lt` | Menor que | `{"dueDate":{"lt":"2026-11-22T00:00:00.000Z"}}` |
| `lte` | Menor o igual que | `{"publishedYear":{"lte":2020}}` |
| `in` | Coincide con cualquiera de la lista | `{"status":{"in":["active","partial","overdue"]}}` |
| `nin` | No coincide con ninguno de la lista | `{"status":{"nin":["returned"]}}` |
| `contains` | Búsqueda parcial de texto (insensible a mayúsculas) | `{"fullName":{"contains":"Santillan"}}` |

> **Nota sobre rangos:** Un mismo campo puede combinar operadores, por ejemplo:
> `{"publishedYear":{"gte":2010,"lte":2020}}`.

### Formato estándar de respuesta (`PaginatedResult<T>`)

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

## 4. Campos disponibles por recurso

Los nombres son siempre los del **Dominio** (se usa `id`, nunca `_id`):

* **Authors (`authors`)**: `id`, `fullName`, `nationality`, `birthDate`, `biography`, `createdAt`
* **Books (`books`)**: `id`, `title`, `code`, `authorIds`, `categories`, `publishedYear`, `totalCopies`, `availableCopies`, `location`, `createdAt`
* **Students (`students`)**: `id`, `enrollmentCode`, `fullName`, `email`, `phone`, `program`, `term`, `status`, `registeredAt`
* **Loans (`loans`)**: `id`, `studentId`, `loanDate`, `dueDate`, `status`, `items`, `notes`

---

## 5. Ejemplos diversos desde el Frontend (`fetch`)

### Caso 1: Búsqueda parcial + proyección de columnas (`authors`)
Buscar autores cuyo nombre contenga `"Martin"` y pedir solo `fullName`, `nationality` y `createdAt`, ordenados ascendente:

```ts
const params = new URLSearchParams({
  filters: JSON.stringify({ fullName: { contains: 'Martin' } }),
  columns: 'fullName,nationality,createdAt',
  sort: 'fullName:asc',
  page: '1',
  limit: '10',
});

const response = await fetch(`http://localhost:3000/api/authors?${params.toString()}`);
const result = await response.json();
```

---

### Caso 2: Libros disponibles por categoría + orden descendente (`books`)
Libros de `"Software Engineering"` con `availableCopies > 0`, del más reciente al más antiguo:

```ts
const params = new URLSearchParams({
  filters: JSON.stringify({
    categories: 'Software Engineering',
    availableCopies: { gt: 0 },
  }),
  columns: 'id,title,code,publishedYear,availableCopies,location',
  sort: 'publishedYear:desc',
  page: '1',
  limit: '12',
});

await fetch(`http://localhost:3000/api/books?${params.toString()}`);
```

---

### Caso 3: Múltiples categorías con operador `in` (`books`)
```ts
const params = new URLSearchParams({
  filters: JSON.stringify({
    categories: { in: ['Databases', 'Distributed Systems'] },
  }),
  columns: 'id,title,categories,availableCopies',
  sort: 'title:asc',
});

await fetch(`http://localhost:3000/api/books?${params.toString()}`);
```

---

### Caso 4: Rango de años (`gte` + `lte`)
```ts
const params = new URLSearchParams({
  filters: JSON.stringify({
    publishedYear: { gte: 2008, lte: 2018 },
  }),
  columns: 'title,publishedYear,totalCopies',
  sort: 'publishedYear:asc',
});

await fetch(`http://localhost:3000/api/books?${params.toString()}`);
```

---

### Caso 5: Búsqueda exacta por matrícula escolar (`students`)
```ts
const params = new URLSearchParams({
  filters: JSON.stringify({ enrollmentCode: '240642' }),
  columns: 'id,enrollmentCode,fullName,program,term,status',
});

await fetch(`http://localhost:3000/api/students?${params.toString()}`);
```

---

### Caso 6: Revisar préstamos pendientes o vencidos de un alumno (`loans`)
```ts
const params = new URLSearchParams({
  filters: JSON.stringify({
    studentId: '673b00000000000000000201',
    status: { in: ['active', 'partial', 'overdue'] },
  }),
  columns: 'id,loanDate,dueDate,status,items,notes',
  sort: 'dueDate:asc',
});

await fetch(`http://localhost:3000/api/loans?${params.toString()}`);
```

---

### Caso 7: Ordenamiento múltiple + paginación (`students`)
Alumnos activos ordenados primero por `program` ascendente y luego por `fullName` ascendente, página 2 de 15 registros:

```ts
const params = new URLSearchParams({
  filters: JSON.stringify({ status: 'active' }),
  columns: 'enrollmentCode,fullName,program,term',
  sort: 'program:asc,fullName:asc',
  page: '2',
  limit: '15',
});

await fetch(`http://localhost:3000/api/students?${params.toString()}`);
```

---

## 6. Reglas de Seguridad y Validación en Backend

1. **Lista blanca de campos (`allowlist`) por entidad:** si el cliente envía un campo en `filters`, `columns` o `sort` que no pertenece a la entidad, se rechaza con `400 Bad Request`.
2. **Solo operadores permitidos:** únicamente se aceptan `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `in`, `nin` y `contains`. Cualquier llave que empiece con `$` se rechaza.
3. **Escape de expresiones regulares:** en `contains`, los caracteres especiales de RegExp se escapan con `RegexAdapter.escapeRegex`.
4. **Límite máximo de paginación:** `limit` está acotado entre `1` y `100`.
5. **Mapeo de `id` ↔ `_id`:** si `columns` no incluye `"id"`, Mongoose excluye `_id` automáticamente (`-_id`).

---

## 7. Helper reutilizable para el Frontend

```ts
export interface QueryPayload<T> {
  filters?: Record<string, unknown>;
  columns?: Array<keyof T>;
  sort?: Array<{ field: keyof T; direction: 'asc' | 'desc' }>;
  page?: number;
  limit?: number;
}

export async function queryResource<T>(
  resource: 'authors' | 'books' | 'students' | 'loans',
  query: QueryPayload<T> = {}
) {
  const params = new URLSearchParams();

  if (query.filters) params.set('filters', JSON.stringify(query.filters));
  if (query.columns?.length) params.set('columns', query.columns.map(String).join(','));
  if (query.sort?.length) {
    params.set('sort', query.sort.map((s) => `${String(s.field)}:${s.direction}`).join(','));
  }
  if (query.page !== undefined) params.set('page', String(query.page));
  if (query.limit !== undefined) params.set('limit', String(query.limit));

  const qs = params.toString();
  const url = `http://localhost:3000/api/${resource}${qs ? `?${qs}` : ''}`;

  const res = await fetch(url);
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error ?? 'Error querying resource');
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
