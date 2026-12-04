import { ArrowUp, Facebook, Instagram, MessageCircle, Music2, Package } from 'lucide-react';

import { type Empresa, type StorefrontSectionType, type StorefrontSocial } from '@/components/storefront/types';

interface StoreFooterProps {
    empresa: Empresa;
    social?: StorefrontSocial;
    accentHex: string;
    visibleSections?: Set<StorefrontSectionType>;
    isPreview?: boolean;
}

export function StoreFooter({
    empresa,
    social,
    accentHex,
    visibleSections,
    isPreview = false,
}: StoreFooterProps) {
    const hasSection = (type: StorefrontSectionType) =>
        !visibleSections || visibleSections.has(type);
    const scrollToTop = () => {
        if (isPreview) return;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const socialLinks = [
        { key: 'instagram', label: 'Instagram', url: social?.instagram, icon: Instagram },
        { key: 'facebook', label: 'Facebook', url: social?.facebook, icon: Facebook },
        { key: 'tiktok', label: 'TikTok', url: social?.tiktok, icon: Music2 },
    ].filter((item) => Boolean(item.url?.trim()));

    return (
        <footer
            id="footer"
            className="relative w-full bg-zinc-50 dark:bg-zinc-950 border-t border-border/60 pt-12 pb-10 px-4 md:px-8"
        >
            <div className="max-w-7xl mx-auto space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {/* Columna izquierda: Logo, descripción y contacto */}
                    <div className="md:col-span-2 space-y-3">
                        <div className="flex items-center gap-2.5">
                            {empresa.logo_url ? (
                                <img
                                    src={empresa.logo_url}
                                    alt={empresa.nombre_empresa}
                                    className="h-10 w-10 rounded-lg object-cover border border-border"
                                />
                            ) : (
                                <div
                                    className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-black text-xs"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    {empresa.nombre_empresa?.slice(0, 2).toUpperCase() || (
                                        <Package className="h-4 w-4" />
                                    )}
                                </div>
                            )}
                            <span className="font-bold text-base text-foreground">
                                {empresa.nombre_empresa || 'Tienda'}
                            </span>
                        </div>

                        {empresa.descripcion && (
                            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
                                {empresa.descripcion}
                            </p>
                        )}

                        {empresa.celular && (
                            <p className="text-sm font-bold text-foreground pt-1">
                                WhatsApp: {empresa.celular}
                            </p>
                        )}

                        {socialLinks.length > 0 && (
                            <div className="flex items-center gap-2 pt-1">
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
                                            className="h-8 w-8 rounded-full border border-border bg-white dark:bg-zinc-900 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                                        >
                                            <Icon className="h-3.5 w-3.5" />
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Columnas de navegación */}
                    {(hasSection('benefits_bar') || hasSection('promo_banner')) && (
                        <div className="space-y-2.5 text-xs">
                            <h4 className="font-bold text-foreground">Tienda</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                {hasSection('benefits_bar') && (
                                    <li>
                                        <a href="#benefits" className="hover:text-foreground transition-colors">
                                            Nosotros
                                        </a>
                                    </li>
                                )}
                                {hasSection('promo_banner') && (
                                    <li>
                                        <a href="#promo" className="hover:text-foreground transition-colors">
                                            Colección
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}

                    {hasSection('product_catalog') && (
                        <div className="space-y-2.5 text-xs">
                            <h4 className="font-bold text-foreground">Productos</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>
                                    <a href="#catalog" className="hover:text-foreground transition-colors">
                                        Catálogo Completo
                                    </a>
                                </li>
                            </ul>
                        </div>
                    )}

                    <div className="space-y-2.5 text-xs">
                        <h4 className="font-bold text-foreground">Contacto</h4>
                        <ul className="space-y-2 text-muted-foreground">
                            {empresa.celular && (
                                <li>
                                    <a
                                        href={`https://wa.me/${empresa.celular.replace(/\D/g, '')}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        onClick={(e) => {
                                            if (isPreview) e.preventDefault();
                                        }}
                                        className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                                    >
                                        <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                                        Escribir por WhatsApp
                                    </a>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="pt-6 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-muted-foreground">
                    <div className="space-y-1">
                        <p>
                            © {new Date().getFullYear()} {empresa.nombre_empresa || 'Tienda'}. Todos los derechos reservados.
                        </p>
                        <p>
                            Creado con{' '}
                            <a
                                href="https://miracode.org"
                                target="_blank"
                                rel="noreferrer"
                                className="font-semibold text-foreground hover:underline"
                            >
                                MiraCode
                            </a>
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="h-9 w-9 rounded-md border border-border bg-white dark:bg-zinc-900 flex items-center justify-center hover:bg-muted transition-colors"
                        style={{ color: accentHex }}
                        aria-label="Volver arriba"
                    >
                        <ArrowUp className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </footer>
    );
}
