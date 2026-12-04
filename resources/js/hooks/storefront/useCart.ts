import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { type CartItem, type ColorVariant, type Producto } from '@/components/storefront/types';

export function useCart(empresaSlug?: string) {
    const cartStorageKey = `shopfree_cart_${empresaSlug || 'global'}`;
    const [cart, setCart] = useState<CartItem[]>([]);
    const [recentlyAddedId, setRecentlyAddedId] = useState<number | null>(null);
    const [quickViewProduct, setQuickViewProduct] = useState<Producto | null>(null);
    const [selectedTalla, setSelectedTalla] = useState<string | undefined>(undefined);
    const [selectedColor, setSelectedColor] = useState<ColorVariant | undefined>(undefined);
    const [quickQuantity, setQuickQuantity] = useState(1);

    useEffect(() => {
        const saved = localStorage.getItem(cartStorageKey);
        if (!saved) return;
        try {
            setCart(JSON.parse(saved));
        } catch {
            setCart([]);
        }
    }, [cartStorageKey]);

    useEffect(() => {
        localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    }, [cart, cartStorageKey]);

    const openQuickView = (producto: Producto) => {
        setQuickViewProduct(producto);
        setSelectedTalla(producto.tallas && producto.tallas.length > 0 ? producto.tallas[0] : undefined);
        setSelectedColor(producto.colores && producto.colores.length > 0 ? producto.colores[0] : undefined);
        setQuickQuantity(1);
    };

    const addToCartWithSelection = (
        producto: Producto,
        talla?: string,
        color?: ColorVariant,
        qty = 1,
    ) => {
        if (producto.stock !== null && producto.stock <= 0) {
            toast.error('Producto sin stock disponible');
            return;
        }

        const cartKey = `${producto.id}_${talla || 'notalla'}_${color?.nombre || 'nocolor'}`;
        const totalInCartForProduct = cart
            .filter((item) => item.id === producto.id)
            .reduce((acc, item) => acc + item.cantidad, 0);

        if (producto.stock !== null && totalInCartForProduct + qty > producto.stock) {
            toast.error(`Solo quedan ${producto.stock} unidades disponibles de ${producto.nombre}.`);
            return;
        }

        setCart((prev) => {
            const existing = prev.find((item) => item.cartKey === cartKey);
            if (existing) {
                return prev.map((item) =>
                    item.cartKey === cartKey ? { ...item, cantidad: item.cantidad + qty } : item,
                );
            }
            return [
                ...prev,
                {
                    ...producto,
                    cartKey,
                    selectedTalla: talla,
                    selectedColor: color,
                    cantidad: qty,
                },
            ];
        });

        setQuickViewProduct(null);
        setRecentlyAddedId(producto.id);
        setTimeout(() => {
            setRecentlyAddedId((prev) => (prev === producto.id ? null : prev));
        }, 1800);

        const variantText = [
            talla ? `Talla: ${talla}` : null,
            color ? `Color: ${color.nombre}` : null,
            qty > 1 ? `x${qty}` : null,
        ]
            .filter(Boolean)
            .join(' • ');

        toast('Producto agregado al carrito', {
            description: `${producto.nombre}${variantText ? ` (${variantText})` : ''} añadido a tu pedido.`,
            duration: 3000,
        });
    };

    const handleQuickAdd = (producto: Producto) => {
        const hasVariants =
            (producto.tallas && producto.tallas.length > 0) ||
            (producto.colores && producto.colores.length > 0);

        if (hasVariants) {
            openQuickView(producto);
        } else {
            addToCartWithSelection(producto, undefined, undefined, 1);
        }
    };

    const removeFromCart = (cartKey: string) => {
        setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
    };

    const updateQuantity = (cartKey: string, delta: number) => {
        setCart((prev) =>
            prev.map((item) =>
                item.cartKey === cartKey
                    ? { ...item, cantidad: Math.max(1, item.cantidad + delta) }
                    : item,
            ),
        );
    };

    const clearCart = () => setCart([]);

    const cartTotal = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const cartCount = cart.reduce((acc, item) => acc + item.cantidad, 0);

    return {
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
    };
}
