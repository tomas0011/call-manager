# CallManager - Sistema de Gestión de Llamadas para Call Center

## 1. Resumen del Proyecto

Sistema web completo para gestión de llamadas de un call center orientado a productividad operativa diaria. Permite registrar llamadas, gestionar clientes, servicios, ventas (sells/crosssells) y mantener trazabilidad completa del estado de cada llamada.

## 2. Stack Tecnológico

### Backend
- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js 4.x
- **Lenguaje**: TypeScript 5.x (strict mode)
- **Database**: MongoDB con Mongoose 8.x
- **Validación**: Zod 3.x
- **Logging**: Winston 3.x
- **Documentación**: Swagger/OpenAPI 3.x
- **Seguridad**: helmet, cors, express-rate-limit, express-mongo-sanitize
- **Calidad**: ESLint + Prettier

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript 5.x (strict mode)
- **UI**: TailwindCSS 3.x
- **Estado**: TanStack Query v5
- **HTTP**: Axios
- **Formularios**: React Hook Form + Zod
- **UI Components**: Radix UI (headless)
- **Icons**: Lucide React

## 3. Arquitectura

### Backend - Clean Architecture / Layered Architecture

```
src/
├── config/              # Configuración centralizada
│   ├── database.ts      # Conexión MongoDB
│   ├── env.ts           # Variables de entorno
│   └── swagger.ts       # Configuración Swagger
├── middlewares/         # Middlewares Express
│   ├── error-handler.ts
│   ├── logger.ts
│   ├── rate-limiter.ts
│   └── validator.ts
├── modules/             # Módulos por dominio
│   ├── calls/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── dtos/
│   │   └── schemas/
│   ├── clients/
│   ├── services/
│   ├── sells/
│   ├── crosssells/
│   └── call-history/
├── routes/              # Rutas principales
├── utils/               # Utilidades
│   ├── api-error.ts
│   ├── async-handler.ts
│   └── response.ts
├── app.ts               # App Express
└── server.ts           # Entry point
```

