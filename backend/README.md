# Puente Animal — Backend

API REST desarrollada con **Laravel 12** que gestiona toda la lógica de negocio y persistencia de datos de la plataforma Puente Animal.

## Requisitos

- PHP 8.2+
- Composer
- MySQL / MariaDB

## Instalación

```bash
# 1. Instalar dependencias
composer install

# 2. Copiar el archivo de entorno
cp .env.example .env

# 3. Generar la clave de aplicación
php artisan key:generate

# 4. Configurar la base de datos en .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=puente_animal
DB_USERNAME=root
DB_PASSWORD=

# 5. Crear las tablas y poblar con datos de prueba
php artisan migrate:fresh --seed

# 6. Arrancar el servidor de desarrollo
php artisan serve
```

## Variables de entorno relevantes

| Variable | Descripción |
|---|---|
| `APP_URL` | URL base de la aplicación |
| `DB_DATABASE` | Nombre de la base de datos |
| `DB_USERNAME` | Usuario de la base de datos |
| `DB_PASSWORD` | Contraseña de la base de datos |
| `SANCTUM_STATEFUL_DOMAINS` | Dominio del frontend para Sanctum |

## Comandos útiles

```bash
# Recrear la base de datos con datos de prueba
php artisan migrate:fresh --seed

# Ejecutar los tests
php artisan test

# Ver todas las rutas registradas
php artisan route:list
```

## Estructura de la API

Todos los endpoints están prefijados con `/api`.

### Públicos
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/register` | Registro de usuario |
| POST | `/auth/login` | Inicio de sesión |
| GET | `/animals` | Listado de animales |
| GET | `/animals/{id}` | Detalle de un animal |
| GET | `/events` | Listado de eventos |
| POST | `/volunteer-applications` | Solicitud de voluntariado |

### Autenticados (Sanctum)
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/logout` | Cierre de sesión |
| POST | `/appointments` | Solicitar cita |
| POST | `/adoption-requests` | Solicitar adopción |

### Solo administrador
| Método | Ruta | Descripción |
|---|---|---|
| POST/PUT/DELETE | `/animals` | Gestión de animales |
| POST/PUT/DELETE | `/events` | Gestión de eventos |
| GET/PATCH/DELETE | `/appointments` | Gestión de citas |
| GET/PATCH/DELETE | `/adoption-requests` | Gestión de solicitudes |
| GET/DELETE | `/volunteer-applications` | Gestión de voluntariado |