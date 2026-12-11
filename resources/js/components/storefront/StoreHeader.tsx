import { Facebook, Instagram, MessageCircle, Music2, Package, Search, ShoppingCart, Tag, X } from 'lucide-react';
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
    hasOffers?: boolean;
    onlyOffersActive?: boolean;
    onSelectOffers?: (active: boolean) => void;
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
    hasOffers = false,
    onlyOffersActive = false,
    onSelectOffers,
    headerStyle = 'floating',
    surfaceTone = 'auto',
    social,
    isPreview = false,
}: StoreHeaderProps) {
    const [searchOpen, setSearchOpen] = useState(false);

    const hasSection = (type: StorefrontSectionType) =>
        !visibleSections || visibleSections.has(type);

    const cleanPhone = empresa.celular ? empresa.celular.replace(/\D/g, '') : '';

    const navItems = [
        { label: 'Inicio', href: '#top', show: true, kind: 'top' as const },
        { label: 'Catálogo', href: '#catalog', show: hasSection('product_catalog'), kind: 'catalog' as const },
        { label: 'Ofertas', href: '#catalog', show: hasSection('product_catalog') && hasOffers, kind: 'offers' as const },
        { label: 'Horarios', href: '#store-info', show: hasSection('store_info'), kind: 'anchor' as const },
        {
            label: 'WhatsApp',
            href: cleanPhone ? `https://wa.me/${cleanPhone}` : '#footer',
            show: Boolean(cleanPhone),
            kind: 'external' as const,
        },
    ].filter((item) => item.show);

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        item: (typeof navItems)[number],
    ) => {
        if (isPreview) {
            e.preventDefault();
            return;
        }

        if (item.kind === 'top') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        if (item.kind === 'catalog') {
            e.preventDefault();
            onSelectOffers?.(false);
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
            return;
        }

        if (item.kind === 'offers') {
            e.preventDefault();
            onSelectOffers?.(true);
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const renderLogo = (sizeClass = 'h-9 w-9', roundedClass = 'rounded-full') =>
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
            className={`relative flex items-center gap-1.5 rounded-full text-foreground/85 hover:text-foreground hover:bg-muted transition-colors ${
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
            <header className="w-full pt-3 px-3 sm:px-6">
                <div className="max-w-3xl mx-auto rounded-3xl bg-background/85 backdrop-blur-xl border border-border/80 shadow-lg shadow-black/5 px-5 py-6">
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
                            {cleanPhone && (
                                <a
                                    href={`https://wa.me/${cleanPhone}`}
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
            <header className="sticky top-3 z-30 w-full px-3 sm:px-6 pointer-events-none">
                <div
                    className={`pointer-events-auto max-w-6xl mx-auto h-14 px-4 sm:px-6 rounded-full bg-background/85 backdrop-blur-xl border border-border/80 grid grid-cols-3 items-center gap-3 transition-shadow duration-200 ${
                        scrolled ? 'shadow-xl shadow-black/10' : 'shadow-md shadow-black/5'
                    }`}
                >
                    <nav className="hidden lg:flex items-center gap-1">
                        {navItems.slice(0, 3).map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target={item.kind === 'external' ? '_blank' : undefined}
                                rel={item.kind === 'external' ? 'noreferrer' : undefined}
                                onClick={(e) => handleNavClick(e, item)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                    item.kind === 'offers' && onlyOffersActive
                                        ? 'text-white font-semibold'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
                                }`}
                                style={
                                    item.kind === 'offers' && onlyOffersActive
                                        ? { backgroundColor: accentHex }
                                        : undefined
                                }
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                    <div className="lg:hidden" />

                    <a
                        href="#top"
                        onClick={(e) => handleNavClick(e, navItems[0])}
                        className="flex items-center justify-center gap-2 shrink-0"
                    >
                        {renderLogo('h-8 w-8')}
                        <span className="font-bold text-sm tracking-tight text-foreground truncate">
                            {empresa.nombre_empresa || 'Mi Tienda'}
                        </span>
                    </a>

                    <div className="flex items-center justify-end gap-1.5">
                        {!isPreview && surfaceTone === 'auto' && <AppearanceToggleDropdown />}
                        {renderCartButton()}
                    </div>
                </div>
            </header>
        );
    }

    if (headerStyle === 'search') {
        return (
            <header className="sticky top-3 z-30 w-full px-3 sm:px-6 pointer-events-none">
                <div
                    className={`pointer-events-auto max-w-6xl mx-auto h-14 px-3.5 sm:px-5 rounded-full bg-background/85 backdrop-blur-xl border border-border/80 flex items-center justify-between gap-3 transition-shadow duration-200 ${
                        scrolled ? 'shadow-xl shadow-black/10' : 'shadow-md shadow-black/5'
                    }`}
                >
                    <a
                        href="#top"
                        onClick={(e) => handleNavClick(e, navItems[0])}
                        className="flex items-center gap-2 shrink-0"
                    >
                        {renderLogo('h-8 w-8')}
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

                    <div className="flex items-center gap-1.5 shrink-0">
                        {!isPreview && surfaceTone === 'auto' && <AppearanceToggleDropdown />}
                        {renderCartButton(true)}
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header className="sticky top-3 z-30 w-full px-3 sm:px-6 pointer-events-none">
            <div
                className={`pointer-events-auto max-w-6xl mx-auto h-14 px-3.5 sm:px-5 rounded-full bg-background/85 backdrop-blur-xl border border-border/80 flex items-center justify-between gap-4 transition-shadow duration-200 ${
                    scrolled ? 'shadow-xl shadow-black/10' : 'shadow-md shadow-black/5'
                }`}
            >
                <a
                    href="#top"
                    onClick={(e) => handleNavClick(e, navItems[0])}
                    className="flex items-center gap-2.5 shrink-0"
                >
                    {renderLogo('h-8 w-8')}
                    <span className="font-bold text-sm tracking-tight text-foreground truncate max-w-[140px] sm:max-w-none">
                        {empresa.nombre_empresa || 'Mi Tienda'}
                    </span>
                </a>

                <nav className="hidden lg:flex items-center gap-1 bg-muted/50 rounded-full p-1">
                    {navItems.map((item) => {
                        const isOfferChip = item.kind === 'offers';
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                target={item.kind === 'external' ? '_blank' : undefined}
                                rel={item.kind === 'external' ? 'noreferrer' : undefined}
                                onClick={(e) => handleNavClick(e, item)}
                                className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                                    isOfferChip && onlyOffersActive
                                        ? 'text-white shadow-xs'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-background/80'
                                }`}
                                style={
                                    isOfferChip && onlyOffersActive
                                        ? { backgroundColor: accentHex }
                                        : undefined
                                }
                            >
                                {isOfferChip && <Tag className="h-3 w-3" />}
                                <span>{item.label}</span>
                            </a>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    {searchOpen && !isPreview ? (
                        <div className="relative flex items-center w-40 sm:w-52">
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
