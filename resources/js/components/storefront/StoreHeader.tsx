import { MessageCircle, Package, Search, ShoppingCart, X } from 'lucide-react';

import AppearanceToggleDropdown from '@/components/appearance-dropdown';
import { type Empresa } from '@/components/storefront/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface StoreHeaderProps {
    empresa: Empresa;
    accentHex: string;
    scrolled?: boolean;
    cartCount: number;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onOpenCart: () => void;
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
    isPreview = false,
}: StoreHeaderProps) {
    return (
        <header
            className={`sticky top-0 z-30 w-full transition-all duration-200 border-b ${
                scrolled
                    ? 'bg-background/95 backdrop-blur-md border-border shadow-xs py-2.5'
                    : 'bg-background/90 backdrop-blur-sm border-border/60 py-3.5'
            }`}
        >
            <div className="max-w-6xl px-4 md:px-6 mx-auto flex items-center justify-between gap-4">
                {/* Marca / Logo */}
                <div className="flex items-center gap-3 min-w-0">
                    {empresa.logo_url ? (
                        <img
                            src={empresa.logo_url}
                            alt={empresa.nombre_empresa}
                            className="h-9 w-9 rounded-full object-cover border border-border shrink-0"
                        />
                    ) : (
                        <div
                            className="h-9 w-9 rounded-xl flex items-center justify-center text-white shrink-0 font-black text-sm tracking-tight"
                            style={{ backgroundColor: accentHex }}
                        >
                            {empresa.nombre_empresa?.slice(0, 2).toUpperCase() || <Package className="h-4 w-4" />}
                        </div>
                    )}
                    <div className="min-w-0">
                        <h1 className="font-bold text-base sm:text-lg tracking-tight leading-none text-foreground truncate">
                            {empresa.nombre_empresa || 'Mi Tienda'}
                        </h1>
                        {empresa.descripcion && (
                            <p className="text-[11px] text-muted-foreground mt-0.5 truncate max-w-[180px] sm:max-w-xs">
                                {empresa.descripcion}
                            </p>
                        )}
                    </div>
                </div>

                {/* Buscador integrado estilo Miniso (Desktop) */}
                {!isPreview && (
                    <div className="hidden md:flex relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="¿Qué estás buscando?"
                            className="pl-8 pr-8 h-9 rounded-full bg-muted/50 border-border/70 text-xs focus-visible:bg-background"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => onSearchChange('')}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>
                )}

                {/* Acciones */}
                <div className="flex items-center gap-2 shrink-0">
                    {!isPreview && <AppearanceToggleDropdown />}

                    {empresa.celular && (
                        <a
                            href={`https://wa.me/${empresa.celular.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => {
                                if (isPreview) e.preventDefault();
                            }}
                            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-border hover:bg-muted transition-colors text-foreground"
                        >
                            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                            WhatsApp
                        </a>
                    )}

                    <Button
                        type="button"
                        variant="outline"
                        onClick={onOpenCart}
                        className="relative h-9 px-3 gap-2 rounded-full border-border hover:border-foreground/30 transition-colors"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        <span className="hidden sm:inline text-xs font-semibold">Carrito</span>
                        {cartCount > 0 && (
                            <span
                                className="h-5 min-w-5 px-1.5 rounded-full text-[11px] font-bold text-white flex items-center justify-center"
                                style={{ backgroundColor: accentHex }}
                            >
                                {cartCount}
                            </span>
                        )}
                    </Button>
                </div>
            </div>
        </header>
    );
}
