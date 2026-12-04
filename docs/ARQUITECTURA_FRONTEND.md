# Guía Estándar de Arquitectura y Organización Frontend (React + TypeScript)

Esta guía define el estándar de ingeniería para organizar, desacoplar y estructurar el frontend de **Shop-Free** basado en **React 19 + TypeScript + Inertia.js v2 + Tailwind CSS v4 + Shadcn UI**. Su objetivo es garantizar escalabilidad, legibilidad y facilidad de mantenimiento a largo plazo.

---

## 1. Estructura de Directorios Estándar (`resources/js/`)

```text
resources/js/
├── components/
│   ├── ui/                    # Primitivas de diseño atómicas y reutilizables (Shadcn / Radix)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── dialog.tsx
│   ├── shared/                # Componentes reusados por 2 o más dominios diferentes
│   │   ├── ConfirmDialog.tsx
│   │   └── ImagePreviewModal.tsx
│   ├── storefront/            # Bloques y secciones de la tienda pública (ej. estilo Miniso)
│   │   ├── StoreHeader.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductCard.tsx
│   │   └── CartSheet.tsx
│   └── [modulo]/              # Componentes exclusivos de un dominio (ej. personalizar/, productos/)
│       ├── ThemeControls.tsx
│       └── SectionEditor.tsx
│
├── pages/
│   ├── welcome.tsx            # Storefront público (orquesta secciones y carrito)
│   ├── personalizar.tsx       # Editor visual de tienda y vista previa en vivo
│   └── [modulo]/              # Nuevos módulos complejos organizados en carpeta propia
│       ├── index.tsx          # Componente inteligente / controlador de la vista
│       └── types.ts           # Contratos TypeScript exclusivos de este módulo
│
├── hooks/
│   ├── shared/                # Hooks transversales (ej. useDebounce, useMediaQuery)
│   └── [modulo]/              # Hooks con lógica de estado del módulo (ej. useCart, useStorefrontFilters)
│
├── lib/
│   ├── theme-config.ts        # Paletas, tipografías y presets base de plantillas
│   └── utils.ts
│
└── types/                     # Tipos globales de la aplicación
    ├── index.ts               # Tipos de entorno, Auth y SharedData de Inertia
    └── models.ts              # Entidades base compartidas (Empresa, Producto, Pedido)
```

---

## 2. Reglas y Responsabilidades por Capa

### A. Componente Página (`pages/*.tsx` o `pages/[modulo]/index.tsx`)

- **Responsabilidad:** Es el _Director de Orquesta_ de la ruta.
- **Lo que DEBE hacer:**
    - Recibir las propiedades del servidor vía Inertia (`usePage()` / props).
    - Mantener los estados de control de la pantalla (`activeTab`, `previewDevice`, modales abiertos).
    - Coordinar llamadas de navegación o mutación (`router.get`, `router.post`, `useForm`).
    - Distribuir datos hacia los componentes hijos mediante props.
    - Escuchar eventos de los hijos (`onFilterChange`, `onAddToCart`, `onUpdateSection`).
- **Lo que NO DEBE hacer:**
    - Contener cientos de líneas de JSX de tarjetas, tablas, formularios extensos o modales en línea (deben delegarse a sus propios componentes, evitando archivos monolíticos).
    - **Límite de líneas flexible y pragmático:** Las ~150–250 líneas son una referencia orientativa de legibilidad, **no una regla rígida**. Si la página coordina naturalmente varias pestañas o flujos y mantener esa orquestación junta resulta más claro que sobre-fragmentar en partes diminutas, es válido superar las 200 líneas.

### B. Componentes de Dominio (`components/storefront/`, `components/[modulo]/`)

- **Responsabilidad:** Presentar datos y capturar interacción de un flujo específico.
- **Características:**
    - Reciben los datos mediante una interfaz clara de `props`.
    - Emiten eventos hacia arriba usando callbacks con prefijo `on` (ej. `onSelectProducto`, `onSectionChange`).
    - No disparan mutaciones globales directas sin avisar al padre, salvo modales autosuficientes con confirmación.
    - Encapsulan su propia maquetación y estilos visuales (permitiendo variantes limpias entre plantillas sin duplicar lógica de negocio).

### C. Tipado Local vs Global (`types.ts`)

- **`pages/[modulo]/types.ts` (o `types.ts` del dominio):**
    - Contiene las interfaces que dan forma a las `props` de la página y estados locales de la UI (ej. `StorefrontSection`, `CartItem`).
- **`types/` (Globales):**
    - Define modelos que atraviesan varios módulos (`Empresa`, `Producto`, `Pedido`, `SharedData`).

---

## 3. Reglas de Evolución y Refactorización

> [!TIP]
> **Regla de las 3 Ocurrencias (Promoción a Shared):**
> No crees componentes en `components/shared/` por adelantado. Mantén los componentes en su carpeta de módulo (`components/storefront/`, `components/personalizar/`) hasta que un segundo o tercer módulo necesite exactamente la misma pieza. En ese momento, refactoriza y promuévelo a `components/shared/`.

> [!IMPORTANT]
> **Reutilización entre Editor y Storefront:**
> La vista previa dentro de `personalizar.tsx` y la tienda real (`welcome.tsx`) deben compartir exactamente los mismos componentes de `components/storefront/`. Así se garantiza que lo que el dueño configura en vivo sea idéntico a lo que ven sus clientes.

> [!NOTE]
> **Extracción a Custom Hooks:**
> Si una página empieza a acumular lógica pesada de carrito, filtros o edición de bloques, esa lógica debe aislarse en un custom hook (ej. `useCart.ts`, `useStorefrontEditor.ts`). La página debe quedar enfocada en la estructura JSX y la vinculación de eventos.

---

## 4. Lista de Verificación (Checklist) para Nuevos Módulos

Al construir o refactorizar cualquier módulo o plantilla:

- [ ] ¿La página principal delega el renderizado de secciones, tarjetas, tablas y formularios a componentes hijos?
- [ ] ¿Los componentes visuales viven en su carpeta de dominio (`components/storefront/`, `components/[modulo]/`) y no mezclados en la raíz de `components/`?
- [ ] ¿Las props de cada componente hijo tienen tipos explícitos definidos en una interfaz TypeScript?
- [ ] ¿La vista previa del editor y la tienda pública consumen los mismos componentes de renderizado?
- [ ] ¿El código mantiene una longitud razonable y legible sin sobre-fragmentar innecesariamente?
