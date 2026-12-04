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

    return (
        <article
            className={`group rounded-2xl bg-card transition-all duration-200 overflow-hidden ${
                isRecentlyAdded
                    ? 'ring-2 ring-offset-2 ring-sky-400 border border-sky-400'
                    : 'border border-border/70 hover:border-foreground/20 hover:shadow-md'
            } ${isList ? 'flex flex-row items-center p-3 gap-4' : 'flex flex-col'}`}
        >
            {/* Imagen 1:1 fondo neutro estilo Miniso */}
            <div
                onClick={() => onOpenQuickView(producto)}
                className={`relative bg-zinc-100 dark:bg-zinc-900 overflow-hidden cursor-pointer ${
                    isList ? 'w-24 h-24 sm:w-28 sm:h-28 rounded-xl shrink-0' : 'aspect-square w-full'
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
                        className="absolute top-2.5 left-2.5 text-[10px] font-semibold bg-background/90 backdrop-blur-xs py-0.5 px-2 rounded-full border border-border/50"
                    >
                        {producto.stock > 0 ? `${producto.stock} disp.` : 'Agotado'}
                    </Badge>
                )}
            </div>

            {/* Detalles */}
            <div className={`flex flex-col justify-between flex-1 ${isList ? 'min-w-0' : 'p-3.5 space-y-2.5'}`}>
                <div className="space-y-1.5">
                    <h3
                        onClick={() => onOpenQuickView(producto)}
                        className="font-semibold text-xs sm:text-sm text-foreground line-clamp-2 cursor-pointer leading-snug hover:opacity-75 transition-opacity"
                    >
                        {producto.nombre}
                    </h3>

                    {(producto.tallas?.length || producto.colores?.length) && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                            {producto.tallas && producto.tallas.length > 0 && (
                                <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded font-mono">
                                    {producto.tallas.length} tallas
                                </span>
                            )}
                            {producto.colores && producto.colores.length > 0 && (
                                <div className="flex items-center gap-1">
                                    {producto.colores.slice(0, 3).map((c, idx) => (
                                        <span
                                            key={idx}
                                            className="w-2.5 h-2.5 rounded-full border border-black/15"
                                            style={{ backgroundColor: c.hex }}
                                        />
                                    ))}
                                    {producto.colores.length > 3 && (
                                        <span className="text-[10px] text-muted-foreground font-mono">
                                            +{producto.colores.length - 3}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between pt-1">
                    <span className="font-bold text-sm sm:text-base text-foreground">
                        Bs. {Number(producto.precio).toFixed(2)}
                    </span>

                    <Button
                        type="button"
                        size="sm"
                        className="h-8 px-3 rounded-full font-semibold text-xs text-white gap-1 shadow-none hover:opacity-90"
                        style={{ backgroundColor: accentHex }}
                        onClick={() => onQuickAdd(producto)}
                    >
                        <Plus className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Agregar</span>
                    </Button>
                </div>
            </div>
        </article>
    );
}
