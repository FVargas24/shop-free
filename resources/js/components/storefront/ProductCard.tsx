import { Package, Plus } from 'lucide-react';

import { type Producto } from '@/components/storefront/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
    producto: Producto;
    layout: 'grid' | 'list';
    accentHex: string;
    isRecentlyAdded?: boolean;
    onOpenQuickView: (producto: Producto) => void;
    onQuickAdd: (producto: Producto) => void;
}

export function ProductCard({
    producto,
    layout,
    accentHex,
    isRecentlyAdded = false,
    onOpenQuickView,
    onQuickAdd,
}: ProductCardProps) {
    const isList = layout === 'list';
    const isOutOfStock = producto.stock !== null && producto.stock <= 0;

    return (
        <article
            className={`group transition-all duration-200 ${
                isRecentlyAdded ? 'ring-2 ring-offset-2 ring-sky-400 rounded-xl' : ''
            } ${
                isList
                    ? 'flex flex-row items-center gap-4 p-3 rounded-xl border border-border/60 bg-card'
                    : 'flex flex-col'
            }`}
        >
            {/* Imagen 1:1 limpia con botón flotante en hover */}
            <div
                onClick={() => onOpenQuickView(producto)}
                className={`relative bg-zinc-100 dark:bg-zinc-900 overflow-hidden cursor-pointer ${
                    isList ? 'w-24 h-24 rounded-lg shrink-0' : 'aspect-square w-full'
                }`}
            >
                {producto.imagen ? (
                    <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="flex items-center justify-center w-full h-full text-muted-foreground/30">
                        <Package className="h-8 w-8" />
                    </div>
                )}

                {producto.stock !== null && (
                    <Badge
                        variant="secondary"
                        className="absolute top-2.5 left-2.5 text-[10px] font-medium bg-white/90 dark:bg-zinc-950/90 text-foreground py-0.5 px-2 rounded-full border-0"
                    >
                        {producto.stock > 0 ? `${producto.stock} disp.` : 'Agotado'}
                    </Badge>
                )}

                {!isList && (
                    <Button
                        type="button"
                        size="sm"
                        disabled={isOutOfStock}
                        className="absolute bottom-3 right-3 h-8 px-3 rounded-full text-white text-xs font-semibold gap-1 shadow-md sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-200 hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed"
                        style={{ backgroundColor: accentHex }}
                        onClick={(e) => {
                            e.stopPropagation();
                            onQuickAdd(producto);
                        }}
                    >
                        {!isOutOfStock && <Plus className="h-3.5 w-3.5" />}
                        <span>{isOutOfStock ? 'Agotado' : 'Agregar'}</span>
                    </Button>
                )}
            </div>

            {/* Info limpia debajo de la imagen */}
            <div className={`flex items-start justify-between gap-2 ${isList ? 'flex-1 min-w-0' : 'pt-3'}`}>
                <div className="min-w-0 space-y-1">
                    <h3
                        onClick={() => onOpenQuickView(producto)}
                        className="font-semibold text-xs sm:text-sm text-foreground line-clamp-1 cursor-pointer hover:opacity-75 transition-opacity"
                    >
                        {producto.nombre}
                    </h3>

                    <div className="flex items-center gap-2.5">
                        <span className="font-bold text-xs sm:text-sm text-foreground tabular-nums">
                            Bs. {Number(producto.precio).toFixed(2)}
                        </span>

                        {producto.colores && producto.colores.length > 0 && (
                            <div className="flex items-center gap-1">
                                {producto.colores.slice(0, 3).map((c, idx) => (
                                    <span
                                        key={idx}
                                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                                        style={{ backgroundColor: c.hex }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {isList && (
                    <Button
                        type="button"
                        size="icon"
                        disabled={isOutOfStock}
                        className="h-8 w-8 rounded-full text-white shrink-0 shadow-none hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed"
                        style={{ backgroundColor: accentHex }}
                        onClick={() => onQuickAdd(producto)}
                        title={isOutOfStock ? 'Producto agotado' : 'Agregar al carrito'}
                    >
                        <Plus className="h-3.5 w-3.5" />
                    </Button>
                )}
            </div>
        </article>
    );
}
