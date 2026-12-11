import { Package, Plus } from 'lucide-react';

import { type Producto, type StorefrontDesign } from '@/components/storefront/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
    producto: Producto;
    layout: 'grid' | 'list' | 'menu';
    accentHex: string;
    cardStyle?: StorefrontDesign['cardStyle'];
    imageAspect?: StorefrontDesign['imageAspect'];
    radiusStyle?: StorefrontDesign['radiusStyle'];
    isRecentlyAdded?: boolean;
    onOpenQuickView: (producto: Producto) => void;
    onQuickAdd: (producto: Producto) => void;
}

const ASPECT_CLASS: Record<NonNullable<StorefrontDesign['imageAspect']>, string> = {
    '1:1': 'aspect-square',
    '4:5': 'aspect-[4/5]',
    '4:3': 'aspect-[4/3]',
};

const RADIUS_CLASS: Record<NonNullable<StorefrontDesign['radiusStyle']>, string> = {
    sharp: 'rounded-none',
    soft: 'rounded-xl',
    pill: 'rounded-2xl',
};

export function ProductCard({
    producto,
    layout,
    accentHex,
    cardStyle = 'clean',
    imageAspect = '1:1',
    radiusStyle = 'soft',
    isRecentlyAdded = false,
    onOpenQuickView,
    onQuickAdd,
}: ProductCardProps) {
    const isList = layout === 'list';
    const isMenu = layout === 'menu';
    const isHorizontal = isList || isMenu;
    const isOutOfStock = producto.stock !== null && producto.stock <= 0;

    const hasDiscount =
        producto.precio_anterior !== null &&
        producto.precio_anterior !== undefined &&
        Number(producto.precio_anterior) > Number(producto.precio);

    const discountPercent = hasDiscount
        ? Math.round(
              ((Number(producto.precio_anterior) - Number(producto.precio)) /
                  Number(producto.precio_anterior)) *
                  100,
          )
        : 0;

    const radiusCls = RADIUS_CLASS[radiusStyle] || RADIUS_CLASS.soft;
    const aspectCls = ASPECT_CLASS[imageAspect] || ASPECT_CLASS['1:1'];

    const cardSurfaceCls =
        cardStyle === 'bordered'
            ? `border border-border bg-card ${radiusCls} ${isHorizontal ? 'p-3' : 'p-2.5'}`
            : cardStyle === 'elevated'
              ? `bg-card shadow-md border border-border/50 ${radiusCls} ${isHorizontal ? 'p-3.5' : 'p-3'}`
              : isHorizontal
                ? `p-3 border border-border/60 bg-card ${radiusCls}`
                : '';

    return (
        <article
            className={`group transition-all duration-200 ${cardSurfaceCls} ${
                isRecentlyAdded ? `ring-2 ring-offset-2 ring-sky-400 ${radiusCls}` : ''
            } ${isHorizontal ? 'flex flex-row items-center gap-3.5 sm:gap-4' : 'flex flex-col'}`}
        >
            <div
                onClick={() => onOpenQuickView(producto)}
                className={`relative bg-muted overflow-hidden cursor-pointer ${radiusCls} ${
                    isMenu
                        ? 'w-24 h-24 sm:w-28 sm:h-28 shrink-0'
                        : isList
                          ? 'w-24 h-24 shrink-0'
                          : `${aspectCls} w-full`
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

                {hasDiscount && discountPercent > 0 && (
                    <span
                        className="absolute top-2 left-2 text-[10px] font-bold text-white px-2 py-0.5 rounded-full shadow-xs"
                        style={{ backgroundColor: accentHex }}
                    >
                        -{discountPercent}%
                    </span>
                )}

                {producto.stock !== null && (
                    <Badge
                        variant="secondary"
                        className={`absolute ${
                            hasDiscount ? 'bottom-2 left-2' : 'top-2.5 left-2.5'
                        } text-[10px] font-medium bg-background/90 text-foreground py-0.5 px-2 rounded-full border-0`}
                    >
                        {producto.stock > 0 ? `${producto.stock} disp.` : 'Agotado'}
                    </Badge>
                )}

                {!isHorizontal && (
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

            <div
                className={`flex items-start justify-between gap-2 ${
                    isHorizontal ? 'flex-1 min-w-0' : 'pt-3 px-0.5'
                }`}
            >
                <div className="min-w-0 space-y-1 flex-1">
                    {producto.categoria && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block truncate">
                            {producto.categoria}
                        </span>
                    )}

                    <h3
                        onClick={() => onOpenQuickView(producto)}
                        className="font-semibold text-xs sm:text-sm text-foreground line-clamp-1 cursor-pointer hover:opacity-75 transition-opacity"
                    >
                        {producto.nombre}
                    </h3>

                    {producto.descripcion && (isHorizontal || cardStyle !== 'clean') && (
                        <p
                            className={`text-[11px] text-muted-foreground leading-snug ${
                                isHorizontal ? 'line-clamp-2' : 'line-clamp-1'
                            }`}
                        >
                            {producto.descripcion}
                        </p>
                    )}

                    <div className="flex items-center flex-wrap gap-2 pt-0.5">
                        <span className="font-bold text-xs sm:text-sm text-foreground tabular-nums">
                            Bs. {Number(producto.precio).toFixed(2)}
                        </span>

                        {hasDiscount && (
                            <span className="text-[11px] text-muted-foreground line-through tabular-nums">
                                Bs. {Number(producto.precio_anterior).toFixed(2)}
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
                            </div>
                        )}
                    </div>
                </div>

                {isHorizontal && (
                    <Button
                        type="button"
                        size={isMenu ? 'sm' : 'icon'}
                        disabled={isOutOfStock}
                        className={`${
                            isMenu ? 'h-8 px-3 text-xs font-semibold gap-1' : 'h-8 w-8'
                        } rounded-full text-white shrink-0 shadow-none hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed`}
                        style={{ backgroundColor: accentHex }}
                        onClick={() => onQuickAdd(producto)}
                        title={isOutOfStock ? 'Producto agotado' : 'Agregar al carrito'}
                    >
                        {!isOutOfStock && <Plus className="h-3.5 w-3.5" />}
                        {isMenu && <span>{isOutOfStock ? 'Agotado' : 'Pedir'}</span>}
                    </Button>
                )}
            </div>
        </article>
    );
}
