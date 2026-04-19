# Sistema Web para Gestión de Casos Legales

## Autor
Paola Valeria Burgos Pomacusi

## Descripción

Aplicación web desarrollada con Vue 3 que permite gestionar clientes y casos legales mediante operaciones CRUD completas, autenticación de usuarios y consumo de API.

---

## Tecnologías utilizadas

* Vue 3
* Vue Router
* Axios
* JSON Server Auth
* CSS

---

## Funcionalidades

### Autenticación

* Registro de usuario
* Inicio de sesión
* Manejo de token JWT
* Protección de rutas

### Clientes

* Crear cliente
* Listar clientes
* Editar cliente
* Eliminar cliente
* Buscador de clientes

### Casos

* Crear caso
* Listar casos
* Editar caso
* Eliminar caso
* Filtrar casos por cliente
* Ver detalle de caso (ruta dinámica)

---

## Variables de entorno

Crear archivo `.env`:

```
VITE_API_URL=http://localhost:3000
```

---

## Ejecución del proyecto

### 1. Instalar dependencias

```
npm install
```

### 2. Ejecutar backend

```
json-server-auth db.json --port 3000 -r routes.json
```

### 3. Ejecutar frontend

```
npm run dev
```


