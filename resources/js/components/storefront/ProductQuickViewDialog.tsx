import { Package } from 'lucide-react';

import { type ColorVariant, type Producto } from '@/components/storefront/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

interface ProductQuickViewDialogProps {
    product: Producto | null;
    onClose: () => void;
    selectedTalla?: string;
    onSelectTalla: (talla: string) => void;
    selectedColor?: ColorVariant;
    onSelectColor: (color: ColorVariant) => void;
    quantity: number;
    onQuantityChange: (qty: number) => void;
    inCartQuantity?: number;
    accentHex: string;
    onAddToCart: (product: Producto, talla?: string, color?: ColorVariant, qty?: number) => void;
}

export function ProductQuickViewDialog({
    product,
    onClose,
    selectedTalla,
    onSelectTalla,
    selectedColor,
    onSelectColor,
    quantity,
    onQuantityChange,
    inCartQuantity = 0,
    accentHex,
    onAddToCart,
}: ProductQuickViewDialogProps) {
    const isOutOfStock = product ? product.stock !== null && product.stock <= 0 : false;
    const remainingStock =
        product && product.stock !== null ? Math.max(0, product.stock - inCartQuantity) : null;
    const canIncrease = remainingStock === null || quantity < remainingStock;
    const cannotAdd = isOutOfStock || (remainingStock !== null && remainingStock <= 0);
    const hasDiscount =
        product &&
        product.precio_anterior !== null &&
        product.precio_anterior !== undefined &&
        Number(product.precio_anterior) > Number(product.precio);
    const discountPercent =
        hasDiscount && product
            ? Math.round(
                  ((Number(product.precio_anterior) - Number(product.precio)) /
                      Number(product.precio_anterior)) *
                      100,
              )
            : 0;
    return (
        <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[680px] p-0 overflow-hidden rounded-2xl">
                {product && (
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                        {/* Foto cuadrada a la izquierda */}
                        <div className="aspect-square w-full bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden flex items-center justify-center">
                            {product.imagen ? (
                                <img
                                    src={product.imagen}
                                    alt={product.nombre}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <Package className="h-14 w-14 text-muted-foreground/30" />
                            )}

                            {product.stock !== null && (
                                <Badge
                                    variant="secondary"
                                    className="absolute top-3 left-3 text-[11px] font-medium bg-white/90 dark:bg-zinc-950/90 text-foreground rounded-full border-0"
                                >
                                    {product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}
                                </Badge>
                            )}
                        </div>

                        {/* Detalles y variantes a la derecha */}
                        <div className="p-6 flex flex-col justify-between gap-5">
                            <div className="space-y-4">
                                <div>
                                    {product.categoria && (
                                        <Badge variant="outline" className="mb-1.5 text-[10px] font-semibold">
                                            {product.categoria}
                                        </Badge>
                                    )}
                                    <DialogTitle className="text-lg font-bold leading-snug">
                                        {product.nombre}
                                    </DialogTitle>
                                    <div className="flex items-baseline gap-2.5 mt-1">
                                        <div
                                            className="text-xl font-black tabular-nums"
                                            style={{ color: accentHex }}
                                        >
                                            Bs. {Number(product.precio).toFixed(2)}
                                        </div>
                                        {hasDiscount && (
                                            <>
                                                <span className="text-xs text-muted-foreground line-through tabular-nums">
                                                    Bs. {Number(product.precio_anterior).toFixed(2)}
                                                </span>
                                                {discountPercent > 0 && (
                                                    <span
                                                        className="text-[10px] font-bold text-white px-2 py-0.5 rounded-full"
                                                        style={{ backgroundColor: accentHex }}
                                                    >
                                                        -{discountPercent}%
                                                    </span>
                                                )}
                                            </>
                                        )}
                                    </div>
                                    {product.descripcion && (
                                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                                            {product.descripcion}
                                        </p>
                                    )}
                                </div>

                                {product.tallas && product.tallas.length > 0 && (
                                    <div className="space-y-1.5">
                                        <Label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                            Talla
                                        </Label>
                                        <div className="flex flex-wrap gap-2">
                                            {product.tallas.map((t) => (
                                                <button
                                                    key={t}
                                                    type="button"
                                                    onClick={() => onSelectTalla(t)}
                                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                                                        selectedTalla === t
                                                            ? 'text-white shadow-xs'
                                                            : 'bg-muted hover:bg-muted/80 text-foreground'
                                                    }`}
                                                    style={
                                                        selectedTalla === t
                                                            ? { backgroundColor: accentHex }
                                                            : undefined
                                                    }
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {product.colores && product.colores.length > 0 && (
                                    <div className="space-y-1.5">
                                        <Label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                            Color: {selectedColor?.nombre}
                                        </Label>
                                        <div className="flex flex-wrap gap-2">
                                            {product.colores.map((c) => (
                                                <button
                                                    key={c.nombre}
                                                    type="button"
                                                    onClick={() => onSelectColor(c)}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                                        selectedColor?.nombre === c.nombre
                                                            ? 'ring-2 ring-foreground bg-muted font-bold'
                                                            : 'bg-muted/60 hover:bg-muted text-foreground'
                                                    }`}
                                                >
                                                    <span
                                                        className="w-3 h-3 rounded-full border border-black/10"
                                                        style={{ backgroundColor: c.hex }}
                                                    />
                                                    {c.nombre}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-3 pt-2 border-t border-border/60">
                                <div className="flex items-center justify-between">
                                    <Label className="text-xs font-semibold text-muted-foreground">
                                        Cantidad
                                    </Label>
                                    <div className="flex items-center border rounded-full overflow-hidden bg-background">
                                        <button
                                            type="button"
                                            disabled={quantity <= 1 || cannotAdd}
                                            aria-label="Disminuir cantidad"
                                            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                                            className="px-3 py-1 hover:bg-muted font-bold text-sm disabled:opacity-35 disabled:cursor-not-allowed"
                                        >
                                            -
                                        </button>
                                        <span className="px-3 text-xs font-bold tabular-nums">{quantity}</span>
                                        <button
                                            type="button"
                                            disabled={!canIncrease || cannotAdd}
                                            aria-label="Aumentar cantidad"
                                            onClick={() => onQuantityChange(quantity + 1)}
                                            className="px-3 py-1 hover:bg-muted font-bold text-sm disabled:opacity-35 disabled:cursor-not-allowed"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <Button
                                    type="button"
                                    disabled={cannotAdd}
                                    className="w-full font-bold h-11 text-sm text-white rounded-full disabled:opacity-50"
                                    style={{ backgroundColor: accentHex }}
                                    onClick={() =>
                                        onAddToCart(product, selectedTalla, selectedColor, quantity)
                                    }
                                >
                                    {isOutOfStock
                                        ? 'Agotado'
                                        : remainingStock === 0
                                          ? 'Máximo disponible en tu carrito'
                                          : `Agregar • Bs. ${(product.precio * quantity).toFixed(2)}`}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
