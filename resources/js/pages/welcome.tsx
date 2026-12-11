import { Head } from '@inertiajs/react';
import { CheckCircle2, Package, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';

import { BackgroundPattern } from '@/components/catalog/background-pattern';
import { CartSheet } from '@/components/storefront/CartSheet';
import { CheckoutDialog } from '@/components/storefront/CheckoutDialog';
import { ProductQuickViewDialog } from '@/components/storefront/ProductQuickViewDialog';
import { StorefrontRenderer } from '@/components/storefront/StorefrontRenderer';
import {
    type Empresa,
    type Producto,
    type StorefrontConfig,
} from '@/components/storefront/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { useCart } from '@/hooks/storefront/useCart';
import { FONT_THEMES, resolveAccentHex } from '@/lib/theme-config';

interface WelcomeProps {
    productos: Producto[];
    empresa: Empresa;
    storefrontConfig?: StorefrontConfig | null;
    isExpired?: boolean;
}

export default function Welcome({
    productos,
    empresa,
    storefrontConfig = null,
    isExpired = false,
}: WelcomeProps) {
    const resolvedStorefrontConfig = storefrontConfig || empresa?.storefront_config;
    const accentHex = resolveAccentHex(empresa?.tema_color, resolvedStorefrontConfig?.design);
    const currentFont = FONT_THEMES[empresa?.tipografia || 'inter'] || FONT_THEMES.inter;
    const backgroundStyle = empresa?.fondo_estilo || 'clean';

    const [userLayout, setUserLayout] = useState<'grid' | 'list'>(
        (empresa?.layout_vista as 'grid' | 'list') || 'grid',
    );
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTallaFilter, setSelectedTallaFilter] = useState('all');
    const [scrolled, setScrolled] = useState(false);

    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isSuccessOpen, setIsSuccessOpen] = useState(false);

    const {
        cart,
        cartTotal,
        cartCount,
        recentlyAddedId,
        quickViewProduct,
        setQuickViewProduct,
        selectedTalla,
        setSelectedTalla,
        selectedColor,
        setSelectedColor,
        quickQuantity,
        setQuickQuantity,
        openQuickView,
        addToCartWithSelection,
        handleQuickAdd,
        removeFromCart,
        updateQuantity,
        clearCart,
    } = useCart(empresa?.slug, productos);

    const quickViewInCartQty = quickViewProduct
        ? cart
              .filter((item) => item.id === quickViewProduct.id)
              .reduce((acc, item) => acc + item.cantidad, 0)
        : 0;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (isExpired) {
        return (
            <BackgroundPattern
                variant={backgroundStyle}
                className={`${currentFont.fontClass} flex min-h-screen items-center justify-center p-6 text-foreground`}
            >
                <Head title={`Catálogo Pausado - ${empresa?.nombre_empresa}`} />
                <div className="max-w-md w-full bg-card/90 backdrop-blur-xl border border-border/80 rounded-3xl p-8 text-center shadow-2xl space-y-5">
                    <div className="h-16 w-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-200 dark:border-amber-800">
                        <Package className="h-8 w-8" />
                    </div>
                    <div className="space-y-2">
                        <Badge
                            variant="outline"
                            className="text-amber-600 border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950 font-bold"
                        >
                            Catálogo Temporalmente Pausado
                        </Badge>
                        <h2 className="text-2xl font-black tracking-tight">{empresa?.nombre_empresa}</h2>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Este catálogo digital ha cumplido su período de prueba o se encuentra pausado por el administrador.
                        </p>
                    </div>

                    {empresa?.celular && (
                        <div className="pt-2">
                            <a
                                href={`https://wa.me/${empresa.celular.replace(/\D/g, '')}?text=Hola,%20vi%20tu%20cat%C3%A1logo%20en%20l%C3%ADnea.`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all"
                            >
                                <Phone className="h-4 w-4" />
                                Contactar al Comercio por WhatsApp
                            </a>
                        </div>
                    )}
                </div>
            </BackgroundPattern>
        );
    }

    return (
        <BackgroundPattern
            variant={backgroundStyle}
            className={`${currentFont.fontClass} text-foreground antialiased selection:bg-primary/20`}
        >
            <Head title={`Catálogo - ${empresa?.nombre_empresa}`} />

            <StorefrontRenderer
                empresa={empresa}
                productos={productos}
                storefrontConfig={resolvedStorefrontConfig}
                accentHex={accentHex}
                layout={userLayout}
                onLayoutChange={setUserLayout}
                scrolled={scrolled}
                cartCount={cartCount}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedTallaFilter={selectedTallaFilter}
                onTallaFilterChange={setSelectedTallaFilter}
                recentlyAddedId={recentlyAddedId}
                onOpenCart={() => setIsCartOpen(true)}
                onOpenQuickView={openQuickView}
                onQuickAdd={handleQuickAdd}
            />

            {cartCount > 0 && !isCartOpen && !isCheckoutOpen && (
                <div className="fixed bottom-4 inset-x-4 z-30 sm:hidden">
                    <button
                        type="button"
                        onClick={() => setIsCartOpen(true)}
                        className="w-full py-3 px-4 rounded-full shadow-xl flex items-center justify-between text-white font-bold text-sm"
                        style={{ backgroundColor: accentHex }}
                    >
                        <div className="flex items-center gap-2">
                            <span className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center text-xs">
                                {cartCount}
                            </span>
                            <span>Ver mi pedido</span>
                        </div>
                        <span>Bs. {cartTotal.toFixed(2)}</span>
                    </button>
                </div>
            )}

            <CartSheet
                open={isCartOpen}
                onOpenChange={setIsCartOpen}
                cart={cart}
                cartTotal={cartTotal}
                accentHex={accentHex}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeFromCart}
                onProceedToCheckout={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                }}
            />

            <ProductQuickViewDialog
                product={quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
                selectedTalla={selectedTalla}
                onSelectTalla={setSelectedTalla}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
                quantity={quickQuantity}
                onQuantityChange={setQuickQuantity}
                inCartQuantity={quickViewInCartQty}
                accentHex={accentHex}
                onAddToCart={addToCartWithSelection}
            />

            <CheckoutDialog
                open={isCheckoutOpen}
                onOpenChange={setIsCheckoutOpen}
                empresa={empresa}
                cart={cart}
                cartTotal={cartTotal}
                accentHex={accentHex}
                onOrderSuccess={() => {
                    clearCart();
                    setIsCheckoutOpen(false);
                    setIsSuccessOpen(true);
                }}
            />

            <Dialog open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
                <DialogContent className="sm:max-w-[400px] text-center p-6 rounded-2xl">
                    <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <DialogTitle className="text-lg font-bold">¡Pedido Enviado con Éxito!</DialogTitle>
                    <DialogDescription className="text-xs mt-1">
                        Hemos registrado tu orden en el sistema. El comercio se pondrá en contacto contigo a la brevedad.
                    </DialogDescription>
                    <DialogFooter className="mt-4 sm:justify-center">
                        <Button
                            type="button"
                            onClick={() => setIsSuccessOpen(false)}
                            className="w-full font-bold text-xs rounded-full text-white"
                            style={{ backgroundColor: accentHex }}
                        >
                            Entendido, seguir viendo
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </BackgroundPattern>
    );
}
