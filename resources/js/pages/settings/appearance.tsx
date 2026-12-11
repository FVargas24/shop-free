import { Head, usePage } from '@inertiajs/react';

import AppearanceTabs from '@/components/appearance-tabs';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem, type SharedData } from '@/types';

import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';

export default function Appearance() {
    const { auth, tenant } = usePage<SharedData & { tenant?: { slug?: string } }>().props;
    const slug = tenant?.slug || (auth.user as any)?.empresa?.slug || '';

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Configuración',
            href: `/${slug}/settings/profile`,
        },
        {
            title: 'Apariencia',
            href: `/${slug}/settings/appearance`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Apariencia del Panel" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall
                        title="Apariencia del panel"
                        description="Elige entre modo claro, oscuro o automático para tu panel de administración"
                    />
                    <AppearanceTabs />
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
