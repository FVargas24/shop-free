# GEMINI.md - Directrices del Proyecto "Shop-Free"

Este archivo es la guía de referencia obligatoria para los asistentes de IA y desarrolladores antes de inspeccionar, diseñar, construir o refactorizar código en este repositorio.

---

## 1. Visión y Stack Tecnológico

- **Proyecto:** **Shop-Free** - Plataforma SaaS multi-tenant para crear y administrar **tiendas y catálogos online personalizables** (estilo Shopify), con foco en diseño minimalista, limpio y orientado a conversión.
- **Stack Principal:**
    - **Backend:** PHP 8.2+ / Laravel 12 / Inertia.js v2 / Ziggy.
    - **Frontend:** React 19 + TypeScript + Inertia.js v2 + Tailwind CSS v4 + Shadcn UI (Radix) + Lucide React + Sonner.

---

## 2. Reglas de Negocio y Dominio

1. **Arquitectura Multi-Tenant por `{empresa}` (Slug):**
    - Cada tienda opera bajo su propio prefijo de ruta (`/{empresa}`) resuelto mediante `app('tenant')`.
    - Todo producto (`Producto`), pedido (`Pedido`) y configuración visual pertenece estrictamente a una `Empresa`. Nunca debe mezclarse ni exponerse información entre tenants.
2. **Vigencia y Estado de la Tienda:**
    - Cada `Empresa` tiene `activo` y `fecha_expiracion` (con período de prueba inicial de 1 mes al crearse).
    - Si la tienda está inactiva o expirada, el storefront público debe mostrar el estado de catálogo pausado sin permitir nuevos pedidos.
    - La administración global de empresas, activación y extensión de pruebas corresponde al módulo `/admin/empresas`.
3. **Storefront Personalizable y Plantillas:**
    - La tienda pública debe partir de una base visual minimalista y limpia (estilo *Miniso* / *Shopify*), donde el producto es el protagonista.
    - El dueño personaliza su tienda desde `/{empresa}/personalizar` (colores, tipografía, fondo, logo, banner, layout y configuración de secciones) con vista previa en vivo (Desktop/Mobile).
4. **Catálogo y Flujo de Pedidos:**
    - Los productos soportan variantes (`tallas`, `colores`), `stock` e `imagen`.
    - Los clientes arman su carrito en el storefront y confirman el pedido (`POST /{empresa}/pedidos`), registrándolo en la base de datos y facilitando el contacto/cierre con la tienda (ej. WhatsApp).

---

## 3. Documentación Obligatoria de Referencia

Antes de crear o modificar modelos, controladores, rutas o vistas, **debes consultar**:

| Documento                 | Ubicación                       | Qué contiene                                                                            |
| :------------------------ | :------------------------------ | :-------------------------------------------------------------------------------------- |
| **Arquitectura Frontend** | `docs/ARQUITECTURA_FRONTEND.md` | Estándar de páginas inteligentes, componentes de dominio, types locales y hooks.        |
| **Arquitectura Backend**  | `docs/ARQUITECTURA_BACKEND.md`  | Estándar de controladores delgados, FormRequests, Services, Actions y transacciones DB. |

---

## 4. Estándares de Código y Buenas Prácticas

### Principio General: Código Autodocumentado

- Legibilidad por encima de comentarios: Usar nombres descriptivos en clases, métodos, hooks, variables y props para que el flujo se entienda leyendo el código. Reservar los comentarios solo para explicar el porqué de una decisión no obvia, nunca el qué.
- Orquestación clara: Evitar métodos o handlers monolíticos con bloques numerados (`// 1.`, `// 2.`). Un método público principal (ej. `execute()` o un handler de UI) debe leerse como un resumen de alto nivel, delegando cada sub-paso complejo a métodos privados o helpers/hooks bien nombrados.
- Pragmatismo: Dividir solo cuando aporte claridad real; no sobre-fragmentar en micro-funciones o micro-archivos innecesarios.

### Principio KISS y Código Legible

- Prioriza siempre la solución más simple, directa y fácil de leer por encima de código "ingenioso" o rebuscado.
- Prefiere funciones y métodos cortos, con una sola responsabilidad y poca anidación (usa _early returns_ cuando ayude).
- Pasa a cada función solo los datos que realmente necesita, con nombres claros y descriptivos.
- Evita expresiones complejas o transformaciones anidadas dentro de llamadas a otros métodos; sepáralas en pasos claros con variables bien nombradas.
- No agregues abstracciones, capas ni condicionales especulativos para casos que no existen en el proyecto.
