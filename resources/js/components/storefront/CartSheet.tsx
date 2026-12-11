import { ArrowRight, Package, ShoppingCart, Trash2 } from 'lucide-react';

import { type CartItem } from '@/components/storefront/types';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';

interface CartSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    cart: CartItem[];
    cartTotal: number;
    accentHex: string;
    onUpdateQuantity: (cartKey: string, delta: number) => void;
    onRemoveItem: (cartKey: string) => void;
    onProceedToCheckout: () => void;
}

export function CartSheet({
    open,
    onOpenChange,
    cart,
    cartTotal,
    accentHex,
    onUpdateQuantity,
    onRemoveItem,
    onProceedToCheckout,
}: CartSheetProps) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
                <SheetHeader className="p-5 border-b">
                    <SheetTitle className="flex items-center gap-2 text-base font-bold">
                        <ShoppingCart className="h-5 w-5" style={{ color: accentHex }} />
                        Tu Carrito de Compras
                    </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-5 space-y-3">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center py-12 text-muted-foreground">
                            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-3">
                                <ShoppingCart className="h-8 w-8 opacity-40" />
                            </div>
                            <h4 className="font-semibold text-foreground text-sm">El carrito está vacío</h4>
                            <p className="text-xs mt-1 max-w-[200px]">
                                Explora el catálogo y agrega los productos que te gusten.
                            </p>
                        </div>
                    ) : (
                        cart.map((item) => {
                            const totalProductQtyInCart = cart
                                .filter((i) => i.id === item.id)
                                .reduce((acc, i) => acc + i.cantidad, 0);
                            const isAtStockLimit =
                                item.stock !== null && totalProductQtyInCart >= item.stock;
                            const isAtMinQty = item.cantidad <= 1;

                            return (
                                <div
                                    key={item.cartKey}
                                    className="flex gap-3 p-3 rounded-xl border border-border/70 bg-card"
                                >
                                    <div className="w-16 h-16 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center overflow-hidden shrink-0">
                                        {item.imagen ? (
                                            <img
                                                src={item.imagen}
                                                alt={item.nombre}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <Package className="h-6 w-6 opacity-30" />
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h5 className="font-semibold text-xs text-foreground truncate">
                                            {item.nombre}
                                        </h5>

                                        {(item.selectedTalla || item.selectedColor) && (
                                            <div className="flex items-center gap-2 mt-0.5 text-[11px] text-muted-foreground">
                                                {item.selectedTalla && (
                                                    <span className="bg-muted px-1.5 rounded font-mono font-medium">
                                                        Talla: {item.selectedTalla}
                                                    </span>
                                                )}
                                                {item.selectedColor && (
                                                    <span className="inline-flex items-center gap-1">
                                                        <span
                                                            className="w-2 h-2 rounded-full border border-black/10"
                                                            style={{ backgroundColor: item.selectedColor.hex }}
                                                        />
                                                        {item.selectedColor.nombre}
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <div className="text-xs font-bold mt-1" style={{ color: accentHex }}>
                                            Bs. {(item.precio * item.cantidad).toFixed(2)}
                                        </div>

                                        <div className="flex items-center justify-between gap-2 mt-2">
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center border rounded-lg overflow-hidden bg-background">
                                                    <button
                                                        type="button"
                                                        disabled={isAtMinQty}
                                                        aria-label="Disminuir cantidad"
                                                        onClick={() => onUpdateQuantity(item.cartKey, -1)}
                                                        className="px-2 py-0.5 hover:bg-muted text-xs transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                                                    >
                                                        -
                                                    </button>
                                                    <span className="px-2 text-xs font-semibold tabular-nums">
                                                        {item.cantidad}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        disabled={isAtStockLimit}
                                                        aria-label="Aumentar cantidad"
                                                        title={
                                                            isAtStockLimit
                                                                ? `Stock máximo disponible (${item.stock})`
                                                                : 'Aumentar cantidad'
                                                        }
                                                        onClick={() => onUpdateQuantity(item.cartKey, 1)}
                                                        className="px-2 py-0.5 hover:bg-muted text-xs transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                {isAtStockLimit && (
                                                    <span className="text-[10px] font-medium text-amber-600 dark:text-amber-400">
                                                        Máx. stock ({item.stock})
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                aria-label="Eliminar del carrito"
                                                onClick={() => onRemoveItem(item.cartKey)}
                                                className="text-xs text-muted-foreground hover:text-destructive transition-colors p-1"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {cart.length > 0 && (
                    <SheetFooter className="p-5 border-t bg-card space-y-3">
                        <div className="w-full flex items-center justify-between">
                            <span className="text-sm font-medium text-muted-foreground">Total a Pagar</span>
                            <span className="text-xl font-black text-foreground">
                                Bs. {cartTotal.toFixed(2)}
                            </span>
                        </div>

                        <Button
                            type="button"
                            className="w-full font-bold h-11 text-sm text-white rounded-full gap-2"
                            style={{ backgroundColor: accentHex }}
                            onClick={onProceedToCheckout}
                        >
                            Continuar con el Pedido
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}
