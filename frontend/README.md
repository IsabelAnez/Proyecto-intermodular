# Puente Animal — Frontend

Aplicación de página única (SPA) desarrollada con **Angular 21** en arquitectura de componentes standalone. Consume la API REST del backend de Puente Animal.

## Requisitos

- Node.js v24+
- npm v11+
- Angular CLI v21

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar el servidor de desarrollo
ng serve
```

La aplicación quedará disponible en `http://localhost:4200`.

> El backend debe estar corriendo en `http://localhost:8000` antes de arrancar el frontend.

## Configuración

La URL base de la API se configura en:

```
src/app/core/api.config.ts
```

## Estructura de carpetas

```
src/app/
├── components/        # Componentes reutilizables (Navbar, Footer, Breadcrumb, AnimalCard)
├── core/
│   ├── api-types/     # Interfaces que representan la respuesta cruda del backend
│   ├── guards/        # Guards de rutas (auth, admin)
│   ├── mappers/       # Traducción entre modelos frontend y API (camelCase ↔ snake_case)
│   └── auth.interceptor.ts  # Añade el token Sanctum a cada petición HTTP
├── models/            # Interfaces TypeScript del dominio frontend
├── pages/             # Componentes de página asociados a rutas
└── services/          # Servicios de comunicación con la API
```

## Páginas disponibles

| Ruta | Acceso | Descripción |
|---|---|---|
| `/` | Público | Landing page |
| `/animals` | Público | Catálogo de animales con filtros |
| `/animals/:id` | Público | Detalle de un animal |
| `/events` | Público | Próximos eventos |
| `/volunteer` | Público | Formulario de voluntariado |
| `/collaborate` | Público | Información sobre donaciones |
| `/login` | Invitado | Inicio de sesión |
| `/register` | Invitado | Registro |
| `/adoption` | Autenticado | Formulario de adopción |
| `/admin` | Administrador | Panel de administración |

## Decisiones técnicas

- **Angular Signals** para el estado local y síncrono. RxJS exclusivamente para llamadas HTTP.
- **`.toSignal()` no se usa** en ningún punto del proyecto.
- **Mapper pattern** centralizado en `core/mappers/mapper.ts` para aislar los modelos frontend de la estructura del backend.
- **Standalone components** — no se usan NgModules.
- **Locale español** configurado globalmente via `LOCALE_ID: 'es'` en `app.config.ts`.
- Los valores de enums (`species`, `gender`, `size`) se almacenan en inglés en la base de datos y se traducen al español en la capa de presentación mediante métodos dedicados (`speciesLabel()`, `genderLabel()`, `sizeLabel()`).
- La edad de los animales se calcula dinámicamente a partir de `birth_date` usando `date-fns`.