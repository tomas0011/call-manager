# CallManager - Sistema de Gestión de Llamadas para Call Center

Sistema completo de seguimiento y gestión de llamadas para call center, construido con arquitectura moderna lista para producción.

## 🚀 Stack Tecnológico

### Backend
- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js 4.x
- **Lenguaje**: TypeScript 5.x (strict mode)
- **Database**: MongoDB con Mongoose 8.x
- **Validación**: Zod 3.x
- **Logging**: Winston 3.x
- **Documentación**: Swagger/OpenAPI 3.x

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript 5.x
- **UI**: TailwindCSS 3.x
- **Estado**: TanStack Query v5
- **HTTP**: Axios
- **Formularios**: React Hook Form + Zod
- **UI Components**: Radix UI (headless)

## 📁 Estructura del Proyecto

```
CallManager/
├── backend/                 # API REST
│   ├── src/
│   │   ├── config/         # Configuración (DB, env, logger, swagger)
│   │   ├── middlewares/     # Express middlewares
│   │   ├── modules/         # Módulos por dominio (Clean Architecture)
│   │   │   ├── services/    # Servicios disponibles
│   │   │   ├── clients/     # Clientes
│   │   │   ├── client-types/ # Tipos de cliente
│   │   │   ├── sells/       # Ventas
│   │   │   ├── crosssells/  # Cross-sells
│   │   │   ├── calls/       # Llamadas
│   │   │   └── call-history/ # Historial
│   │   ├── routes/         # Rutas principales
│   │   ├── utils/          # Utilidades
│   │   ├── app.ts          # App Express
│   │   └── server.ts       # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── Dockerfile
├── frontend/               # Aplicación Next.js
│   ├── src/
│   │   ├── app/           # Páginas (App Router)
│   │   ├── components/    # Componentes React
│   │   ├── hooks/         # Custom hooks
│   │   ├── lib/           # Utils y API client
│   │   └── types/         # Tipos TypeScript
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── .env.example
├── SPEC.md                 # Especificación técnica
└── README.md
```

## 🛠️ Instalación y Configuración

### Prerequisites
- Node.js 20 LTS
- MongoDB (local o Atlas)

### Backend

```bash
cd backend

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Editar .env con tus credenciales
# MONGODB_URI=mongodb+srv://...

# Compilar TypeScript
npm run build

# Iniciar en desarrollo
npm run dev

# O en producción
npm start
```

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local

# Editar .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3001

# Iniciar en desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar producción
npm start
```

## 📡 Endpoints API

### Services
- `GET /api/services` - Listar servicios (paginado)
- `GET /api/services/available` - Servicios disponibles
- `GET /api/services/:id` - Obtener servicio
- `POST /api/services` - Crear servicio
- `PUT /api/services/:id` - Actualizar servicio
- `PATCH /api/services/:id/toggle` - Toggle disponibilidad
- `DELETE /api/services/:id` - Eliminar servicio

### Clients
- `GET /api/clients` - Listar clientes (paginado, búsqueda)
- `GET /api/clients/:id` - Obtener cliente
- `POST /api/clients` - Crear cliente
- `PUT /api/clients/:id` - Actualizar cliente
- `DELETE /api/clients/:id` - Eliminar cliente

### Client Types
- `GET /api/client-types` - Listar tipos
- `POST /api/client-types` - Crear tipo
- `PUT /api/client-types/:id` - Actualizar tipo
- `DELETE /api/client-types/:id` - Eliminar tipo

### Sells
- `GET /api/sells` - Listar ventas
- `GET /api/sells/:id` - Obtener venta
- `POST /api/sells` - Crear venta
- `PUT /api/sells/:id` - Actualizar venta

### Calls
- `GET /api/calls` - Listar llamadas (paginado, filtros)
- `GET /api/calls/dashboard` - Métricas dashboard
- `GET /api/calls/pending-callbacks` - Callbacks pendientes
- `GET /api/calls/:id` - Obtener llamada
- `POST /api/calls` - Crear llamada
- `PUT /api/calls/:id` - Actualizar llamada
- `PATCH /api/calls/:id/state` - Cambiar estado (crea historial)
- `DELETE /api/calls/:id` - Eliminar llamada

### Call History
- `GET /api/calls/:id/history` - Historial de una llamada

### Sistema
- `GET /api/wake-up` - Wake-up para Render
- `GET /api/health` - Health check
- `GET /api-docs` - Documentación Swagger

## 🌐 Deploy

### Backend - Render

1. Crear nuevo Web Service en Render
2. Conectar repositorio Git
3. Configurar:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
4. Agregar environment variables en el dashboard de Render:
   - `NODE_ENV=production`
   - `PORT=3001`
   - `MONGODB_URI=tu_mongodb_uri`
   - `CORS_ORIGIN=https://tu-frontend.vercel.app`

### Frontend - Vercel

1. Importar proyecto en Vercel
2. Framework: Next.js
3. Build command: `next build`
4. Environment variables:
   - `NEXT_PUBLIC_API_URL=https://tu-backend.onrender.com`
   - `NEXT_PUBLIC_API_WAKE_UP=https://tu-backend.onrender.com/api/wake-up`

## 🔐 Wake-Up Mechanism

El sistema implementa un mecanismo de wake-up automático para instancias de Render que se duermen por inactividad:

1. El frontend llama a `/api/wake-up` antes de requests críticos
2. Si el backend responde con 503 (Service Unavailable), se activa el wake-up
3. Timeout de 15 segundos para el wake-up
4. Retry automático con backoff

## 📊 Modelo de Datos

### Service
```json
{ "id", "name", "available", "createdAt", "updatedAt" }
```

### Client
```json
{ "id", "name", "phone", "email", "notes", "createdAt", "updatedAt" }
```

### ClientType
```json
{ "id", "name", "createdAt", "updatedAt" }
```

### Call
```json
{
  "id", "note", "isIn", "clientType", "client",
  "state", "reason", "sell", "crosssell", "nextCallback",
  "createdAt", "updatedAt"
}
```

### CallHistory
```json
{ "id", "call", "timestamp", "state", "note", "createdAt" }
```

## 🔧 Scripts Disponibles

### Backend
- `npm run dev` - Desarrollo con watch
- `npm run build` - Compilar TypeScript
- `npm start` - Iniciar producción
- `npm run seed` - Poblar datos de ejemplo
- `npm run lint` - Linting

### Frontend
- `npm run dev` - Desarrollo
- `npm run build` - Build producción
- `npm start` - Producción
- `npm run lint` - Linting

## 📝 Notas Importantes

1. **Nunca hardcodear secrets** - Usar variables de entorno
2. **Connection String MongoDB**: Configurar en `.env` del backend
3. **CORS**: Configurar origen correcto en variables de entorno
4. **TypeScript Strict**: El proyecto usa strict mode - evitar `any`

## 🤝 Contribuciones

Sistema creado para uso operativo en call center. Para contribuciones, crear issue o PR.

## 📄 Licencia

MIT