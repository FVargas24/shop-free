import { NavMain } from '@/components/nav-main';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    ExternalLink,
    KeyRound,
    LayoutGrid,
    Palette,
    Settings,
    Shield,
    Store,
    UserRound,
} from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
    const { tenant, auth } = usePage().props as any;
    const page = usePage();
    const slug = tenant?.slug || auth?.user?.empresa?.slug || '';
    const isAdmin = auth?.user?.role === 'admin';

    const currentPath = page.url.split('?')[0];
    const isSettingsContext = Boolean(slug && currentPath.startsWith(`/${slug}/settings`));

    const mainNavItems: NavItem[] = [
        ...(isAdmin
            ? [
                  {
                      title: 'Super Admin',
                      url: '/admin/empresas',
                      icon: Shield,
                  },
              ]
            : []),
        ...(slug
            ? [
                  {
                      title: 'Pedidos',
                      url: `/${slug}/dashboard`,
                      icon: LayoutGrid,
                  },
                  {
                      title: 'Mi Catálogo',
                      url: `/${slug}/productos`,
                      icon: Store,
                      items: [
                          {
                              title: 'Productos',
                              url: `/${slug}/productos`,
                          },
                          {
                              title: 'Diseño y Plantillas',
                              url: `/${slug}/personalizar`,
                          },
                          {
                              title: 'Datos y Redes',
                              url: `/${slug}/personalizar?tab=info`,
                          },
                      ],
                  },
                  {
                      title: 'Configuración',
                      url: `/${slug}/settings/profile`,
                      icon: Settings,
                  },
              ]
            : []),
    ];

    const settingsNavItems: NavItem[] = slug
        ? [
              {
                  title: 'Perfil de Cuenta',
                  url: `/${slug}/settings/profile`,
                  icon: UserRound,
              },
              {
                  title: 'Contraseña',
                  url: `/${slug}/settings/password`,
                  icon: KeyRound,
              },
              {
                  title: 'Apariencia del Panel',
                  url: `/${slug}/settings/appearance`,
                  icon: Palette,
              },
              {
                  title: 'Datos de mi Tienda',
                  url: `/${slug}/personalizar?tab=info`,
                  icon: Store,
              },
          ]
        : [];

    return (
        <Sidebar
            collapsible="icon"
            variant="sidebar"
            className={cn(
                'border-r border-border text-slate-100 shadow-md transition-colors duration-200',
                isSettingsContext
                    ? 'bg-[#101B3B] dark:bg-[#09122B]'
                    : 'bg-[#0B132B] dark:bg-[#070D1E]',
            )}
        >
            <SidebarHeader className="p-3.5 border-b border-white/[0.1] bg-transparent">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            tooltip={isSettingsContext ? 'Configuración' : 'Ir al inicio'}
                            className="hover:bg-white/[0.08] rounded-2xl transition-all"
                        >
                            <Link href={slug ? `/${slug}/dashboard` : '/admin/empresas'} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>

                {isSettingsContext && slug && (
                    <div className="pt-1 space-y-2">
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton
                                    asChild
                                    tooltip="Volver al menú principal"
                                    className="h-9 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white font-semibold border border-white/15 transition-all"
                                >
                                    <Link href={`/${slug}/dashboard`} prefetch>
                                        <ArrowLeft className="h-4 w-4 text-sky-300 shrink-0" />
                                        <span className="text-xs truncate group-data-[collapsible=icon]:hidden">
                                            Volver al menú principal
                                        </span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </div>
                )}
            </SidebarHeader>

            <SidebarContent className="py-3 px-0 bg-transparent">
                {isSettingsContext ? (
                    <NavMain items={settingsNavItems} label="Configuración" />
                ) : (
                    <NavMain items={mainNavItems} label="Gestión de Tienda" />
                )}
            </SidebarContent>

            {slug && (
                <SidebarFooter className="p-2.5 border-t border-white/[0.1] bg-[#070D1E] dark:bg-[#050914]">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                asChild
                                tooltip="Ver Tienda Online"
                                className="h-10 rounded-xl bg-sky-950/70 hover:bg-sky-900/70 text-sky-100 hover:text-white border border-sky-700/60 font-semibold transition-all"
                            >
                                <a href={`/${slug}`} target="_blank" rel="noreferrer">
                                    <ExternalLink className="h-4 w-4 text-sky-300 shrink-0" />
                                    <span className="text-xs truncate group-data-[collapsible=icon]:hidden">
                                        Ver Tienda Online
                                    </span>
                                </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            )}

            <SidebarRail />
        </Sidebar>
    );
}
