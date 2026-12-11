import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Link, usePage } from '@inertiajs/react';

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const { tenant, auth } = usePage().props as any;
    const slug = tenant?.slug || auth?.user?.empresa?.slug || '';
    const currentPath = window.location.pathname;

    const mobileNavItems = slug
        ? [
              { title: 'Perfil', url: `/${slug}/settings/profile` },
              { title: 'Contraseña', url: `/${slug}/settings/password` },
              { title: 'Apariencia', url: `/${slug}/settings/appearance` },
          ]
        : [];

    return (
        <div className="px-4 py-6 md:px-8 max-w-4xl">
            <Heading
                title="Configuración de Cuenta"
                description="Administra tu perfil, seguridad y apariencia del panel"
            />

            {mobileNavItems.length > 0 && (
                <nav className="flex md:hidden items-center gap-2 pb-6 overflow-x-auto">
                    {mobileNavItems.map((item) => (
                        <Button
                            key={item.url}
                            size="sm"
                            variant={currentPath === item.url ? 'default' : 'outline'}
                            asChild
                            className={cn('rounded-full text-xs shrink-0')}
                        >
                            <Link href={item.url} prefetch>
                                {item.title}
                            </Link>
                        </Button>
                    ))}
                </nav>
            )}

            <section className="max-w-xl space-y-12">{children}</section>
        </div>
    );
}
