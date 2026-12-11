import { Clock, CreditCard, MapPin, Truck } from 'lucide-react';

import { type StorefrontDesign } from '@/components/storefront/types';

interface StoreInfoSectionProps {
    title?: string;
    schedule?: string;
    address?: string;
    paymentMethods?: string;
    deliveryNote?: string;
    accentHex: string;
    radiusStyle?: StorefrontDesign['radiusStyle'];
}

const RADIUS_CLASS: Record<NonNullable<StorefrontDesign['radiusStyle']>, string> = {
    sharp: 'rounded-none',
    soft: 'rounded-2xl',
    pill: 'rounded-3xl',
};

export function StoreInfoSection({
    title,
    schedule,
    address,
    paymentMethods,
    deliveryNote,
    accentHex,
    radiusStyle = 'soft',
}: StoreInfoSectionProps) {
    const items = [
        { icon: Clock, label: 'Horario de Atención', value: schedule },
        { icon: MapPin, label: 'Ubicación / Cobertura', value: address },
        { icon: CreditCard, label: 'Métodos de Pago', value: paymentMethods },
        { icon: Truck, label: 'Envíos y Entregas', value: deliveryNote },
    ].filter((item) => Boolean(item.value?.trim()));

    if (items.length === 0) {
        return null;
    }

    const cardRadius = RADIUS_CLASS[radiusStyle] || RADIUS_CLASS.soft;

    return (
        <section id="store-info" className="w-full py-10 md:py-14 px-4 md:px-8 bg-background">
            <div className="max-w-7xl mx-auto space-y-6">
                {title && (
                    <div className="text-center max-w-xl mx-auto">
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                            {title}
                        </h2>
                    </div>
                )}

                <div
                    className={`grid gap-4 grid-cols-1 sm:grid-cols-2 ${
                        items.length >= 4 ? 'lg:grid-cols-4' : items.length === 3 ? 'lg:grid-cols-3' : ''
                    }`}
                >
                    {items.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.label}
                                className={`${cardRadius} border border-border/80 bg-card p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs`}
                            >
                                <div
                                    className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                                    style={{ backgroundColor: accentHex }}
                                >
                                    <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0 space-y-0.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                        {item.label}
                                    </p>
                                    <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                                        {item.value}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
