# Puente Animal

Puente Animal es una plataforma web para la gestión de adopciones de animales, coordinación de voluntariado y organización de eventos de una protectora de animales.

## ¿Qué es Puente Animal?

La aplicación conecta a personas que desean adoptar con animales que buscan un hogar. Permite a los usuarios explorar el catálogo de animales disponibles, solicitar citas para conocerlos, iniciar procesos de adopción y apuntarse como voluntarios. Los administradores disponen de un panel de gestión completo.

## Estructura del proyecto

El proyecto está organizado como un **monorepo** con arquitectura cliente-servidor desacoplada:

```
puente-animal/
├── backend/    # API REST desarrollada con Laravel 12
├── frontend/   # SPA desarrollada con Angular 21
└── README.md
```

## Tecnologías principales

| Capa | Tecnología |
|---|---|
| Frontend | Angular 21 · PrimeNG · Tailwind CSS |
| Backend | Laravel 12 · PHP 8.2 · MySQL |
| Autenticación | Laravel Sanctum |
| Estilos | Tailwind CSS v3 · PrimeNG Aura |

## Requisitos previos

- Node.js v24+
- npm v11+
- PHP 8.2+
- Composer
- MySQL / MariaDB (recomendado: XAMPP)

## Arrancar el proyecto

### 1. Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# Configura DB_DATABASE, DB_USERNAME y DB_PASSWORD en .env
php artisan migrate:fresh --seed
php artisan serve
```

El backend quedará disponible en `http://localhost:8000`.

### 2. Frontend

```bash
cd frontend
npm install
ng serve
```

La aplicación quedará disponible en `http://localhost:4200`.

## Cuentas de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | admin@puenteanimal.com | password |
| Cliente | client@example.com | password |