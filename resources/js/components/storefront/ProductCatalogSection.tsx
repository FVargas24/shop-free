import { ArrowLeft, ArrowRight, LayoutGrid, List, Package, Phone, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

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
    columns = 3,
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
    const [page, setPage] = useState(0);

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

    const pageSize = columns === 4 ? 8 : 6;
    const totalPages = Math.max(1, Math.ceil(filteredProductos.length / pageSize));
    const currentPage = Math.min(page, totalPages - 1);
    const paginatedProducts = filteredProductos.slice(
        currentPage * pageSize,
        currentPage * pageSize + pageSize,
    );

    const filterOptions = ['all', ...allAvailableTallas];

    const gridColsClass =
        columns === 4
            ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5'
            : 'grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6';

    return (
        <section id="catalog" className="w-full py-12 md:py-16 bg-zinc-50/70 dark:bg-zinc-950/60">
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Columna Izquierda (estilo Imagen 4): Título, filtros verticales y flechas */}
                <aside className="lg:w-56 shrink-0 flex flex-col justify-between space-y-6">
                    <div className="space-y-5">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                                {title || 'Catálogo'}
                            </h2>
                            {subtitle && (
                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        {showSearch && (
                            <div className="relative lg:hidden">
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
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                )}
                            </div>
                        )}

                        {showFilters && (
                            <div className="flex lg:flex-col gap-3 lg:gap-2.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
                                {filterOptions.map((option) => {
                                    const isActive = selectedTallaFilter === option;
                                    return (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => {
                                                onTallaFilterChange(option);
                                                setPage(0);
                                            }}
                                            className={`text-left text-xs sm:text-sm pb-1 transition-colors shrink-0 border-b-2 ${
                                                isActive
                                                    ? 'font-bold text-foreground'
                                                    : 'font-normal text-muted-foreground hover:text-foreground border-transparent'
                                            }`}
                                            style={isActive ? { borderColor: accentHex } : undefined}
                                        >
                                            {option === 'all' ? 'Todos los productos' : `Talla ${option}`}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Controles inferiores: flechas < > y switch Grid/List */}
                    <div className="flex items-center justify-between gap-3 pt-2">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setPage((p) => Math.max(0, p - 1))}
                                disabled={currentPage === 0}
                                className="h-9 w-9 rounded-full border border-border bg-white dark:bg-zinc-900 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-35 transition-opacity"
                                aria-label="Página anterior"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                                disabled={currentPage >= totalPages - 1}
                                className="h-9 w-9 rounded-full border border-border bg-white dark:bg-zinc-900 flex items-center justify-center text-foreground hover:bg-muted disabled:opacity-35 transition-opacity"
                                aria-label="Página siguiente"
                            >
                                <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                        </div>

                        <div className="flex items-center border rounded-full p-0.5 bg-white dark:bg-zinc-900 border-border">
                            <button
                                type="button"
                                onClick={() => onLayoutChange('grid')}
                                className={`p-1.5 rounded-full transition-colors ${
                                    layout === 'grid' ? 'text-white' : 'text-muted-foreground'
                                }`}
                                style={layout === 'grid' ? { backgroundColor: accentHex } : undefined}
                                title="Cuadrícula"
                            >
                                <LayoutGrid className="h-3.5 w-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => onLayoutChange('list')}
                                className={`p-1.5 rounded-full transition-colors ${
                                    layout === 'list' ? 'text-white' : 'text-muted-foreground'
                                }`}
                                style={layout === 'list' ? { backgroundColor: accentHex } : undefined}
                                title="Lista"
                            >
                                <List className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Columna Derecha: Tarjetas limpias */}
                <div className="flex-1 min-w-0">
                    {filteredProductos.length === 0 ? (
                        <div className="text-center py-16 px-6 bg-white dark:bg-zinc-900 border border-border/60 rounded-2xl">
                            <div className="max-w-md mx-auto space-y-3">
                                <Package className="h-9 w-9 text-muted-foreground/40 mx-auto" />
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
                                layout === 'list' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : gridColsClass
                            }
                        >
                            {paginatedProducts.map((producto) => (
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
                </div>
            </div>
        </section>
    );
}
