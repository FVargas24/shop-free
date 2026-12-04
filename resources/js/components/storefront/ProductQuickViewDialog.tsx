import { Package } from 'lucide-react';

import { type ColorVariant, type Producto } from '@/components/storefront/types';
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
    accentHex,
    onAddToCart,
}: ProductQuickViewDialogProps) {
    return (
        <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[460px] p-0 overflow-hidden rounded-2xl">
                {product && (
                    <div>
                        <div className="aspect-video w-full bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden flex items-center justify-center">
                            {product.imagen ? (
                                <img
                                    src={product.imagen}
                                    alt={product.nombre}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <Package className="h-12 w-12 text-muted-foreground/30" />
                            )}
                        </div>

                        <div className="p-5 space-y-4">
                            <div>
                                <DialogTitle className="text-lg font-bold">{product.nombre}</DialogTitle>
                                <div className="text-xl font-extrabold mt-1" style={{ color: accentHex }}>
                                    Bs. {Number(product.precio).toFixed(2)}
                                </div>
                            </div>

                            {product.tallas && product.tallas.length > 0 && (
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                        Selecciona Talla:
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
                                                style={selectedTalla === t ? { backgroundColor: accentHex } : undefined}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {product.colores && product.colores.length > 0 && (
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                        Selecciona Color: {selectedColor?.nombre}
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

                            <div className="flex items-center justify-between pt-2">
                                <Label className="text-xs font-semibold text-muted-foreground">Cantidad:</Label>
                                <div className="flex items-center border rounded-xl overflow-hidden bg-background">
                                    <button
                                        type="button"
                                        onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                                        className="px-3 py-1 hover:bg-muted font-bold text-sm"
                                    >
                                        -
                                    </button>
                                    <span className="px-3 text-xs font-bold">{quantity}</span>
                                    <button
                                        type="button"
                                        onClick={() => onQuantityChange(quantity + 1)}
                                        className="px-3 py-1 hover:bg-muted font-bold text-sm"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <Button
                                type="button"
                                className="w-full font-bold h-11 text-sm text-white rounded-full mt-2"
                                style={{ backgroundColor: accentHex }}
                                onClick={() => onAddToCart(product, selectedTalla, selectedColor, quantity)}
                            >
                                Agregar al Carrito • Bs. {(product.precio * quantity).toFixed(2)}
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
