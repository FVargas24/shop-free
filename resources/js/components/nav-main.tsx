import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

function normalizeUrl(url: string): { path: string; search: string } {
    const [rawPath, rawSearch = ''] = url.split('?');
    return {
        path: rawPath.replace(/\/+$/, '') || '/',
        search: rawSearch,
    };
}

function isUrlMatch(targetUrl: string, currentUrl: string): boolean {
    const target = normalizeUrl(targetUrl);
    const current = normalizeUrl(currentUrl);

    if (target.path !== current.path) {
        return false;
    }

    if (target.search) {
        return current.search === target.search;
    }

    // Si el item apunta a la ruta sin query, evitar resaltarlo cuando la URL actual tiene ?tab=info
    return current.search === '';
}

export function NavMain({
    items = [],
    label = 'Navegación',
}: {
    items: NavItem[];
    label?: string;
}) {
    const page = usePage();
    const { state, isMobile } = useSidebar();
    const isCollapsedDesktop = state === 'collapsed' && !isMobile;

    return (
        <SidebarGroup className="px-2.5 py-1 group-data-[collapsible=icon]:px-2">
            <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-sky-300/80 px-2.5 mb-1.5">
                {label}
            </SidebarGroupLabel>
            <SidebarMenu className="gap-1.5">
                {items.map((item) => {
                    const hasSubItems = Boolean(item.items && item.items.length > 0);
                    const hasActiveChild =
                        hasSubItems &&
                        item.items!.some((sub) => isUrlMatch(sub.url, page.url));
                    const isActive = isUrlMatch(item.url, page.url) || hasActiveChild;

                    if (hasSubItems && !isCollapsedDesktop) {
                        return (
                            <Collapsible
                                key={item.title}
                                asChild
                                defaultOpen={hasActiveChild || true}
                                className="group/collapsible"
                            >
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton
                                            tooltip={item.title}
                                            isActive={hasActiveChild}
                                            className={cn(
                                                'relative w-full rounded-xl h-10 px-3 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-sky-400',
                                                hasActiveChild
                                                    ? 'bg-sky-500/20 text-white font-bold border border-sky-400/40'
                                                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08] font-medium',
                                            )}
                                        >
                                            {hasActiveChild && (
                                                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-sky-400" />
                                            )}
                                            {item.icon && (
                                                <item.icon
                                                    className={cn(
                                                        'h-4 w-4 shrink-0 transition-colors',
                                                        hasActiveChild ? 'text-sky-300' : 'text-slate-300',
                                                    )}
                                                />
                                            )}
                                            <span className="text-sm truncate">{item.title}</span>
                                            <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-300 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>

                                    <CollapsibleContent className="overflow-hidden transition-all duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
                                        <SidebarMenuSub className="mt-1 ml-3.5 border-l border-white/15 pl-2.5 gap-1">
                                            {item.items!.map((subItem) => {
                                                const isSubActive = isUrlMatch(subItem.url, page.url);
                                                return (
                                                    <SidebarMenuSubItem key={subItem.title}>
                                                        <SidebarMenuSubButton
                                                            asChild
                                                            isActive={isSubActive}
                                                            className={cn(
                                                                'h-8 rounded-lg px-2.5 transition-all focus-visible:ring-2 focus-visible:ring-sky-400',
                                                                isSubActive
                                                                    ? 'bg-sky-500/25 text-white font-bold border border-sky-400/35'
                                                                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08] font-medium',
                                                            )}
                                                        >
                                                            <Link href={subItem.url} prefetch>
                                                                <span
                                                                    className={cn(
                                                                        'h-1.5 w-1.5 rounded-full shrink-0',
                                                                        isSubActive ? 'bg-sky-300' : 'bg-slate-400/60',
                                                                    )}
                                                                />
                                                                <span className="text-[13px] truncate">{subItem.title}</span>
                                                            </Link>
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                );
                                            })}
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>
                        );
                    }

                    const fallbackUrl =
                        hasSubItems && item.items?.[0]?.url ? item.items[0].url : item.url;

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive}
                                tooltip={item.title}
                                className={cn(
                                    'relative w-full rounded-xl h-10 px-3 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-sky-400',
                                    isActive
                                        ? 'bg-sky-500/20 text-white font-bold border border-sky-400/40 shadow-[0_0_14px_rgba(56,189,248,0.18)]'
                                        : 'text-slate-200 hover:text-white hover:bg-white/[0.08] font-medium',
                                )}
                            >
                                <Link href={fallbackUrl} prefetch className="flex items-center gap-2.5 w-full">
                                    {isActive && !isCollapsedDesktop && (
                                        <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-sky-400" />
                                    )}
                                    {item.icon && (
                                        <item.icon
                                            className={cn(
                                                'h-4 w-4 shrink-0 transition-colors',
                                                isActive ? 'text-sky-300' : 'text-slate-300',
                                            )}
                                        />
                                    )}
                                    <span className="text-sm truncate group-data-[collapsible=icon]:hidden">
                                        {item.title}
                                    </span>
                                    {isActive && !isCollapsedDesktop && (
                                        <span className="ml-auto flex h-2 w-2 rounded-full bg-sky-300 shrink-0" />
                                    )}
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
