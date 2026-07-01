# Guía de pruebas — Ecommerce (Frontend + Backend)

## Requisitos previos

| Herramienta | Versión mínima |
|---|---|
| Java | 17 |
| Maven Wrapper (`./mvnw`) | incluido en el backend |
| Node.js | 18 |
| MySQL | 8 (corriendo localmente) |
| Angular CLI | 21 |

---

## 1. Levantar el backend

```bash
# Desde la raíz del proyecto backend
cd /ruta/al/ecommerce-backend

# Asegurate de tener MySQL corriendo y una base de datos creada
# Por defecto el backend espera:
#   url:      jdbc:mysql://localhost:3306/ecommerce
#   user:     root
#   password: (ver application.properties)

./mvnw spring-boot:run
```

Verificá que esté vivo:

```bash
curl http://localhost:8080/api/v1/public/health
# {"status":"ok"}
```

> **Usuario admin automático:** al iniciar, el backend crea `admin@ecommerce.com` / `admin123` si no existe.

---

## 2. Levantar el frontend

```bash
cd /ruta/al/frontend/ecommerce/ecommerce
npm install
npm start
# Disponible en http://localhost:4200
```

---

## 3. Flujo completo desde el navegador

### 3.1 Registrar un usuario comprador

1. Ir a `http://localhost:4200/login`
2. Clic en el tab **Registrarse**
3. Completar:
   - Nombre: `Juan Comprador`
   - Email: `juan@test.com`
   - Contraseña: `comprador123`
4. Clic en **Crear cuenta**
5. Redirige automáticamente a `/productos`

---

### 3.2 Iniciar sesión como admin (para crear productos)

1. Ir a `http://localhost:4200/login`
2. Tab **Iniciar sesión**
3. Credenciales:
   - Email: `admin@ecommerce.com`
   - Contraseña: `admin123`
4. Clic en **Iniciar sesión**

---

### 3.3 Crear productos (solo admin)

1. Estando logueado como admin, ir a `/productos`
2. Al tope de la página verás el panel **"Agregar nuevo producto"** (solo visible para admin)
3. Clic en el panel para expandirlo
4. Completar:
   - Nombre: `Mouse Gamer`
   - Precio: `15000`
   - Stock: `10`
5. Clic en **Guardar**
6. El producto aparece en la grilla inmediatamente

Repetir para crear más productos de prueba:

| Nombre | Precio | Stock |
|---|---|---|
| Mouse Gamer | 15000 | 10 |
| Teclado Mecánico | 35000 | 5 |
| Auriculares BT | 28000 | 3 |

---

### 3.4 Agregar productos al carrito (como comprador)

1. Cerrar sesión del admin (menú de usuario → Cerrar sesión)
2. Iniciar sesión como `juan@test.com` / `comprador123`
3. Ir a `/productos`
4. Clic en **Agregar** en cualquier producto
5. El badge del carrito en la navbar se actualiza automáticamente

---

### 3.5 Ver y gestionar el carrito

1. Clic en el ícono de carrito en la navbar (o ir a `/carrito`)
2. Podés:
   - **Aumentar cantidad**: botón `+`
   - **Reducir cantidad**: botón `−` (si llega a 0, elimina el item)
   - **Eliminar item**: ícono de papelera a la derecha
3. El total se actualiza en tiempo real

---

### 3.6 Hacer el checkout

1. En `/carrito`, clic en **Pagar con Mercado Pago**
2. El backend crea la orden con estado `PENDING_PAYMENT`
3. En modo mock (por defecto): redirige a una URL sandbox simulada
4. La orden queda registrada en `/ordenes`

---

### 3.7 Ver historial de órdenes

1. Menú de usuario (navbar) → **Mis órdenes** (o ir a `/ordenes`)
2. Cada orden muestra: número, fecha, estado y total
3. Expandí la orden para ver el detalle de items
4. Si el estado es **"Pendiente de pago"**, aparece el botón **"Completar pago"**

---

## 4. Pruebas directas con `curl`

Si preferís probar la API sin el frontend, podés hacerlo así:

### Registrar usuario

```bash
curl -s -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan","email":"juan@test.com","password":"comprador123"}' | jq
```

### Login

```bash
TOKEN=$(curl -s -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"juan@test.com","password":"comprador123"}' | jq -r '.token')

echo "Token: $TOKEN"
```

### Login admin

```bash
ADMIN_TOKEN=$(curl -s -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ecommerce.com","password":"admin123"}' | jq -r '.token')
```

### Crear producto (admin)

```bash
curl -s -X POST http://localhost:8080/api/v1/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"name":"Mouse Gamer","price":15000.00,"stock":10}' | jq
```

### Ver productos

```bash
curl -s http://localhost:8080/api/v1/products \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Agregar al carrito

```bash
curl -s -X POST http://localhost:8080/api/v1/cart/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"productId":1,"quantity":2}' | jq
```

### Ver carrito

```bash
curl -s http://localhost:8080/api/v1/cart \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Actualizar cantidad de un item

```bash
# Reemplazá {itemId} por el id del item que devolvió el carrito
curl -s -X PATCH http://localhost:8080/api/v1/cart/items/{itemId} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"quantity":3}' | jq
```

### Eliminar item del carrito

```bash
curl -s -X DELETE http://localhost:8080/api/v1/cart/items/{itemId} \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Hacer checkout

```bash
curl -s -X POST http://localhost:8080/api/v1/checkout \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Ver mis órdenes

```bash
curl -s http://localhost:8080/api/v1/orders \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Ver perfil del usuario autenticado

```bash
curl -s http://localhost:8080/api/v1/users/me \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Simular webhook de Mercado Pago (marcar orden como pagada)

```bash
# Reemplazá {preferenceId} por el preferenceId que devolvió el checkout
curl -s -X POST http://localhost:8080/api/v1/public/webhooks/mercadopago \
  -H "Content-Type: application/json" \
  -d '{"type":"payment","data":{"id":"{preferenceId}"}}' | jq
```

---

## 5. Escenarios de error a probar

| Escenario | Resultado esperado |
|---|---|
| Login con contraseña incorrecta | Mensaje de error en el formulario |
| Registro con email ya existente | Mensaje de error en el formulario |
| Agregar más unidades de las disponibles en stock | Snackbar con error de stock insuficiente |
| Checkout con carrito vacío | Error 400 del backend |
| Acceder a `/productos` sin estar logueado | Redirige a `/login` |
| Crear producto sin ser admin | Error 403 del backend |

---

## 6. Resumen de rutas del frontend

| Ruta | Acceso | Descripción |
|---|---|---|
| `/home` | Público | Página principal |
| `/login` | Público | Login y registro |
| `/contacto` | Público | Info de contacto |
| `/productos` | Autenticado | Catálogo + form admin |
| `/carrito` | Autenticado | Carrito de compras |
| `/ordenes` | Autenticado | Historial de órdenes |
