import { Package, Search, ShoppingCart, X } from 'lucide-react';
import { useState } from 'react';

import AppearanceToggleDropdown from '@/components/appearance-dropdown';
import { type Empresa, type StorefrontSectionType } from '@/components/storefront/types';
import { Input } from '@/components/ui/input';

interface StoreHeaderProps {
    empresa: Empresa;
    accentHex: string;
    scrolled?: boolean;
    cartCount: number;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onOpenCart: () => void;
    visibleSections?: Set<StorefrontSectionType>;
    isPreview?: boolean;
}

export function StoreHeader({
    empresa,
    accentHex,
    scrolled = false,
    cartCount,
    searchQuery,
    onSearchChange,
    onOpenCart,
    visibleSections,
    isPreview = false,
}: StoreHeaderProps) {
    const [searchOpen, setSearchOpen] = useState(false);

    const hasSection = (type: StorefrontSectionType) =>
        !visibleSections || visibleSections.has(type);

    const navItems = [
        { label: 'Inicio', href: '#top', show: true },
        { label: 'Nosotros', href: '#benefits', show: hasSection('benefits_bar') },
        { label: 'Colección', href: '#promo', show: hasSection('promo_banner') },
        { label: 'Catálogo', href: '#catalog', show: hasSection('product_catalog') },
        { label: 'Contacto', href: '#footer', show: true },
    ].filter((item) => item.show);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (isPreview) {
            e.preventDefault();
            return;
        }
        if (href === '#top') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <header
            className={`sticky top-0 z-30 w-full bg-white dark:bg-zinc-950 transition-shadow duration-200 border-b border-zinc-100 dark:border-zinc-900 ${
                scrolled ? 'shadow-xs' : ''
            }`}
        >
            <div className="max-w-7xl px-4 md:px-8 mx-auto h-16 flex items-center justify-between gap-4">
                {/* Logo cuadrado a la izquierda */}
                <a
                    href="#top"
                    onClick={(e) => handleNavClick(e, '#top')}
                    className="flex items-center gap-2.5 shrink-0"
                >
                    {empresa.logo_url ? (
                        <img
                            src={empresa.logo_url}
                            alt={empresa.nombre_empresa}
                            className="h-9 w-9 rounded-lg object-cover border border-border"
                        />
                    ) : (
                        <div
                            className="h-9 w-9 rounded-lg flex items-center justify-center text-white font-black text-xs tracking-tight leading-none"
                            style={{ backgroundColor: accentHex }}
                        >
                            {empresa.nombre_empresa?.slice(0, 2).toUpperCase() || <Package className="h-4 w-4" />}
                        </div>
                    )}
                    <span className="font-bold text-sm tracking-tight text-foreground hidden sm:inline">
                        {empresa.nombre_empresa || 'Mi Tienda'}
                    </span>
                </a>

                {/* Navegación centrada */}
                <nav className="hidden lg:flex items-center gap-7">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className="text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-foreground transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Acciones a la derecha: Lupa + Tema + Carrito */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {searchOpen && !isPreview ? (
                        <div className="relative flex items-center w-44 sm:w-56">
                            <Search className="absolute left-2.5 h-3.5 w-3.5 text-muted-foreground" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                placeholder="Buscar..."
                                className="h-8 pl-8 pr-7 text-xs rounded-full bg-zinc-100 dark:bg-zinc-900 border-0"
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    onSearchChange('');
                                    setSearchOpen(false);
                                }}
                                className="absolute right-2 text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() => !isPreview && setSearchOpen(true)}
                            className="p-2 rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                            aria-label="Buscar"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                    )}

                    {!isPreview && <AppearanceToggleDropdown />}

                    <button
                        type="button"
                        onClick={onOpenCart}
                        className="relative p-2 rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                        aria-label="Carrito"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        {cartCount > 0 && (
                            <span
                                className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full text-[10px] font-bold text-white flex items-center justify-center"
                                style={{ backgroundColor: accentHex }}
                            >
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
