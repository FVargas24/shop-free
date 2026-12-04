import { MessageCircle, ShieldCheck, Sparkles, Truck } from 'lucide-react';

interface BenefitsBarProps {
    heading?: string;
    item1Label?: string;
    item1Value?: string;
    item2Label?: string;
    item2Value?: string;
    item3Label?: string;
    item3Value?: string;
    item4Label?: string;
    item4Value?: string;
    accentHex: string;
}

export function BenefitsBar({
    heading,
    item1Label,
    item1Value,
    item2Label,
    item2Value,
    item3Label,
    item3Value,
    item4Label,
    item4Value,
    accentHex,
}: BenefitsBarProps) {
    const metrics = [
        { icon: Truck, label: item1Label || 'Envíos Nacionales', value: item1Value || '24 - 48h' },
        { icon: ShieldCheck, label: item2Label || 'Productos Originales', value: item2Value || '100%' },
        { icon: MessageCircle, label: item3Label || 'Atención Directa', value: item3Value || 'WhatsApp' },
        { icon: Sparkles, label: item4Label || 'Clientes Felices', value: item4Value || '1,000+' },
    ];

    return (
        <section id="benefits" className="w-full py-12 md:py-16 px-4 md:px-8 bg-white dark:bg-zinc-950">
            <div className="max-w-5xl mx-auto space-y-10 text-center">
                <h2 className="text-xl sm:text-2xl font-bold tracking-wider uppercase text-foreground">
                    {heading || 'DISEÑO PARA TU DÍA A DÍA'}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {metrics.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <div key={idx} className="flex flex-col items-center space-y-2.5">
                                <Icon className="h-8 w-8 stroke-[1.5] text-zinc-700 dark:text-zinc-300" />
                                <span className="text-xs sm:text-sm font-medium text-foreground">
                                    {item.label}
                                </span>
                                <span
                                    className="text-lg sm:text-xl font-bold tracking-tight"
                                    style={{ color: accentHex }}
                                >
                                    {item.value}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