### Frontend - Feature-Based Architecture

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   ├── calls/
│   ├── clients/
│   ├── services/
│   ├── dashboard/
│   └── api/
├── components/
│   ├── ui/              # Componentes base
│   ├── calls/           # Componentes de llamadas
│   ├── layout/          # Layout de la app
│   └── forms/           # Formularios reutilizables
├── hooks/               # Custom hooks
├── lib/
│   ├── api.ts           # Cliente Axios
│   └── utils.ts
├── types/               # Tipos TypeScript
└── stores/              # Estado global (opcional)
```

## 4. Modelos de Datos

### Service
```typescript
{
  _id: ObjectId,
  name: string,          // Nombre del servicio
  available: boolean,    // Si está activo para venta
  createdAt: Date,
  updatedAt: Date
}
```

### Client
```typescript
{
  _id: ObjectId,
  name: string,          // Nombre del cliente
  phone?: string,        // Teléfono (opcional)
  email?: string,        // Email (opcional)
  notes?: string,        // Notas adicionales
  createdAt: Date,
  updatedAt: Date
}
```

### ClientType
```typescript
{
  _id: ObjectId,
  name: string,          // Nombre del tipo (ej: "Nuevo", "Recurrente", "VIP")
  createdAt: Date,
  updatedAt: Date
}
```

### Sell
```typescript
{
  _id: ObjectId,
  services: ObjectId[],  // Servicios vendidos
  notes?: string,        // Notas de la venta
  createdAt: Date,
  updatedAt: Date
}
```

### Crosssell
```typescript
{
  _id: ObjectId,
  services: ObjectId[],  // Servicios de cross-sell
  notes?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### Call
```typescript
{
  _id: ObjectId,
  note: string,                  // Nota de la llamada
  isIn: boolean,                 // true = llamada entrante, false = saliente
  clientType: ObjectId,          // Referencia a ClientType
  client: ObjectId,              // Referencia a Client
  state: string,                 // Estado: "pending", "in-progress", "completed", "callback"
  reason: string,                // Motivo de la llamada
  sell?: ObjectId,                // Referencia a Sell (si hay venta)
  crosssell?: ObjectId,           // Referencia a Crosssell (si hay cross-sell)
  nextCallback?: Date,           // Fecha para rellamada
  createdAt: Date,
  updatedAt: Date
}
```

### CallHistory
```typescript
{
  _id: ObjectId,
  call: ObjectId,       // Referencia a la llamada
  timestamp: Date,     // Cuándo ocurrió el cambio
  state: string,       // Nuevo estado
  note?: string,       // Nota del cambio
  createdAt: Date
}
```

## 5. API Endpoints

### Services
- `GET /api/services` - Listar servicios (paginado, filtro available)
- `GET /api/services/:id` - Obtener servicio
- `POST /api/services` - Crear servicio
- `PUT /api/services/:id` - Actualizar servicio
- `PATCH /api/services/:id/toggle` - Toggle disponibilidad

### Clients
- `GET /api/clients` - Listar clientes (paginado, búsqueda por nombre)
- `GET /api/clients/:id` - Obtener cliente
- `POST /api/clients` - Crear cliente
- `PUT /api/clients/:id` - Actualizar cliente
- `DELETE /api/clients/:id` - Eliminar cliente

### ClientTypes
- `GET /api/client-types` - Listar tipos de cliente
- `POST /api/client-types` - Crear tipo
- `PUT /api/client-types/:id` - Actualizar
- `DELETE /api/client-types/:id` - Eliminar

### Sells
- `GET /api/sells` - Listar ventas
- `GET /api/sells/:id` - Obtener venta
- `POST /api/sells` - Crear venta
- `PUT /api/sells/:id` - Actualizar venta

### Crosssells
- `GET /api/crosssells` - Listar cross-sells
- `POST /api/crosssells` - Crear cross-sell
- `PUT /api/crosssells/:id` - Actualizar

### Calls
- `GET /api/calls` - Listar llamadas (paginado, filtros: state, clientType, reason, fecha)
- `GET /api/calls/:id` - Obtener llamada
- `POST /api/calls` - Crear llamada
- `PUT /api/calls/:id` - Actualizar llamada
- `PATCH /api/calls/:id/state` - Cambiar estado (crea historial automático)
- `DELETE /api/calls/:id` - Eliminar llamada

### CallHistory
- `GET /api/calls/:id/history` - Obtener historial de una llamada
- `GET /api/call-history` - Listar historial global

### Sistema
- `GET /api/wake-up` - Endpoint para wake-up de Render
- `GET /api/health` - Health check

## 6. Variables de Entorno

### Backend (.env)
```
NODE_ENV=development
PORT=3001
MONGODB_URI=mongodb+srv://localTest:12345@callmanager.xoeqfli.mongodb.net/
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000

# Rate limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_API_WAKE_UP=http://localhost:3001/api/wake-up
```

## 7. Funcionalidades del Frontend

### Dashboard
- Cards con métricas: Total sells, Total nosells, Pendientes de callback, Llamadas de hoy
- Tabla de últimas 10 llamadas con estado visual
- Gráfico simple de tendencia (últimos 7 días)

### Gestión de Llamadas
- Lista de llamadas con filtros (estado, tipo cliente, fecha, motivo)
- Búsqueda rápida por cliente o nota
- Modal para crear/editar llamada
- Cambio de estado inline con dropdown
- Timeline de historial en detalle de llamada

### Clientes
- CRUD de clientes
- Búsqueda por nombre/teléfono
- Vista de historial de llamadas por cliente

### Servicios
- Lista de servicios con toggle de disponibilidad
- Crear/editar servicios

### UI/UX
- Dark mode por defecto (orientado a uso intensivo)
- Accesos rápidos con keyboard shortcuts
- Feedback visual inmediato (toasts)
- Loading skeletons
- Empty states informativos
- Tablas ordenables y paginadas

## 8. Consideraciones de Deploy

### Render (Backend)
- Build command: `npm run build`
- Start command: `npm start`
- Environment variables configuradas en dashboard de Render

### Vercel (Frontend)
- Framework: Next.js
- Environment variables en Vercel dashboard

### Wake-up
- El frontend llama automáticamente a `/api/wake-up` antes de requests críticos
- Timeout de 10 segundos
- Retry automático con backoff

## 9. Índices MongoDB Recomendados

```javascript
// Calls
{ client: 1 }
{ state: 1 }
{ clientType: 1 }
{ createdAt: -1 }
{ nextCallback: 1 }

// CallHistory
{ call: 1, timestamp: -1 }

// Clients
{ name: "text" }
```

## 10. seed Data Inicial

Incluir datos de ejemplo para testing:
- 3-5 tipos de cliente
- 5-10 servicios
- 5-10 clientes de ejemplo
- 10-20 llamadas con distintos estados

## 11. Criterios de Calidad

- [ ] Código TypeScript strict (no any implícito)
- [ ] Todos los endpoints con validación de input
- [ ] Manejo centralizado de errores con códigos HTTP apropiados
- [ ] Logging estructurado en backend
- [ ] Swagger documentado para todos los endpoints
- [ ] Frontend con estados de loading/error/empty
- [ ] Rutas protegidas del frontend
- [ ] Tests unitarios en servicios críticos (opcional)