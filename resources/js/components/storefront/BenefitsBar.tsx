import { MessageCircle, ShieldCheck, Truck } from 'lucide-react';

interface BenefitsBarProps {
    item1?: string;
    item2?: string;
    item3?: string;
}

export function BenefitsBar({ item1, item2, item3 }: BenefitsBarProps) {
    const items = [
        { icon: Truck, label: item1 || 'Envíos a todo el país' },
        { icon: ShieldCheck, label: item2 || 'Compra 100% Segura' },
        { icon: MessageCircle, label: item3 || 'Atención directa por WhatsApp' },
    ];

    return (
        <section className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3 px-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-border/60 text-xs">
                {items.map((item, index) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={index}
                            className={`flex items-center justify-center gap-2 py-1 text-foreground font-medium ${
                                index === 1 ? 'sm:border-x sm:border-border/60' : ''
                            }`}
                        >
                            <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                            <span className="truncate">{item.label}</span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
