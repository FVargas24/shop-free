import { LayoutGrid, List, Package, Phone, Search, X } from 'lucide-react';
import { useMemo } from 'react';

import { ProductCard } from '@/components/storefront/ProductCard';
import { type Empresa, type Producto } from '@/components/storefront/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ProductCatalogSectionProps {
    empresa: Empresa;
    productos: Producto[];
    title?: string;
    subtitle?: string;
    columns?: number;
    showSearch?: boolean;
    showFilters?: boolean;
    layout: 'grid' | 'list';
    onLayoutChange: (layout: 'grid' | 'list') => void;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    selectedTallaFilter: string;
    onTallaFilterChange: (talla: string) => void;
    accentHex: string;
    recentlyAddedId: number | null;
    onOpenQuickView: (producto: Producto) => void;
    onQuickAdd: (producto: Producto) => void;
    isPreview?: boolean;
}

export function ProductCatalogSection({
    empresa,
    productos,
    title,
    subtitle,
    columns = 4,
    showSearch = true,
    showFilters = true,
    layout,
    onLayoutChange,
    searchQuery,
    onSearchChange,
    selectedTallaFilter,
    onTallaFilterChange,
    accentHex,
    recentlyAddedId,
    onOpenQuickView,
    onQuickAdd,
    isPreview = false,
}: ProductCatalogSectionProps) {
    const allAvailableTallas = useMemo(() => {
        const set = new Set<string>();
        productos.forEach((p) => {
            if (Array.isArray(p.tallas)) {
                p.tallas.forEach((t) => set.add(t));
            }
        });
        return Array.from(set);
    }, [productos]);

    const filteredProductos = useMemo(() => {
        return productos.filter((p) => {
            const matchesQuery = p.nombre.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesTalla =
                selectedTallaFilter === 'all' ||
                (Array.isArray(p.tallas) && p.tallas.includes(selectedTallaFilter));
            return matchesQuery && matchesTalla;
        });
    }, [productos, searchQuery, selectedTallaFilter]);

    const gridColsClass =
        columns === 3
            ? 'grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5'
            : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5';

    return (
        <section id="catalog" className="max-w-6xl mx-auto px-4 md:px-6 space-y-5">
            {/* Título de sección estilo Miniso */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                        {title || 'Nuestros Productos'}
                    </h2>
                    {subtitle && (
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{subtitle}</p>
                    )}
                </div>

                {/* Switch Cuadrícula / Lista */}
                <div className="flex items-center border rounded-full p-1 bg-background border-border shrink-0 self-start sm:self-auto">
                    <button
                        type="button"
                        onClick={() => onLayoutChange('grid')}
                        className={`p-1.5 rounded-full transition-colors ${
                            layout === 'grid'
                                ? 'text-white'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        style={layout === 'grid' ? { backgroundColor: accentHex } : undefined}
                        title="Vista en Cuadrícula"
                    >
                        <LayoutGrid className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => onLayoutChange('list')}
                        className={`p-1.5 rounded-full transition-colors ${
                            layout === 'list'
                                ? 'text-white'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                        style={layout === 'list' ? { backgroundColor: accentHex } : undefined}
                        title="Vista en Lista"
                    >
                        <List className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>

            {/* Barra de búsqueda móvil + filtros */}
            {(showSearch || (showFilters && allAvailableTallas.length > 0)) && (
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                    {showSearch && (
                        <div className={`relative flex-1 max-w-md ${isPreview ? '' : 'md:hidden'}`}>
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                placeholder="Buscar producto..."
                                className="pl-8 pr-8 h-9 rounded-full bg-background border-border text-xs"
                                disabled={isPreview}
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => onSearchChange('')}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            )}
                        </div>
                    )}

                    {showFilters && allAvailableTallas.length > 0 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                            <button
                                type="button"
                                onClick={() => onTallaFilterChange('all')}
                                className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors border ${
                                    selectedTallaFilter === 'all'
                                        ? 'bg-foreground text-background border-foreground'
                                        : 'bg-background border-border text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                Todas
                            </button>
                            {allAvailableTallas.map((talla) => (
                                <button
                                    key={talla}
                                    type="button"
                                    onClick={() => onTallaFilterChange(talla)}
                                    className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition-colors border ${
                                        selectedTallaFilter === talla
                                            ? 'bg-foreground text-background border-foreground'
                                            : 'bg-background border-border text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    Talla {talla}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Listado o Empty State */}
            {filteredProductos.length === 0 ? (
                <div className="text-center py-14 px-6 bg-zinc-50 dark:bg-zinc-900/60 border border-border/70 rounded-2xl">
                    <div className="max-w-md mx-auto space-y-3">
                        <div className="h-14 w-14 rounded-2xl bg-background border border-border flex items-center justify-center mx-auto">
                            <Package className="h-7 w-7 text-muted-foreground" />
                        </div>
                        <h3 className="font-bold text-base text-foreground">
                            {searchQuery
                                ? 'Sin resultados para tu búsqueda'
                                : 'Catálogo listo para publicar productos'}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            {searchQuery
                                ? `No encontramos productos que coincidan con "${searchQuery}".`
                                : 'Aún no se han agregado productos a esta tienda.'}
                        </p>
                        {searchQuery ? (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => onSearchChange('')}
                                className="rounded-full text-xs"
                            >
                                Limpiar búsqueda
                            </Button>
                        ) : (
                            empresa.celular && (
                                <a
                                    href={`https://wa.me/${empresa.celular.replace(/\D/g, '')}?text=Hola,%20me%20gustar%C3%ADa%20consultar%20por%20sus%20productos.`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white"
                                >
                                    <Phone className="h-3.5 w-3.5" />
                                    Consultar por WhatsApp
                                </a>
                            )
                        )}
                    </div>
                </div>
            ) : (
                <div
                    className={
                        layout === 'list' ? 'grid grid-cols-1 md:grid-cols-2 gap-3.5' : gridColsClass
                    }
                >
                    {filteredProductos.map((producto) => (
                        <ProductCard
                            key={producto.id}
                            producto={producto}
                            layout={layout}
                            accentHex={accentHex}
                            isRecentlyAdded={recentlyAddedId === producto.id}
                            onOpenQuickView={onOpenQuickView}
                            onQuickAdd={onQuickAdd}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
