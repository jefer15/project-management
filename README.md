# ProjectFlow — Sistema SaaS Multi‑Tenant de Gestión de Proyectos

> Prueba Técnica Full Stack · Software Colombia · 2026

---

# 📖 Introducción

Este proyecto corresponde a la solución desarrollada para la prueba técnica Full Stack propuesta por Software Colombia.

La aplicación implementa un MVP de un sistema SaaS multi‑tenant para gestión de proyectos, donde un mismo usuario puede pertenecer a múltiples Workspaces y tener diferentes niveles de acceso dependiendo del contexto activo.

La solución fue desarrollada utilizando:

- Frontend moderno con Angular 21
- Backend con .NET 9 y ASP.NET Core
- SQL Server 2022
- Entity Framework Core 9
- JWT Authentication
- Docker y Docker Compose

La aplicación cumple el requerimiento solicitado de ejecución completa mediante:

```bash
docker compose up --build
```

sin necesidad de configuraciones manuales adicionales.

---

# 🧱 Arquitectura General

La solución fue construida siguiendo una arquitectura desacoplada tipo Full Stack:

- Frontend SPA independiente
- Backend REST API
- Base de datos SQL Server
- Contenedores Docker separados

El backend utiliza:

- Entity Framework Core Migrations
- Seeder automático de datos
- JWT Bearer Authentication
- Validación de roles por Workspace

El frontend implementa:

- Angular Standalone Components
- Angular Signals
- Interceptors
- Guards
- Angular Material
- Tailwind CSS

---

# ⚙️ Stack Tecnológico

| Capa | Tecnología |
|------|-------------|
| Frontend | Angular 21 · Angular Material 21 · Tailwind CSS 3 |
| Backend | .NET 9 · ASP.NET Core Web API |
| ORM | Entity Framework Core 9 |
| Base de Datos | SQL Server 2022 |
| Autenticación | JWT Bearer |
| Contenedores | Docker · Docker Compose |

---

# 📦 Requisitos Previos

- Docker Desktop v24+
- Git

> Para desarrollo local sin Docker:
> .NET 9 SDK · Node 20+ · Angular CLI 21 · SQL Server 2022

---

# 🚀 Ejecución del Proyecto con Docker

Desde la raíz del proyecto ejecutar:

```bash
docker compose up --build
```

La primera ejecución puede tardar entre 3 y 5 minutos debido a la descarga de la imagen de SQL Server.

---

# 🌐 Servicios Disponibles

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost:4200 |
| Swagger API | http://localhost:5000/swagger |
| SQL Server | localhost,1433 |

---

# 🔐 Usuarios de Prueba

| Email | Password | Rol Workspace Alfa | Rol Workspace Beta |
|-------|-----------|--------------------|--------------------|
| usuario@test.com | Admin1234! | Admin | Reader |
| editor@test.com | Editor1234! | Editor | Reader |
| reader@test.com | Reader1234! | Reader | Admin |

> Todas las contraseñas son sensibles a mayúsculas y minúsculas.

---

# 🏢 Workspaces Precargados

| Workspace | Descripción |
|-----------|--------------|
| Workspace Alfa | Workspace principal con permisos administrativos |
| Workspace Beta | Workspace secundario con acceso limitado |

Cada Workspace contiene proyectos de ejemplo precargados automáticamente.

---

# 🔑 Flujo de Autenticación

La autenticación funciona en dos pasos:

```text
POST /api/auth/login
  → Valida credenciales
  → Retorna usuario + workspaces + tempToken

POST /api/auth/token
  → Recibe el workspace seleccionado
  → Genera token final contextual

GET /api/projects
  → Lista proyectos del workspace activo

POST /api/projects
  → Crea proyectos según permisos del rol
```

---

# 🛡️ Sistema de Roles

| Rol | Crear | Editar | Eliminar | Visualizar |
|-----|:-----:|:------:|:---------:|:-----------:|
| Admin | ✅ | ✅ | ✅ | ✅ |
| Editor | ✅ | ✅ | ❌ | ✅ |
| Reader | ❌ | ❌ | ❌ | ✅ |

---

# 📋 Endpoints Disponibles

| Método | Endpoint | Autenticación | Descripción |
|--------|-----------|----------------|-------------|
| POST | /api/auth/login | No | Inicio de sesión |
| POST | /api/auth/token | Temp Token | Intercambio de contexto |
| GET | /api/projects | JWT | Listar proyectos |
| POST | /api/projects | JWT | Crear proyecto |

---

# 🗂️ Estructura del Proyecto

```text
/
├── docker-compose.yml
├── README.md
├── database/
│   └── init.sql
│
├── ProjectManagementBack/
│   ├── Dockerfile
│   ├── Controllers/
│   ├── Services/
│   ├── Data/
│   ├── Migrations/
│   └── Program.cs
│
└── ProjectManagementFront/
    ├── Dockerfile
    ├── nginx.conf
    └── src/app/
        ├── core/
        └── features/
```

---

# 🗄️ Base de Datos y Migraciones

La base de datos es creada automáticamente mediante Entity Framework Core Migrations al iniciar el backend.

El sistema ejecuta automáticamente:

1. Creación de la base de datos
2. Aplicación de migraciones pendientes
3. Inserción de datos iniciales (Seeder)

El archivo:

```text
database/init.sql
```

se incluye como referencia del esquema solicitado en la prueba técnica.

---

# 🐳 Infraestructura Docker

La solución está completamente dockerizada mediante:

- Dockerfile para Frontend
- Dockerfile para Backend
- docker-compose.yml para orquestación

Servicios incluidos:

- SQL Server
- Backend .NET 9
- Frontend Angular 21

---

# 🛠️ Desarrollo Local (sin Docker)

## 1. SQL Server

```bash
docker run -d \
  --name pm_sqlserver_dev \
  -e "ACCEPT_EULA=Y" \
  -e "MSSQL_SA_PASSWORD=SqlServer!Pass2026" \
  -e "MSSQL_PID=Developer" \
  -p 1433:1433 \
  mcr.microsoft.com/mssql/server:2022-latest
```

---

## 2. Backend

```bash
cd ProjectManagementBack

dotnet restore

dotnet run
```

API:
- http://localhost:5000

Swagger:
- http://localhost:5000/swagger

---

## 3. Frontend

```bash
cd ProjectManagementFront

npm install --legacy-peer-deps

npm start
```

Frontend:
- http://localhost:4200

---

# 📌 Comandos Útiles

```bash
# Ver logs completos
docker compose logs -f

# Logs backend
docker compose logs -f backend

# Logs SQL Server
docker compose logs -f db

# Reinicio completo eliminando volúmenes
docker compose down -v

docker compose up --build
```

---

# 🔌 Conexión SQL Server

```text
Servidor: localhost,1433
Usuario: sa
Password: SqlServer!Pass2026
```

---

# ✅ Consideraciones Técnicas

- Arquitectura desacoplada Full Stack
- Sistema Multi‑Tenant contextual
- Roles dinámicos por Workspace
- JWT contextual
- Dockerización completa
- Migraciones automáticas
- Seeder idempotente
- Angular moderno con Standalone Components y Signals
- Backend .NET 9 con Entity Framework Core 9
