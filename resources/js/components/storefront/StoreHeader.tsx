import { Facebook, Instagram, MessageCircle, Music2, Package, Search, ShoppingCart, X } from 'lucide-react';
import { useState } from 'react';

import AppearanceToggleDropdown from '@/components/appearance-dropdown';
import {
    type Empresa,
    type StorefrontDesign,
    type StorefrontSectionType,
    type StorefrontSocial,
} from '@/components/storefront/types';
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
    headerStyle?: StorefrontDesign['headerStyle'];
    surfaceTone?: StorefrontDesign['surfaceTone'];
    social?: StorefrontSocial;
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
    headerStyle = 'classic',
    surfaceTone = 'auto',
    social,
    isPreview = false,
}: StoreHeaderProps) {
    const [searchOpen, setSearchOpen] = useState(false);

    const hasSection = (type: StorefrontSectionType) =>
        !visibleSections || visibleSections.has(type);

    const navItems = [
        { label: 'Inicio', href: '#top', show: true },
        { label: 'Nosotros', href: '#benefits', show: hasSection('benefits_bar') },
        { label: 'Horarios', href: '#store-info', show: hasSection('store_info') },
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

    const renderLogo = (sizeClass = 'h-9 w-9', roundedClass = 'rounded-lg') =>
        empresa.logo_url ? (
            <img
                src={empresa.logo_url}
                alt={empresa.nombre_empresa}
                className={`${sizeClass} ${roundedClass} object-cover border border-border`}
            />
        ) : (
            <div
                className={`${sizeClass} ${roundedClass} flex items-center justify-center text-white font-black text-xs tracking-tight leading-none`}
                style={{ backgroundColor: accentHex }}
            >
                {empresa.nombre_empresa?.slice(0, 2).toUpperCase() || <Package className="h-4 w-4" />}
            </div>
        );

    const renderCartButton = (withLabel = false) => (
        <button
            type="button"
            onClick={onOpenCart}
            className={`relative flex items-center gap-1.5 rounded-full text-foreground/80 hover:text-foreground hover:bg-muted transition-colors ${
                withLabel ? 'px-3.5 py-2 border border-border bg-card text-xs font-semibold' : 'p-2'
            }`}
            aria-label="Carrito"
        >
            <ShoppingCart className="h-4 w-4" />
            {withLabel && <span className="hidden sm:inline">Pedido</span>}
            {cartCount > 0 && (
                <span
                    className={`${
                        withLabel ? 'ml-0.5' : 'absolute -top-0.5 -right-0.5'
                    } h-4 min-w-4 px-1 rounded-full text-[10px] font-bold text-white flex items-center justify-center`}
                    style={{ backgroundColor: accentHex }}
                >
                    {cartCount}
                </span>
            )}
        </button>
    );

    if (headerStyle === 'bio') {
        const socialLinks = [
            { key: 'instagram', label: 'Instagram', url: social?.instagram, icon: Instagram },
            { key: 'facebook', label: 'Facebook', url: social?.facebook, icon: Facebook },
            { key: 'tiktok', label: 'TikTok', url: social?.tiktok, icon: Music2 },
        ].filter((item) => Boolean(item.url?.trim()));

        return (
            <header className="relative w-full bg-background/90 backdrop-blur-md border-b border-border/70 py-8 px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-end items-center gap-2 mb-2">
                        {!isPreview && surfaceTone === 'auto' && <AppearanceToggleDropdown />}
                        {renderCartButton(true)}
                    </div>

                    <div className="flex flex-col items-center text-center space-y-3">
                        {renderLogo('h-20 w-20 shadow-md', 'rounded-full')}

                        <div className="space-y-1">
                            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground">
                                {empresa.nombre_empresa || 'Mi Tienda'}
                            </h1>
                            {empresa.descripcion && (
                                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
                                    {empresa.descripcion}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                            {empresa.celular && (
                                <a
                                    href={`https://wa.me/${empresa.celular.replace(/\D/g, '')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => {
                                        if (isPreview) e.preventDefault();
                                    }}
                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-xs hover:opacity-90 transition-opacity"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                    WhatsApp Directo
                                </a>
                            )}

                            {socialLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.key}
                                        href={item.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => {
                                            if (isPreview) e.preventDefault();
                                        }}
                                        aria-label={item.label}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                                    >
                                        <Icon className="h-3.5 w-3.5" />
                                        <span>{item.label}</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </header>
        );
    }

    if (headerStyle === 'centered') {
        return (
            <header
                className={`sticky top-0 z-30 w-full bg-background/95 backdrop-blur-md transition-shadow duration-200 border-b border-border/80 ${
                    scrolled ? 'shadow-xs' : ''
                }`}
            >
                <div className="max-w-7xl px-4 md:px-8 mx-auto h-16 grid grid-cols-3 items-center gap-3">
                    <nav className="hidden lg:flex items-center gap-5">
                        {navItems.slice(0, 4).map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                    <div className="lg:hidden" />

                    <a
                        href="#top"
                        onClick={(e) => handleNavClick(e, '#top')}
                        className="flex items-center justify-center gap-2.5 shrink-0"
                    >
                        {renderLogo()}
                        <span className="font-bold text-sm sm:text-base tracking-tight text-foreground truncate">
                            {empresa.nombre_empresa || 'Mi Tienda'}
                        </span>
                    </a>

                    <div className="flex items-center justify-end gap-2">
                        {!isPreview && surfaceTone === 'auto' && <AppearanceToggleDropdown />}
                        {renderCartButton()}
                    </div>
                </div>
            </header>
        );
    }

    if (headerStyle === 'search') {
        return (
            <header
                className={`sticky top-0 z-30 w-full bg-background/95 backdrop-blur-md transition-shadow duration-200 border-b border-border/80 ${
                    scrolled ? 'shadow-xs' : ''
                }`}
            >
                <div className="max-w-7xl px-4 md:px-8 mx-auto h-16 flex items-center justify-between gap-4">
                    <a
                        href="#top"
                        onClick={(e) => handleNavClick(e, '#top')}
                        className="flex items-center gap-2.5 shrink-0"
                    >
                        {renderLogo()}
                        <span className="font-bold text-sm tracking-tight text-foreground hidden sm:inline">
                            {empresa.nombre_empresa || 'Mi Tienda'}
                        </span>
                    </a>

                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder={`Buscar en ${empresa.nombre_empresa || 'la tienda'}...`}
                            disabled={isPreview}
                            className="h-9 pl-9 pr-8 text-xs rounded-full bg-muted/70 border-border"
                        />
                        {searchQuery && !isPreview && (
                            <button
                                type="button"
                                onClick={() => onSearchChange('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        {!isPreview && surfaceTone === 'auto' && <AppearanceToggleDropdown />}
                        {renderCartButton(true)}
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header
            className={`sticky top-0 z-30 w-full bg-background/95 backdrop-blur-md transition-shadow duration-200 border-b border-border/80 ${
                scrolled ? 'shadow-xs' : ''
            }`}
        >
            <div className="max-w-7xl px-4 md:px-8 mx-auto h-16 flex items-center justify-between gap-4">
                <a
                    href="#top"
                    onClick={(e) => handleNavClick(e, '#top')}
                    className="flex items-center gap-2.5 shrink-0"
                >
                    {renderLogo()}
                    <span className="font-bold text-sm tracking-tight text-foreground hidden sm:inline">
                        {empresa.nombre_empresa || 'Mi Tienda'}
                    </span>
                </a>

                <nav className="hidden lg:flex items-center gap-7">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {searchOpen && !isPreview ? (
                        <div className="relative flex items-center w-44 sm:w-56">
                            <Search className="absolute left-2.5 h-3.5 w-3.5 text-muted-foreground" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                placeholder="Buscar..."
                                className="h-8 pl-8 pr-7 text-xs rounded-full bg-muted border-0"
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
                            className="p-2 rounded-full text-foreground/80 hover:text-foreground hover:bg-muted transition-colors"
                            aria-label="Buscar"
                        >
                            <Search className="h-4 w-4" />
                        </button>
                    )}

                    {!isPreview && surfaceTone === 'auto' && <AppearanceToggleDropdown />}

                    {renderCartButton()}
                </div>
            </div>
        </header>
    );
}
