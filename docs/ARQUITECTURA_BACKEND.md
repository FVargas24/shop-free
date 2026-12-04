# Guía Estándar de Arquitectura Backend (Laravel)

Esta guía define el estándar de arquitectura limpia y organización de código para el backend en **Laravel 12** de **Shop-Free**, enfocado en proyectos multi-tenant conectados con **Inertia.js v2**.

---

## 1. El Flujo de una Petición (Request Lifecycle)

Cada petición entrante atraviesa capas bien definidas donde cada clase tiene una única responsabilidad:

```mermaid
flowchart TD
    Request["1. Petición HTTP (Cliente)"] --> Route["2. Enrutador (web.php + Tenant)"]
    Route --> FormRequest["3. Form Request (Validación & Autorización)"]
    FormRequest --> Controller["4. Controller Delgado (Orquestación HTTP)"]
    Controller --> Choice{"¿Complejidad de la tarea?"}

    Choice -->|"Operación puntual y única"| Action["5A. Action (Single Responsibility)"]
    Choice -->|"Operaciones agrupadas / Lógica de módulo"| Service["5B. Service Layer (Dominio)"]

    Action --> DB["6. Transacción & Modelos Eloquent (Scoped por Empresa)"]
    Service --> DB

    DB --> Response["7. Respuesta (Inertia::render / Redirect con Flash)"]
```

---

## 2. Estructura de Directorios Recomendada (`app/`)

```text
app/
├── Http/
│   ├── Controllers/
│   │   ├── Admin/             # Panel SaaS global (ej. AdminEmpresasController)
│   │   ├── Tenant/            # Gestión interna de cada tienda (Producto, Pedido, Personalización)
│   │   └── Storefront/        # Tienda pública y checkout del cliente
│   │
│   └── Requests/              # Validaciones aisladas por contexto
│       ├── Admin/
│       ├── Tenant/
│       │   ├── StoreProductoRequest.php
│       │   └── UpdatePersonalizacionRequest.php
│       └── Storefront/
│           └── StorePedidoRequest.php
│
├── Services/                  # Lógica de dominio amplia (catálogo, personalización, estadísticas)
│   ├── ProductoService.php
│   ├── PersonalizacionService.php
│   └── PedidoService.php
│
├── Actions/                   # Operaciones críticas de una sola tarea (Single Action)
│   ├── Pedidos/
│   │   └── CrearPedidoAction.php
│   └── Empresas/
│       └── ExtenderTrialAction.php
│
├── Models/                    # Modelos Eloquent con relaciones, casts y scopes
│   ├── Empresa.php
│   ├── Producto.php
│   ├── Pedido.php
│   ├── PedidoProducto.php
│   └── User.php
│
├── Policies/                  # Reglas de autorización (pertenencia al tenant y roles)
│   ├── ProductoPolicy.php
│   └── PedidoPolicy.php
│
└── Events/ & Listeners/       # Efectos secundarios desacoplados (notificaciones, logs)
```

---

## 3. Roles y Responsabilidades por Capa

### A. Controladores Delgados (_Skinny Controllers_)

- **Propósito:** Recibir la petición HTTP, delegar al `Service`/`Action` y devolver la respuesta Inertia o redirección.
- **Regla:** Un método de controlador debería mantenerse alrededor de **10–20 líneas** como guía de legibilidad (no es una regla rígida si la claridad justifica un poco más).
- **Ejemplo:**

```php
class ProductoController extends Controller
{
    public function __construct(
        protected ProductoService $productoService
    ) {}

    public function store(StoreProductoRequest $request)
    {
        $this->productoService->crearParaEmpresa(
            app('tenant'),
            $request->validated(),
            $request->file('imagen')
        );

        return back()->with('success', 'Producto registrado exitosamente.');
    }
}
```

---

### B. Validaciones en `Form Requests`

- **Evita** validar con `$request->validate([...])` directamente dentro de los métodos del controlador en nuevas funcionalidades.
- Cada formulario o mutación debe tener su clase `FormRequest` dedicada con `authorize()` y `rules()`:

```php
class StoreProductoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->empresa_id === app('tenant')?->id;
    }

    public function rules(): array
    {
        return [
            'nombre' => ['required', 'string', 'max:255'],
            'precio' => ['required', 'numeric', 'min:0'],
            'stock'  => ['nullable', 'integer', 'min:0'],
            'imagen' => ['nullable', 'image', 'max:2048'],
        ];
    }
}
```

---

### C. ¿Cuándo usar un `Service` vs cuándo usar un `Action`?

| Concepto    | ¿Cuándo usarlo?                                                                                                    | Estructura típica                                                        | Ejemplo en Shop-Free                                                        |
| :---------- | :----------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| **Service** | Para agrupar **múltiples operaciones relacionadas** de un mismo módulo o gestionar consultas/archivos.               | Clase con varios métodos públicos (`crear`, `actualizar`, `subirImagen`). | `ProductoService`, `PersonalizacionService`, `PedidoService`.               |
| **Action**  | Para una **acción de negocio atómica, crítica y única** que solo hace una cosa muy bien.                           | Clase con un único método `execute()` o `__invoke()`.                    | `CrearPedidoAction`, `ExtenderTrialAction`, `ToggleEstadoEmpresaAction`.    |

---

### D. Modelos Eloquent Claros (Scopes, Casts y Multi-Tenancy)

- No llenes los controladores o servicios con filtros SQL repetitivos; usa **Query Scopes** y `$casts` (especialmente para columnas JSON como `tallas`, `colores` o `storefront_config`).
- **Seguridad Multi-Tenant:** Toda consulta sobre `Producto` o `Pedido` debe estar siempre acotada al `tenant` (`Empresa`) actual, ya sea mediante el scope del modelo o partiendo de la relación `$empresa->productos()`.

---

## 4. Prácticas Clave de Seguridad y Resiliencia

> [!IMPORTANT]
> **Transacciones de Base de Datos (`DB::transaction`):**
> Siempre que una operación modifique más de una tabla (por ejemplo: crear un `Pedido` + insertar líneas en `PedidoProducto` + descontar `stock` de `Producto`), debe envolverse en `DB::transaction(function () { ... })`. Si un paso falla, la base de datos revierte todo y nunca queda corrupta.

> [!TIP]
> **Promoción de Propiedades en Constructor (PHP 8.2+):**
> Inyecta dependencias directamente en el constructor de forma concisa:
>
> ```php
> public function __construct(
>     protected ProductoService $productoService,
>     protected CrearPedidoAction $crearPedido
> ) {}
> ```

> [!NOTE]
> **Manejo de Respuestas para Inertia.js:**
> Mantén uniformidad en los mensajes flash:
>
> - Éxito: `return back()->with('success', 'Mensaje claro...');`
> - Error: `return back()->with('error', 'Descripción del problema...');`

---

## 5. Lista de Verificación (Checklist) para Nuevas Funcionalidades Backend

Antes de dar por terminado un endpoint o funcionalidad en Laravel:

- [ ] ¿Se verificó el aislamiento multi-tenant (`app('tenant')` / pertenencia a la `Empresa`)?
- [ ] ¿La validación está en su propio `FormRequest` y no en el cuerpo del controlador?
- [ ] ¿La lógica pesada se delegó a un `Service` o a un `Action`?
- [ ] Si la operación toca múltiples tablas, ¿se utilizó `DB::transaction`?
- [ ] ¿Se evitaron consultas N+1 utilizando `with(['relacion'])` (Eager Loading)?
- [ ] ¿Se retornan mensajes flash consistentes (`success` / `error`) para la interfaz?
